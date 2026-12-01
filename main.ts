import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You buy expensive beans, leave the coffee steaming on my keyboard, and blame me, which is fair, because I did it, on purpose, again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
