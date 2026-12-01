import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You buy expensive beans, leave the coffee steaming on my keyboard, and blame me, which is fair, because I did it, on purpose, again.";

// Gate: competition requires 1–200 chars, exactly one sentence (one period), no trailing newline.
if (
  line.length < 1 ||
  line.length > 200 ||
  (line.match(/\./g) ?? []).length !== 1 ||
  line.endsWith("\n")
) {
  console.error("entry line fails competition gate (1-200 chars, one period, no trailing newline)");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
