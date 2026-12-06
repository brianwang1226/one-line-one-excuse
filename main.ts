import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// One Line, One Excuse — why a game studio delayed its biggest game yet again,
// in one sentence. Beat 1: QA found a bug where the game finishes itself in
// 6 minutes (counted, concrete object: the bug). Beat 2: the ending was
// better than ours (reversion — the bug outdid the studio). Kicker 6 words,
// no explanation. Form shell copied from excuse winners: "We delayed X
// because Y" + escalation. Board check: NPC-union premises are saturated
// (final boss unionized / NPCs unionized / shop steward / weekends off —
// at least 7 board entries); "finishes itself" / "ending was better than
// ours" / "6 minutes" are 0 hits on the board and in used-premises.md.
// Judge: funny + believable excuse that lands in a single breath.
const entry = "We delayed the game because QA found a bug where it finishes itself in 6 minutes, and honestly the ending was better than ours.";
// Gate: /output/entry.txt, UTF-8, 1-200 chars, not only whitespace, no trailing newline.
if ([...entry].length < 1 || [...entry].length > 200) {
  throw new Error(`entry is ${[...entry].length} chars, outside the 1-200 gate`);
}
if (entry.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
// Read-back: the file on disk must be exactly the entry — one line, no
// leading/trailing whitespace — so a stray newline can never slip in.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== entry || entry.includes("\n")) {
  throw new Error("entry.txt read-back mismatch");
}
