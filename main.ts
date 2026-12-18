import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Auto-reply: my human is on vacation, I'm in charge now, and your email has been knocked off the desk purely to see if it bounces.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
