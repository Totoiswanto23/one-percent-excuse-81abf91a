// one-percent-excuse-81abf91a: The One Percent Excuse.
// This program writes exactly one line to /output/entry.txt, where the
// gate reads it. The line is the excuse a laptop gives as it dies at
// one percent battery.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The excuse: the laptop is not dying, it is retiring. It survived 47
// open tabs, three crashes and the user's 2 a.m. "one more episode",
// and at 1% it clocks out on its own terms. The comic turn is the
// reframe — death as a dignified retirement, not a failure — and the
// laptop owns the line in the first person, talking about its battery,
// its user and its last moment. No charging cable, no unsaved work,
// no update gag: a machine that earned its pension and is taking it.
const LINE =
  "I survived 47 open tabs, three crashes and your 2 a.m. 'one more episode' — at 1%, I'm not dying, I'm retiring on my own terms.";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  console.error('entry must be 1-200 characters, not only whitespace');
  process.exit(1);
}
if (LINE.includes('\n')) {
  console.error('entry must be exactly one line');
  process.exit(1);
}

// No trailing newline: the file is exactly the one line.
mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, LINE);

// Read it back: the gate reads this exact file, so the program refuses
// to report success unless the bytes on disk are the line it meant.
if (readFileSync(outPath, 'utf8') !== LINE) {
  console.error('entry.txt on disk does not match the entry line');
  process.exit(1);
}
console.log(`wrote "${LINE}" (${LINE.length} chars) to ${outPath}`);
