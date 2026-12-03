// One Sentence, One Unpopular Truth — make.fun entry (program/v1).
// Writes a single brutally honest sentence to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The grader runs `node /bot/main.ts` with cwd `/` on a read-only /bot,
// so the output directory comes from the environment, never a repo path.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Most meetings exist so nobody has to admit the decision was already made in a chat.";

// Mirror the sealed gate (RULES.txt): UTF-8 text of 1 to 200 characters, not
// only white space — and the judge brief's discipline of exactly one sentence.
// Fail loudly instead of silently shipping an entry the gate would refuse.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Exactly one sentence: one terminal period, no other sentence-ending mark.
  const terminators = line.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !line.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
