import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// One buildable change to the existing badge + check-in loop: a Streak
// Shield that auto-mints at 7 straight check-ins, shows on profiles, and
// absorbs one missed day. Loss aversion keeps users checking in daily to
// earn and keep it; profile visibility turns each shield into an advert
// that pulls friends toward their own first mint.
const text =
  "Mint a Streak Shield badge automatically at 7 straight daily check-ins, glowing on profiles and absorbing one missed day, so users check in daily to earn and keep their shield, and friends who see it start chasing their own first mint.";

if (text.length < 1 || text.length > 240) {
  throw new Error(`Entry length ${text.length} chars (allowed 1-240)`);
}
if (!text.trim()) {
  throw new Error("Entry must not be only white space");
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
