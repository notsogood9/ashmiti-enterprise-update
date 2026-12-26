import { spawn, spawnSync } from 'node:child_process';
import { rmSync } from 'node:fs';

const args = new Set(process.argv.slice(2));
const runLighthouse = args.has('--lighthouse');
const skipBuild = args.has('--skip-build');
const port = Number(process.env.VERIFY_PORT || 3100);
const baseUrl = `http://127.0.0.1:${port}`;
const env = {
  ...process.env,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'https://ashmitienterprise.com',
  TEST_BASE_URL: baseUrl,
};

function runStep(label, cmd, cmdArgs) {
  console.log(`\n=== ${label} ===`);
  const res = spawnSync(cmd, cmdArgs, {
    stdio: 'inherit',
    shell: true,
    env,
  });
  if (res.status !== 0) {
    throw new Error(`${label} failed with exit code ${res.status}`);
  }
}

async function waitForServer(url, timeoutMs = 25000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.status === 200) return;
    } catch {
      // Server still booting
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timed out waiting for Next.js server at ${url}`);
}

async function main() {
  if (!skipBuild) {
    rmSync('.next/types', { recursive: true, force: true });
    runStep('Next Route Typegen', 'npx', ['next', 'typegen']);
    runStep('Typecheck', 'npm', ['run', 'typecheck']);
    runStep('ESLint', 'npm', ['run', 'lint']);
    runStep('Production Build', 'npm', ['run', 'build']);
  }

  console.log(`\n=== Starting Next.js production server on ${baseUrl} ===`);
  const server = spawn('npx', ['next', 'start', '-p', String(port), '-H', '127.0.0.1'], {
    stdio: 'ignore',
    shell: true,
    env,
  });

  try {
    await waitForServer(`${baseUrl}/`);
    runStep('SEO, Redirects, Canonical, Schema & Internal Link Audit', 'node', ['scripts/verify-site.mjs']);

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
      console.log('\n=== Lighthouse Mobile & Desktop Audit ===');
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
          const res = spawnSync('lighthouse', lhArgs, {
            encoding: 'utf8',
            shell: true,
            maxBuffer: 20 * 1024 * 1024,
          });
          if (res.status !== 0) {
            throw new Error(`Lighthouse failed on ${route} (${preset}): ${res.stderr}`);
          }
          const report = JSON.parse(res.stdout);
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

    console.log('\nALL VERIFICATION CHECKS PASSED');
  } finally {
    if (process.platform === 'win32') {
      spawnSync('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
    } else {
      server.kill('SIGTERM');
    }
  }
}

main().catch((err) => {
  console.error('\nVERIFICATION FAILED:', err.message);
  process.exit(1);
});
