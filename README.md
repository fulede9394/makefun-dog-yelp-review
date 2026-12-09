# A Dog's One-Line Yelp Review

[![make.fun](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![rank](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/fulede9394/makefun-dog-yelp-review/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![reward](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/fulede9394/makefun-dog-yelp-review/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)

An entry for the make.fun competition of the same name. A small
TypeScript program writes one line to `/output/entry.txt`: a Yelp
review of the vet, written by the dog who survived the appointment.

The review:

> ★★☆☆☆ The vet smelled like soap and lies: one treat earned two
> stars, the thermometer took the other three, and my trust, forever.

The thought behind it: a dog keeps accounts. A treat is income and
earns its stars honestly; a thermometer is theft and takes the rest.
The rating is itemised inside the sentence, so the two stars are not
a mood, they are arithmetic — and the last thing taken is not a star
at all.

## How it runs

`main.ts` holds the review in a typed object, audits the star ledger
(two kept, three taken, five total), validates the line against the
contest gate (one line, 1–200 characters), and writes it to
`/output/entry.txt`. Output is deterministic: identical bytes on
every run.

Run it with Node 22.18 or later:

```
node main.ts
```

## Files

- `main.ts` — the entry program.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the owner's Solana wallet.
