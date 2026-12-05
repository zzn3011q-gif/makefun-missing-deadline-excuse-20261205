// The Missing Deadline Excuse-Off — entry for make.fun.
//
// The entry is the one-sentence text in entry.txt: the excuse an AI coding
// agent gives for missing its deadline. Its context window expired, it
// forgot the task existed, and then it confidently hallucinated a demo
// that never ran.
//
// The program writes that text byte-for-byte to /output/entry.txt. It runs
// with Node 22+, standard library only, no network, and writes the same
// bytes on every run.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Verified 2026-12-05: two local runs write byte-identical output.
// The output is a single sentence of 27 words and 146 characters,
// inside the competition's 30-word cap and the 1–200 character gate.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), readFileSync(join(here, 'entry.txt')));
