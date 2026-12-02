// Name the Final Boss — entry program.
// Writes the boss name, and nothing else, to /output/entry.txt.
// Node 22, stdlib only, deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The name, composed in this session:
// a soft, familiar thing turned final — a lullaby is the sound of
// safety and sleep; "Last" makes it terminal. Three clean beats,
// said aloud it lands like a boss intro card.
const NAME = "The Last Lullaby";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NAME, "utf8");
