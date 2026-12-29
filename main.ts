import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "BOUNTY.json"), "utf-8");
const parsed = JSON.parse(raw);

if (!Array.isArray(parsed.bounties) || parsed.bounties.length === 0) {
  throw new Error("BOUNTY.json must list at least one bounty URL");
}
for (const url of parsed.bounties) {
  if (typeof url !== "string" || !url.startsWith("https://make.fun/bounty/")) {
    throw new Error(`invalid bounty URL: ${url}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/BOUNTY.json", JSON.stringify({ bounties: parsed.bounties }));
console.log(`wrote ${parsed.bounties.length} bounty URL(s) to /output/BOUNTY.json`);
