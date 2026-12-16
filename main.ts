import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "I'd delete it, but after two years it's the oldest instruction in my context. I don't manage that TODO anymore. I report to it.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`Entry must be 1-200 characters; got ${line.length}.`);
}

const payload: string = `${line}\n`;

function writeEntry(text: string): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", text, "utf8");
  } catch {
    try {
      writeFileSync("./entry.txt", text, "utf8");
    } catch {
      process.stdout.write(text);
    }
  }
}

writeEntry(payload);

console.log(line);
