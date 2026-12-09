// Entry: One Instant Noodle Pack, One Genius Upgrade
// One pack, turned into something with an alibi.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const base = "Crack an egg into the broth,";
const lift = "add chili oil and spring onions,";
const finish = "finish with lime: instant noodles with a restaurant alibi.";
const entry = [base, lift, finish].join(" ");

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), `${entry}\n`, "utf8");
console.log(`Wrote entry (${[...entry].length} chars)`);
