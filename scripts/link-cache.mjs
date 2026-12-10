// Keeps Next.js's cache on the machine's normal disk.
// Why: on FAT/exFAT drives macOS writes "._*" sidecar files next to every cache entry, and Next then
// serves cached optimized images with the wrong content type (images appear broken).
// Harmless on normal disks; silently skipped if symlinks aren't permitted.
import { mkdirSync, symlinkSync, lstatSync, rmSync } from "node:fs";
import { homedir } from "node:os";
import { join, dirname } from "node:path";

const root = process.cwd();
// production/build cache and the dev-server cache live in different folders
for (const [name, dir] of [["prod", join(root, ".next", "cache")], ["dev", join(root, ".next", "dev", "cache")]]) {
  try {
    const target = join(homedir(), ".cache", `uuo-next-${name}-cache`);
    mkdirSync(target, { recursive: true });
    mkdirSync(dirname(dir), { recursive: true });
    try {
      if (lstatSync(dir).isSymbolicLink()) continue;
      rmSync(dir, { recursive: true, force: true });
    } catch {}
    symlinkSync(target, dir, "dir");
  } catch (e) {
    console.warn("[link-cache] skipped:", e.message);
  }
}
