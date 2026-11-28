// Archipelago in Numbers — the hand-in program (Node 22, standard library only).
//
// What this entry is: a static site in app/ (index.html plus the JavaScript and
// CSS it loads — no build step, no network requests) and four screenshots of it
// running in screenshots/. This program is the whole hand-in step: it copies
// those two folders into the output directory and writes the dossier the judge
// reads — the screenshots, the first load's files and bytes, and the source —
// using the vendored make.fun library. The vendor file stays untouched: the
// scorer requires dossier.json to be byte for byte what its own copy writes.
//
// Try it locally to see what the grader gets:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The folder this file lives in: the entry's root, beside app/ and screenshots/.
const entryDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(entryDir, 'app'), join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(entryDir, 'screenshots'))) {
  cpSync(join(entryDir, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

// The scorer's own caps, from the kit's reference/gate.json: the text cap shapes
// the dossier's bytes, and the rest refuse an entry the scorer would refuse —
// more than 4 screenshots, or one over 256 KiB; more than 993 entries or
// 16 MiB under app/.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
