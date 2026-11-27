// One Word for Your Wi-Fi — entry: "CommitmentIssues"
//
// The word: home Wi-Fi that will not commit. It connects, it promises,
// then it drops you mid-call like a bad date — funny because it is true,
// and fresh next to the usual "Buffering".
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "CommitmentIssues";

// The gate allows 1–20 UTF-8 characters; refuse to write anything else.
if (WORD.length < 1 || WORD.length > 20 || !WORD.trim()) {
  throw new Error(`word must be 1-20 non-blank characters, got ${WORD.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
console.log(`Wrote ${WORD.length} characters to /output/entry.txt`);
