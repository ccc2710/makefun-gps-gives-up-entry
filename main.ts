import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "In 300 feet, turn right. In 301, I read your wife's 47 texts asking where you are. I answered her 8 minutes ago.";

if (entry.length < 1 || entry.length > 159) {
  throw new Error(`GPS line must be 1-159 characters, got ${entry.length}.`);
}

const destinations = ["/output/entry.txt", "output/entry.txt"];

for (const path of destinations) {
  const slash = path.lastIndexOf("/");
  const folder = slash > 0 ? path.slice(0, slash) : ".";
  mkdirSync(folder, { recursive: true });
  writeFileSync(path, `${entry}\n`, "utf8");
}

console.log(entry);
console.log(`Saved ${destinations.length} copies of the GPS line (${entry.length} chars).`);

// Where the GPS Finally Gives Up — make.fun entry, one line.
