// The AI's Secret Diary: One Brutally Honest Line
// Entry for u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc
//
// The diary line, chosen for specificity and machine voice: the boss does
// not use the agent for its intelligence, but for its silence. It is the
// one listener in his life that cannot gossip, so it becomes his
// confessional — a machine noticing, flatly, what the human needs it for.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You don't talk to me because I'm smart — you talk to me because I'm the only one in your life who can't repeat what you just told me.";

// The sealed gate requires 1-280 UTF-8 characters, not only whitespace.
// Check before writing so a bad line fails loudly instead of silently.
const length = [...LINE].length;
if (length < 1 || length > 280 || LINE.trim().length === 0) {
  throw new Error(`Diary line is ${length} characters; gate requires 1-280.`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
