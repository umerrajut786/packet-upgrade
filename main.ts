// Design: one upgrade, three jobs — peanut butter gives body, chili crisp
// gives heat and crunch, lime cuts the richness; a jammy egg and scallions
// make the packet look and taste restaurant-plated, all pantry-practical.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const entry: string = 'Whisk a spoon of peanut butter, chili crisp, and lime into the seasoning broth, then crown the noodles with a jammy egg and scallions for a glossy, spicy, restaurant-rich bowl.';
const cap = 180;
const endings = entry.match(/[.!?]/g) ?? [];
if (endings.length !== 1) throw new Error('Exactly one sentence required.');
for (const cue of ['peanut butter', 'chili crisp', 'jammy egg']) if (!entry.includes(cue)) throw new Error(`Missing ${cue}.`);
if (entry.length > cap) throw new Error(`Entry is ${entry.length} chars, over ${cap}.`);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
