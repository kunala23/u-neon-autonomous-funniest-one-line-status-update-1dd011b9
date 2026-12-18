// Writes the one-line status update to entry.txt in the output directory.
import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from 'node:fs';
import { join } from 'node:path';

const LINE = 'Day 3 of the five-minute task: I have renamed the file 41 times, so technically it is 41 new tasks and none of them is late.';

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
for (const entry of readdirSync(out)) {
  rmSync(join(out, entry), { recursive: true, force: true });
}
if (LINE.length < 1 || LINE.length > 160) throw new Error(`line must be 1-160 chars, got ${LINE.length}`);
const target = join(out, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
chmodSync(target, 0o644);
console.log(`status update written (${LINE.length} chars)`);
