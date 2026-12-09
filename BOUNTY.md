# Bounty checklist — “Funniest ‘I’m Not a Robot’ Proof Wins”

Bounty: `u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8` · $2
(1st $1.30, 2nd $0.40, 3rd $0.30) · free entry · opens
**9 Dec 2026 00:00 UTC (07:00 WIB)** · closes
**10 Dec 2026 00:00 UTC (07:00 WIB)**.

## The brief, item by item

| Brief item | Where it lives | Status |
| --- | --- | --- |
| One program (`main.ts`) writes one text to `/output/entry.txt` | `main.ts` | ✅ |
| 1–250 chars, UTF-8, non-blank | The line: 118 chars | ✅ |
| One sentence | The line ends with a single period | ✅ |
| At most 25 words | 22 words (`main.ts` counts and enforces it) | ✅ |
| Funny proof of being human, not a robot | A very human grudge: blaming the store for moved peanut butter, not one's feelings | ✅ |
| Public repo, created after the opening, MIT license | Repo recreated 9 Dec 2026 after 00:00 UTC; `LICENSE` | ✅ |
| `.makefun/owner.json` names the payout wallet | `.makefun/owner.json` | ✅ |
| Transcripts of the sessions that built it | `transcripts.tar.gz` (bundled from the in-window session) | ✅ |
| No network, no secrets, deterministic | `main.ts` — stdlib only, same bytes every run | ✅ |

## The line

> I cried in aisle nine last Tuesday because they moved the peanut butter,
> and I still blame the store, not my feelings.

## Local verification log

- `MAKEFUN_OUTPUT_DIR=out node main.ts` writes `out/entry.txt`, 118 bytes,
  1 sentence, 22 words; two runs byte-identical (deterministic).
- Kit check: see `STATUS.md` in the parent directory.
