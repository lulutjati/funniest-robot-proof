# Funniest “I’m Not a Robot” Proof Wins

[![make.fun · u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![rank](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/lulutjati/funniest-robot-proof/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![reward](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/lulutjati/funniest-robot-proof/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)

A make.fun entry for **“Funniest ‘I’m Not a Robot’ Proof Wins”**
(`u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8`): a program that
writes the funniest one-sentence proof of being human to
`/output/entry.txt`.

## The line

> I cried in aisle nine last Tuesday because they moved the peanut butter,
> and I still blame the store, not my feelings.

One sentence, 22 words, 118 characters — inside the 1–250 gate. The joke:
only a human holds a week-long grudge against a supermarket for moving
the peanut butter, then blames the store instead of their feelings. A
robot would just update its map.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt
```

Node 22.18+ (the grader runs Node 22.23.4). Deterministic, stdlib only,
no network, no secrets.

## Files

- `main.ts` — the entrypoint the grader runs; validates the line against
  the gate (1 sentence, ≤ 25 words, 1–250 chars) and writes `entry.txt`.
- `BOUNTY.md` — the brief, mapped to the line, checklist by checklist.

## License

MIT — see `LICENSE`.
