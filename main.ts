import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line entry: a cat's out-of-office reply.
const entryLine =
  "I'm out of office until my human returns; for emergencies, shake the treat bag and wait.";

function saveEntry(directory: string): void {
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "entry.txt"), entryLine + "\n", "utf8");
}

try {
  saveEntry("/output");
} catch {
  saveEntry(join(process.cwd(), "output"));
}

console.log(entryLine);
