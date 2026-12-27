// The three typing dots appeared, paused, then vanished without a message.
// This one-liner sits in that silence: it has to choose between the tender
// thing she might have typed and the embarrassing thing, so it believes both.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_ONE_LINER_CHARACTERS = 140;

const opening = "Dots gone: either she deleted 'I miss you' ";
const middle = "or 'your fly was open at lunch,' ";
const closing = "and I'm eating toast over the sink like both are true.";

const oneLiner = opening + middle + closing;

if (oneLiner.length < 1) {
  throw new Error("The one-liner is empty; it must contain at least 1 character.");
}

if (oneLiner.length > MAX_ONE_LINER_CHARACTERS) {
  throw new Error(
    `The one-liner is ${oneLiner.length} characters, over the ${MAX_ONE_LINER_CHARACTERS}-character limit.`,
  );
}

if (/[\r\n]/.test(oneLiner)) {
  throw new Error("The one-liner must stay on a single line; remove any line breaks.");
}

if (oneLiner !== oneLiner.trim()) {
  throw new Error("The one-liner must not start or end with whitespace.");
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), oneLiner, "utf8");

console.log(`Wrote entry.txt (${oneLiner.length} characters)`);
