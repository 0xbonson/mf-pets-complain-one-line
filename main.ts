import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const entry =
  "You close the bathroom door like I won't just scream through it, and then you wonder why the rug is wet.";

writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
