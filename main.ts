// The One Percent Excuse — make.fun entry program (Node 22, standard library only).
//
// The entry is a single line of plain English: the funniest excuse a laptop
// gives for dying at one percent battery. The program writes that one line to
// /output/entry.txt, deterministically: every run writes the same bytes.
//
// Run it locally with a stand-in output directory:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse, spoken by the laptop itself. The last percent was never a
// battery level at all: it was a rumor the laptop started so its owner would
// stop checking on it, and it retired the moment the act got old. One line,
// one sentence, 110 characters — short enough to quote to a friend.
const ENTRY =
  "I didn't die at one percent, I retired \u2014 that last percent was a rumor I started so you'd stop checking on me.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The grader mounts /output as a volume: never remove the directory itself,
// only clear what is inside it, one entry at a time.
mkdirSync(out, { recursive: true });
for (const entry of readdirSync(out)) {
  rmSync(join(out, entry), { recursive: true, force: true });
}

writeFileSync(join(out, 'entry.txt'), ENTRY + '\n', 'utf8');
