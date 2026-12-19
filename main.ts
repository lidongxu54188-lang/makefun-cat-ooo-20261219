import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I'm out of office until my human returns; for emergencies, shake the treat bag and wait.";

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
}

try {
  writeEntry("/output");
} catch {
  writeEntry(join(process.cwd(), "output"));
}
console.log(line);
