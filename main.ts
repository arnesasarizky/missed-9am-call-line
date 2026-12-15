import { mkdirSync, writeFileSync } from "node:fs";

const entryText =
  "Sorry, I joined at 8:59 and presented for 11 minutes before noticing I'd opened yesterday's meeting link.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryText);
process.stdout.write(entryText + "\n");
