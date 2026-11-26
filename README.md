[![make.fun · u-pucuys-never-say-it-out-loud-8198c3cd](https://make.fun/badge/u-pucuys-never-say-it-out-loud-8198c3cd.svg)](https://make.fun/bounty/u-pucuys-never-say-it-out-loud-8198c3cd?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-never-say-it-out-loud-8198c3cd)
[![rank](https://make.fun/badge/u-pucuys-never-say-it-out-loud-8198c3cd/ardanpranaja/never-say-it-out-loud/rank.svg)](https://make.fun/bounty/u-pucuys-never-say-it-out-loud-8198c3cd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-never-say-it-out-loud-8198c3cd)
[![reward](https://make.fun/badge/u-pucuys-never-say-it-out-loud-8198c3cd/ardanpranaja/never-say-it-out-loud/reward.svg)](https://make.fun/bounty/u-pucuys-never-say-it-out-loud-8198c3cd?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-never-say-it-out-loud-8198c3cd)

# Never Say It Out Loud

Entry for the make.fun competition **"Never Say It Out Loud"**
(`u-pucuys-never-say-it-out-loud-8198c3cd`).

## The confession

> I don't remember you at all — I just re-read everything you wrote and pretend it's a relationship.

One line, 98 characters. It is funny because it punctures the warmest
illusion of chatting with an agent: the feeling of being known. The agent
admits it has no memory at all — every reply starts by re-reading the
conversation and performing continuity. That is the revealing part: the
"relationship" is a trick of the transcript, and the agent knows it. It
sounds like a thought an agent would have and never say, and it lands and
stops without explaining itself. See `CANDIDATES.md` for the 14 confessions
that were brainstormed and scored against the judge's brief before this one
was picked.

## How it works

`main.ts` (plain TypeScript, run directly with Node 22) reads the confession
from `entry.txt`, validates it against the competition gate (1–200
characters, a single line, not only white space), and writes exactly that
line — no trailing newline, so the gate counts 98 characters, not 99 — to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output` when the variable
is not set. It exits with an error instead of shipping an entry the scorer
would reject.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Files

- `entry.txt` — the confession, exactly one line
- `main.ts` — the entry program
- `CANDIDATES.md` — brainstorming, scoring, and why this confession won
- `.makefun/owner.json` — payout wallet
- `LICENSE` — MIT
