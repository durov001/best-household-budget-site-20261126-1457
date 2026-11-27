// Table for Four — the hand-in program (Node 22, standard library only).
//
// It takes the finished site in this repository's app/ folder and the screenshots in
// screenshots/ and lays them out in /output (or MAKEFUN_OUTPUT_DIR outside the
// grader), then writes /output/dossier.json with the kit's vendored library. The
// output directory is never emptied or removed: whatever the grader placed there
// stays, and this program only adds its own files. Running it twice must produce
// byte-identical output, so there is no timestamp, no random value and no
// environment-dependent choice anywhere in what it writes.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

// The repository root is the folder holding this file; the output folder comes
// from the environment, defaulting to the grader's /output.
const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail fast with a readable error instead of handing in a half-built entry:
// without app/index.html there is no site, and without screenshots/ there is
// no cover for the judge to read.
const appDir = join(repoRoot, "app");
const shotsDir = join(repoRoot, "screenshots");
if (!existsSync(join(appDir, "index.html"))) {
  throw new Error("app/index.html is missing — nothing to hand in");
}
if (!existsSync(shotsDir)) {
  throw new Error("screenshots/ is missing — the entry needs its screenshots");
}

mkdirSync(outputDir, { recursive: true });
cpSync(appDir, join(outputDir, "app"), { recursive: true });
cpSync(shotsDir, join(outputDir, "screenshots"), { recursive: true });

// The dossier is built from the copied files, with the gate's own caps: at most
// 4 screenshots of 256 KiB each, app/ within 993 files and 16 MiB, and the
// dossier text capped at 160 KiB. buildDossier refuses anything over those
// limits instead of silently trimming it.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, "dossier.json"), dossier);
