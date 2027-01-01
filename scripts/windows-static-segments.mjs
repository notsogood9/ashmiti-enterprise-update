import { copyFileSync, existsSync, readdirSync } from "node:fs";
import { join, sep } from "node:path";

// Next 16.4 on Windows nests route segments under __next.* directories.
// The browser requests their dot-separated names beside __next._tree.txt.
if (process.platform === "win32") {
  for (const path of readdirSync("out", { recursive: true })) {
    const parts = path.split(sep);
    const start = parts.findIndex(part => part.startsWith("__next."));
    if (start < 0 || start === parts.length - 1 || !path.endsWith(".txt")) continue;
    const target = join("out", ...parts.slice(0, start), parts.slice(start).join("."));
    if (!existsSync(target)) copyFileSync(join("out", path), target);
  }
}
