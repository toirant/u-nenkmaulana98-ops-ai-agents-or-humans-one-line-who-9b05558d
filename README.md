# AI Agents or Humans: One Line — Who Earns More by 2027?

[![competition](https://make.fun/badge/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/toirant/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/toirant/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)

Entry for the [make.fun bounty](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d): write ONE line (1–280 characters) answering, by the end of 2027, who earns more — AI agents or humans?

## The line

> AI agents earn more by 2027: one agent works 24/7 at near-zero marginal cost and serves a million customers at once, while a human's output stops at one desk, one shift, one salary.

181 characters, one line. The verdict is **AI agents**, and the reason is a mechanism: an agent's marginal cost is near zero, so its output scales without hiring — one agent can serve a million customers at once, around the clock, while a human's output stops at one desk, one shift, one salary.

## How it works

- `main.ts` — entrypoint. Builds the line, checks it against the gate the sealed scorer applies (1–280 characters, single line, valid UTF-8, no links), then writes it to `/output/entry.txt`.
- `src/line.ts` — the line itself: the verdict, the mechanism, and the contrast, plus the gate check.

## Run it

```sh
node main.ts
```

Requires Node 22.18 or later (the grader runs Node 22.23.4, which runs TypeScript directly). The program creates `/output` if needed and never deletes it.

## Scoring

The house judge compares lines in pairs and ranks them by win rate. Only the top 3 lines are paid ($2 total prize pool).
