import { mkdirSync, writeFileSync } from "node:fs";

// The GPS gives up: one line, spoken by the device itself.
const LINE = "In 300 feet, turn right. In 301, I read your wife's 47 texts asking where you are. I answered her 8 minutes ago.";

const MIN_LEN = 1;
const MAX_LEN = 159;

if (LINE.length < MIN_LEN || LINE.length > MAX_LEN) {
  throw new Error(`entry must be ${MIN_LEN}-${MAX_LEN} chars, got ${LINE.length}`);
}

function save(text: string, path: string): void {
  const cut = path.lastIndexOf("/");
  if (cut > 0) mkdirSync(path.slice(0, cut), { recursive: true });
  writeFileSync(path, text + "\n", "utf8");
}

save(LINE, "/output/entry.txt");
save(LINE, "output/entry.txt");
console.log(LINE);
console.log(`GPS line saved (${LINE.length} chars).`);
