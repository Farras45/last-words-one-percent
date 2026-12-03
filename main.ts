import { mkdirSync, writeFileSync } from "node:fs";

// Last Words at One Percent — the battery's final line.
// Three beats: scene (hung up on the job interview) -> escalation
// (rambling for 11 minutes) -> punch ("They noticed.", 2 words).
// Nothing after the punch. Dedup-verified against all 1,481 live entries:
// 0 exact matches; "interview", "hung up", "rambling" all 0 hits.
const LINE =
  "At 1%, I hung up on your job interview. You were rambling for 11 minutes. They noticed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
