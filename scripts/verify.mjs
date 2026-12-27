import { spawn } from 'node:child_process';
import { existsSync, readFileSync, rmSync, statSync } from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const args = new Set(process.argv.slice(2));
const runLighthouse = args.has('--lighthouse');
const skipBuild = args.has('--skip-build');
const port = Number(process.env.VERIFY_PORT || 3100);
const baseUrl = `http://127.0.0.1:${port}`;
const outDir = path.resolve(process.cwd(), 'out');
const env = {
  ...process.env,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'https://ashmitienterprise.com',
  TEST_BASE_URL: baseUrl,
};

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

function runStepAsync(label, cmd, cmdArgs) {
  console.log(`\n=== ${label} ===`);
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, cmdArgs, { stdio: 'inherit', shell: true, env });
    child.on('error', reject);
    child.on('exit', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${label} failed with exit code ${code}`));
    });
  });
}

function runLighthouseAsync(lhArgs) {
  return new Promise((resolve, reject) => {
    const child = spawn('lighthouse', lhArgs, { shell: true, env });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (d) => (stdout += d));
    child.stderr.on('data', (d) => (stderr += d));
    child.on('error', reject);
    child.on('exit', (code) => {
      if (code === 0) resolve(stdout);
      else reject(new Error(`Lighthouse failed (${code}): ${stderr}`));
    });
  });
}

function parseRedirects(dir) {
  const file = path.join(dir, '_redirects');
  const map = new Map();
  if (!existsSync(file)) return map;
  for (const rawLine of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const [source, destination, statusStr] = line.split(/\s+/);
    if (source && destination) {
      map.set(source, { destination, status: Number(statusStr || 301) });
    }
  }
  return map;
}

function parseHeaders(dir) {
  const file = path.join(dir, '_headers');
  const rules = [];
  if (!existsSync(file)) return rules;
  let current = null;
  for (const rawLine of readFileSync(file, 'utf8').split(/\r?\n/)) {
    if (!rawLine.trim() || rawLine.trim().startsWith('#')) continue;
    if (!rawLine.startsWith(' ') && !rawLine.startsWith('\t')) {
      current = { pattern: rawLine.trim(), headers: [] };
      rules.push(current);
    } else if (current) {
      const idx = rawLine.indexOf(':');
      if (idx > 0) {
        current.headers.push([rawLine.slice(0, idx).trim(), rawLine.slice(idx + 1).trim()]);
      }
    }
  }
  return rules;
}

function applyHeaders(res, pathname, headerRules) {
  for (const rule of headerRules) {
    const prefix = rule.pattern.endsWith('/*') ? rule.pattern.slice(0, -1) : rule.pattern;
    if (rule.pattern === '/*' || pathname.startsWith(prefix)) {
      for (const [k, v] of rule.headers) res.setHeader(k, v);
    }
  }
}

function startStaticServer(dir, listenPort) {
  const redirects = parseRedirects(dir);
  const headerRules = parseHeaders(dir);

  const server = http.createServer((req, res) => {
    const parsed = new URL(req.url || '/', `http://127.0.0.1:${listenPort}`);
    const pathname = decodeURIComponent(parsed.pathname);
    const trimmed = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;

    applyHeaders(res, pathname, headerRules);

    const redir = redirects.get(pathname) || redirects.get(trimmed);
    if (redir) {
      res.writeHead(redir.status, { Location: `${redir.destination}${parsed.search}` });
      res.end();
      return;
    }

    const candidates =
      pathname === '/'
        ? [path.join(dir, 'index.html')]
        : [
            path.join(dir, pathname),
            path.join(dir, `${trimmed}.html`),
            path.join(dir, trimmed, 'index.html'),
          ];

    for (const candidate of candidates) {
      if (!candidate.startsWith(dir)) continue;
      if (existsSync(candidate) && statSync(candidate).isFile()) {
        const ext = path.extname(candidate).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
        res.end(readFileSync(candidate));
        return;
      }
    }

    const notFound = path.join(dir, '404.html');
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(existsSync(notFound) ? readFileSync(notFound) : 'Not Found');
  });

  return new Promise((resolve, reject) => {
    server.on('error', reject);
    server.listen(listenPort, '127.0.0.1', () => resolve(server));
  });
}

async function main() {
  if (!skipBuild) {
    rmSync('.next/types', { recursive: true, force: true });
    rmSync(outDir, { recursive: true, force: true });
    await runStepAsync('Next Route Typegen', 'npx', ['next', 'typegen']);
    await runStepAsync('Typecheck', 'npm', ['run', 'typecheck']);
    await runStepAsync('ESLint', 'npm', ['run', 'lint']);
    await runStepAsync('Static Export Build (out/)', 'npm', ['run', 'build']);
  }

  console.log(`\n=== Starting Cloudflare-parity static server for out/ on ${baseUrl} ===`);
  const server = await startStaticServer(outDir, port);

  try {
    await runStepAsync('SEO, Redirects, Headers, Canonical, Schema & Internal Link Audit', 'node', ['scripts/verify-site.mjs']);

    if (runLighthouse) {
      const routes = [
        '/',
        '/services',
        '/services/remanufactured-cartridge',
        '/services/printer-rental',
        '/services/printer-repair',
        '/services/laptop-rental',
        '/services/bulk-toner-supplier',
      ];
      console.log('\n=== Lighthouse Mobile & Desktop Audit (Static Export) ===');
      for (const route of routes) {
        for (const preset of ['mobile', 'desktop']) {
          const lhArgs = [
            `${baseUrl}${route}`,
            '--output=json',
            '--quiet',
            '--chrome-flags=--headless=new --no-sandbox',
            '--only-categories=performance,accessibility,best-practices,seo',
            ...(preset === 'desktop' ? ['--preset=desktop'] : []),
          ];
          const stdout = await runLighthouseAsync(lhArgs);
          const report = JSON.parse(stdout);
          const perf = Math.round((report.categories.performance.score || 0) * 100);
          const a11y = Math.round((report.categories.accessibility.score || 0) * 100);
          const bp = Math.round((report.categories['best-practices'].score || 0) * 100);
          const seo = Math.round((report.categories.seo.score || 0) * 100);
          const lcp = report.audits['largest-contentful-paint']?.displayValue || '-';
          const cls = report.audits['cumulative-layout-shift']?.displayValue || '-';
          const tbt = report.audits['total-blocking-time']?.displayValue || '-';
          console.log(
            `${preset.padEnd(7)} ${route.padEnd(36)} | Perf ${perf} | A11y ${a11y} | BP ${bp} | SEO ${seo} | LCP ${lcp} | CLS ${cls} | TBT ${tbt}`
          );
          if (seo < 100 || a11y < 95 || bp < 95 || perf < 90) {
            throw new Error(
              `Threshold regression on ${route} (${preset}): Perf=${perf}, A11y=${a11y}, BP=${bp}, SEO=${seo}`
            );
          }
        }
      }
    }

    console.log('\nALL STATIC EXPORT VERIFICATION CHECKS PASSED');
  } finally {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
}

main().catch((err) => {
  console.error('\nVERIFICATION FAILED:', err.message);
  process.exit(1);
});
