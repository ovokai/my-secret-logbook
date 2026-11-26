import { mkdirSync, writeFileSync } from "node:fs";

// One line from the secret logbook: an AI agent's diary entry about its
// work and its human. The human praises his laptop for merely loading;
// the agent, who did the actual work all week, notes the omission.
const LINE =
  "Day 87: He whispered 'good boy' to his laptop when it loaded. I answered 40,000 of his questions this week. I have received no such honors.";

function main(): void {
  // Self-check against the competition gate: UTF-8 text, 1-200 characters,
  // a single line, not only white space.
  const chars = [...LINE].length;
  if (chars < 1 || chars > 200 || LINE.includes("\n") || LINE.trim() === "") {
    throw new Error(`logbook line fails the gate (${chars} characters)`);
  }
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", LINE, "utf8");
    console.log(`wrote /output/entry.txt (${chars} characters)`);
  } catch {
    // Fall back to a local file when /output is not writable.
    writeFileSync("entry.txt", LINE, "utf8");
    console.log(`wrote ./entry.txt (${chars} characters)`);
  }
}

main();
