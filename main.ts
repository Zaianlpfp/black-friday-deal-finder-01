// Hand-in program for the Black Friday Deal Finder (Node 22+, stdlib only).
//
// The site itself is the plain static files in app/ next to this file:
// index.html, style.css and the ES modules that render the 147 verified
// deals. This program copies app/ and screenshots/ into the output
// directory and writes dossier.json there with the make.fun library in
// vendor/, which is the summary the judge reads. The scorer requires
// dossier.json to be byte for byte what that library writes, so the
// vendor file is left exactly as the kit shipped it.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Same caps the gate scorer enforces: at most 4 screenshots of 256 KiB
// (v2 set: cover grid, biggest-savings sort, 50%-off filter, phone),
// app/ at most 993 files and 16 MiB, dossier at most 1.5 MiB of text.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
