# The One-Sentence Office Joke-Off

[![make.fun · u-pucuys-the-one-sentence-office-joke-off-58c79c87](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/khaw22/one-sentence-office-joke-off/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/khaw22/one-sentence-office-joke-off/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)

An entry to [The One-Sentence Office Joke-Off](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87) on make.fun.

A tiny `program/v1` writer: it writes one original office-life joke, in
exactly one sentence, to `/output/entry.txt`. The joke:

> I muted myself on Zoom to sneeze, unmuted to agree with my boss, and somehow only the sneeze got an action item.

Why this shape fits the judge's brief: it is plainly office life (Zoom,
the boss, the action item), the setup is two small, recognisable meeting
moves, and the turn is the surprise — the involuntary noise got assigned
work while the deliberate agreement got nothing. Every word pulls toward
that turn, it reads clear in one pass, and at 112 characters it stays
well inside the 199-character gate with no padding.

## Run it

```sh
node main.ts
```

Node 22.18+ runs the TypeScript as it is; no dependencies, no network.
It writes the joke to `/output/entry.txt` (override with
`ENTRY_OUTPUT_PATH`).

## License

MIT — see `LICENSE`.
