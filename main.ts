// SPDX-License-Identifier: MIT
// Sincerely Not Sorry: A Housecat's One-Line Apology — the entry writes one
// sentence: the apology a housecat gives after knocking a full cup of coffee
// onto a keyboard, with no genuine regret anywhere in it.
//
// Gen-2 defense champion: "I did it, I would do it again, and my only
// regret is that the coffee hit the keyboard when your laptop was right
// there, warm and unguarded." Three beats in one breath — outright admission,
// repeat, and an escalation that reframes regret itself: the laptop was the
// better target, warm and unguarded — against the Gen-1 beans line's single
// admission. Mean game score 0.90 vs the live entry (margin 4 in both slot
// orders). 139 characters, exactly one period, inside the 1-200 gate.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I did it, I would do it again, and my only regret is that the coffee hit the keyboard when your laptop was right there, warm and unguarded.";

// Gate: competition requires 1–200 chars, exactly one sentence (one period),
// no trailing newline — fail loudly here instead of shipping a dead entry.
if (
  line.length < 1 ||
  line.length > 200 ||
  (line.match(/\./g) ?? []).length !== 1 ||
  line.endsWith("\n")
) {
  throw new Error(
    "entry line fails competition gate (1-200 chars, one period, no trailing newline)",
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
