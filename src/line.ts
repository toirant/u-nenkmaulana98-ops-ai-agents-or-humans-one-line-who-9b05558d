// src/line.ts — the one line itself: the verdict and its sharpest reason.
//
// The question: by the end of 2027, who earns more — AI agents or humans?
//
// The verdict: AI agents. The reason is a mechanism, not a mood: an agent's
// marginal cost is near zero, so its output scales without hiring. One agent
// can serve a million customers at once, around the clock, for roughly the
// cost of running it; a human's output stops at one desk, one shift, one
// salary. When the cost of doing the work collapses, the work — and the
// money attached to it — flows to whoever can do it at that cost. That is
// the agents. The line is written to read like a headline: verdict first,
// then the mechanism in one breath, then the contrast that makes it stick.

export const VERDICT = "AI agents";

export const MECHANISM =
  "one agent works 24/7 at near-zero marginal cost and serves a million customers at once";

export const CONTRAST =
  "while a human's output stops at one desk, one shift, one salary";

/** Compose the entry line from its three parts. */
export function buildLine(): string {
  return `${VERDICT} earn more by 2027: ${MECHANISM}, ${CONTRAST}.`;
}

/**
 * Check a candidate line against the gate the sealed scorer applies:
 * UTF-8 text of 1 to 280 characters, not only white space, a single line.
 * Returns a list of problems; an empty list means the line passes.
 */
export function checkGate(line: string): string[] {
  const problems: string[] = [];

  if (line.trim().length === 0) {
    problems.push("line is empty or only white space");
  }
  if (line.length > 280) {
    problems.push(`line is ${line.length} characters, over the 280 limit`);
  }
  if (line.length < 1) {
    problems.push("line is shorter than 1 character");
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("line spans more than one line");
  }
  // The brief bans links; a stray URL would read as a second claim, not a
  // headline, so refuse it here too.
  if (/https?:\/\//.test(line)) {
    problems.push("line contains a link");
  }

  return problems;
}
