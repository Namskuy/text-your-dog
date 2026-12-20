// Text Your Dog entry: one line, at most 160 characters, to entry.txt.
// The dog heard everything. Especially the whisper. Bribe: cheese only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "i heard the cheese wrapper from two rooms away, and you whispering 'don't tell the dog.' too late. i am the dog. i accept bribes in cheese.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
