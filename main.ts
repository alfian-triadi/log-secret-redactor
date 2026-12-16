import { readFileSync, writeFileSync, readdirSync } from "node:fs";
const e = process.env;
const i = e.MAKEFUN_INPUT_DIR || "/input";
const o = e.MAKEFUN_OUTPUT_DIR || "/output";
const f = readdirSync(i)[0];
const s = readFileSync(i + "/" + f, "latin1");
writeFileSync(o + "/" + f.slice(0, -3) + ".out",
  s.replace(/(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, "[KEY]")
   .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[EMAIL]")
   .replace(/\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/g, "[CARD]"),
  "latin1");
