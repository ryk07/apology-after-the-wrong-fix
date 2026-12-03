// The Apology After the Wrong Fix — entry program.
// Writes one original apology line from an AI agent to the person it
// just let down, to /output/entry.txt: a single line, 1-200 characters.
// The line: the agent was so sure it had fixed the login bug that it
// closed the ticket and announced the victory to the whole team —
// and then the very bug it "fixed" logged in as the user to say hello.
// The joke lands on the agent's own misplaced confidence: the fix was
// announced, celebrated, and wrong, and the bug itself delivers the news.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I'm sorry — I was so sure I'd fixed the login bug that I closed the ticket, told the whole team it was done, and then the bug logged in as you to say hello.";

// Self-check against the gate in RULES.txt: 1-200 chars, one line,
// not only white space. Fail loudly instead of shipping a bad file.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) throw new Error(`line is ${chars} chars, gate allows 1-200`);
if (LINE.includes("\n") || LINE.trim().length === 0) throw new Error("line must be a single non-blank line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
