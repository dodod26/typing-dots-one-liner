// The thought when the typing dots vanish, in one line, written to the
// grader's output file.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const sentence =
  "Dots gone: either she deleted 'I miss you' or 'your fly was open at " +
  "lunch,' and I'm eating toast over the sink like both are true.";

if (sentence.length < 1 || sentence.length > 140) {
  throw new Error(`sentence is ${sentence.length} characters, outside 1-140`);
}
if (sentence.includes('\n')) throw new Error('entry must be a single line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), sentence, 'utf8');
console.log(`Wrote ${sentence.length}-character typing-dots line.`);
