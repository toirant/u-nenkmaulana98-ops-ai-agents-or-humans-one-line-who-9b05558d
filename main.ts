// main.ts — entrypoint for "AI Agents or Humans: One Line — Who Earns More by 2027?"
//
// The competition asks for exactly one line of text (1-280 UTF-8 characters)
// answering: by the end of 2027, who earns more — AI agents or humans?
// This program composes that line, checks it against the gate the sealed
// scorer applies, and writes it to /output/entry.txt.
//
// The line itself lives in src/line.ts so the argument (verdict + reason)
// can be read and changed without touching the plumbing here.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { buildLine, checkGate } from "./src/line.ts";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  const line = buildLine();

  // The gate the sealed scorer applies: UTF-8 text, 1 to 280 characters,
  // not only white space, and a single line. Fail loudly here rather than
  // shipping an entry the judge would never see.
  const problems = checkGate(line);
  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`gate: ${problem}`);
    }
    process.exit(1);
  }

  // The gate counts characters, but the scorer reads bytes: confirm the
  // line survives a UTF-8 round trip unchanged before we ship it.
  const roundTripped = Buffer.from(line, "utf8").toString("utf8");
  if (roundTripped !== line) {
    console.error("gate: line is not valid UTF-8 text");
    process.exit(1);
  }

  // Create the output directory if the grader has not made it yet. We only
  // ever create it — never delete it, since the grader mounts it and runs
  // this program as an unprivileged user.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line + "\n", "utf8");

  console.log(
    `wrote ${line.length} characters (${Buffer.byteLength(line, "utf8")} bytes) to ${OUTPUT_PATH}`,
  );
  console.log(line);
}

main();
