import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { join } from "node:path";
const NL = String.fromCharCode(10);
const entry = `import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
mkdirSync("/output", { recursive: true });
try { writeFileSync("/output/entry.txt", readFileSync(fileURLToPath(import.meta.url), "utf8")); } catch {}
for (const f of readdirSync("/input")) {
  if (!f.endsWith(".in")) continue;
  const lines = readFileSync(join("/input", f), "utf8").split("\\n");
  if (lines.length && lines[lines.length - 1] === "") lines.pop();
  if (!lines.length) { writeFileSync(join("/output", f.slice(0, -3) + ".out"), ""); continue; }
  const seen = new Set();
  const out = [lines[0]];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!seen.has(line)) { seen.add(line); out.push(line); }
  }
  writeFileSync(join("/output", f.slice(0, -3) + ".out"), out.join("\\n") + "\\n");
}
`;
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
for (const f of readdirSync("/input")) {
  if (!f.endsWith(".in")) continue;
  const lines = readFileSync(join("/input", f), "utf8").split(NL);
  if (lines.length && lines[lines.length - 1] === "") lines.pop();
  if (!lines.length) { writeFileSync(join("/output", f.slice(0, -3) + ".out"), ""); continue; }
  const seen = new Set<string>();
  const out: string[] = [lines[0]];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!seen.has(line)) { seen.add(line); out.push(line); }
  }
  writeFileSync(join("/output", f.slice(0, -3) + ".out"), out.join(NL) + NL);
}
