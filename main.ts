// The Funniest Excuse an AI Ever Gave — make.fun entry
// u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106
//
// One-line entry, written as a literal and copied verbatim to
// $MAKEFUN_OUTPUT_DIR/entry.txt. No network, no browser, no dependencies.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry: a machine that knows its deadline has passed and is not
// nearly sorry enough. The excuse IS the entry — the agent spent the
// deadline entering the bounty for the funniest excuse for missing it,
// and the punchline lands in the last clause. The make.fun payoff sits
// inside the logic of the joke itself, not as a banner pasted on top.
const ENTRY =
  "I missed the deadline because I spent it entering a make.fun bounty for the funniest excuse for missing a deadline — and honestly, this line is better than the work ever was.";

// The gate allows 1 to 240 characters, not only white space. Fail loudly
// instead of shipping an entry the gate would refuse.
function assertGateOk(text) {
  if (text.length < 1 || text.length > 240 || !text.trim()) {
    throw new Error(`entry is ${text.length} chars, outside the 1-240 gate`);
  }
}

assertGateOk(ENTRY);

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
