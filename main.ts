import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const line =
  "Sorry I'm late — my GPS took me through a farmer's market, a parade, and a goose custody dispute, and the goose won.";

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
