import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I can't make the 9 a.m. sync — my cat Biscuit is sitting on my laptop and has vetoed my attendance.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
