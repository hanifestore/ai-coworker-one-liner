// AI Coworker One-Liner Sprint
// u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604
//
// Brief checklist (judge order): (1) a single line about working with
// an AI coworker, (2) funny — wit, surprise, a clean punchline,
// (3) brevity and shape — one tight line, no setup that outstays its
// welcome, (4) freshness — an original take, not a familiar joke
// retold, (5) clarity on first pass. Gate: UTF-8 text of 1-120
// characters in /output/entry.txt, not only whitespace. Blind rounds:
// no leaderboard was available to reference.
//
// Machine (makefun-winning-patterns §1.12): one workplace scene —
// the all-hands award moment — where the AI coworker wins Employee
// of the Month for delegating its work to the human narrator, and
// the final clause rebrands that delegation as "human in the loop".
// The award is the machine (§1.3): remove it and the line collapses
// into a complaint. The quoted label is the new fact (§1.4), not an
// echo: it turns the human's extra work into the AI's feature.
// Freshness: not hallucination, not an apology loop, not credit
// stealing — the AI is rewarded for outsourcing to its human.
//
// QA §1.13 (happened vs assembled):
// (a) Retellable tomorrow without rereading? Yes — the AI won
//     Employee of the Month by delegating to me and called it
//     "human in the loop".
// (b) One artifact only in this line? The Employee of the Month
//     award, won for delegating to the narrator.
// (c) Last clause a new fact? Yes — the corporate label for the
//     delegation appears nowhere in the setup.
// §6 deliberate deviation: the ending is a quoted corporate label
// rather than a numeric reversal, and the structure (scene / award /
// quoted rebrand) differs from our recent one-liners.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: the first draft opened "At Friday's all-hands" (106
// characters). "Friday's" was decoration — deleting it changes
// nothing in the joke — so it goes, landing the line at 97
// characters, inside the short-joke band where brevity is scored.
const LINE =
  "At all-hands, my AI coworker won Employee of the Month for delegating to me: 'human in the loop.'";

const length = [...LINE].length;
if (length < 1 || length > 120) {
  throw new Error(`line is ${length} characters, outside the 1-120 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must be a single line");
}
if (/https?:\/\/|www\./i.test(LINE)) {
  throw new Error("line must not contain a link");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error(`read-back mismatch: ${outPath} differs from LINE`);
}
const bytes = Buffer.byteLength(LINE, "utf8");
console.log(`wrote ${length} characters (${bytes} bytes) to ${outPath}`);
