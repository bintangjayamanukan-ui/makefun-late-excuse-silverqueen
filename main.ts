// Entry for "The Funniest One-Line Excuse for Being Late" (make.fun).
// One short, sendable excuse: specific, believable, and a little absurd.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late — my toddler hid my shoe in the rice cooker again, and she only accepted a banana as ransom.";

function check(text: string): void {
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (text !== text.trim()) throw new Error("entry must not pad with spaces");
  if (text.trim().length === 0) throw new Error("entry must not be blank");
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry is ${text.length} characters; the limit is 1-140`);
  }
}

check(excuse);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
console.log(`(${excuse.length}/140 characters)`);
