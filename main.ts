// One line: a dog's Yelp review of living with its owner — rating,
// complaint, the thing it keeps coming back for, and one exact
// household detail, in dog voice end to end. At most 199 characters,
// one line, non-empty.

import * as files from "node:fs";
import * as paths from "node:path";

const line =
  "3/5 stars. Service is slow — walks promised 'in five minutes' since Tuesday, couch blanket hogged nightly — but I keep returning for the cheese he 'accidentally' drops by the fridge door.";

const shapeRules: Array<[string, boolean]> = [
  ["line must hold some text", line.trim().length > 0],
  ["line must stay within 199 characters", line.length <= 199],
  ["line must stay on one line", !line.includes("\n")],
];

for (const [complaint, passed] of shapeRules) {
  if (!passed) {
    throw new Error(`Dog Yelp review failed its shape check: ${complaint}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
files.mkdirSync(outDir, { recursive: true });
files.writeFileSync(paths.join(outDir, "entry.txt"), line, { encoding: "utf8" });
