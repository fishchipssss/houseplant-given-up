// One Line From a Houseplant That Has Given Up — make.fun bounty entry.
// Writes one line spoken by a houseplant that has given up to
// entry.txt in the output directory (MAKEFUN_OUTPUT_DIR, default
// /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: instead of a generic watering complaint, the plant calmly
// declines a late rescue and names the replacement — the new fern now
// gets the light it begged for months ago. The resignation, the
// specific grievance and the quiet accusation are the joke.
const entry =
  "Don't bother moving me to the window now; I've made peace with watching the new fern take the light I begged for in March.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
