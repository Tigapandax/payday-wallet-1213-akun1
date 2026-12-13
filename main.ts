import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert";

const entry =
  "Yesterday you whispered 'we're rich' to me; today, after $812 rent, your brother's $200 'till Friday,' and one 1:47 a.m. air fryer, I hold a bus token and confidence.";

function gate(t: string): boolean {
  return (
    t.length >= 1 &&
    t.length <= 200 &&
    !t.includes("\n") &&
    t.includes("$812 rent") &&
    t.includes("1:47 a.m. air fryer") &&
    t.includes("bus token")
  );
}

assert(gate(entry), "entry must pass gate");
assert(!gate(""), "empty must fail");
assert(!gate("x".repeat(201)), "overlong must fail");
assert(!gate("I am empty now."), "missing specifics must fail");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", entry);
assert.strictEqual(readFileSync(outDir + "/entry.txt", "utf8"), entry);
console.log(entry);
console.log(entry.length);
