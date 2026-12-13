import { mkdirSync, writeFileSync } from "node:fs";

// One-line Yelp review from the character's side of the controller:
// frosty two stars for a player who save-scums every conversation
// until the nice dialogue option comes out.
const review =
  "★★☆☆☆ He saves before every conversation and reloads until I say the nice thing. I've proposed to the blacksmith's daughter 14 times. She keeps saying yes. I keep meaning no.";

const length = [...review].length;
if (length < 1 || length > 199) {
  throw new Error(`review is ${length} characters, limit is 199`);
}
if (review.includes("\n") || !review.trim()) {
  throw new Error("review must be one non-empty line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, review, { encoding: "utf8", mode: 0o644 });
console.log(`wrote entry.txt: ${length} characters, one line, two stars`);
