# Christmas Day Bitcoin Call

[![Competition](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e.svg)](https://make.fun/c/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![Rank](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/albertbuilds123-hub/makefun-christmas-btc-call/rank.svg)](https://make.fun/c/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![Reward](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/albertbuilds123-hub/makefun-christmas-btc-call/reward.svg)](https://make.fun/c/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)

A tight, evidence-based Bitcoin forecast for Christmas Day 2026, written
for the [Christmas Day Bitcoin Call](https://make.fun/c/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
bounty on make.fun.

## The entry

`main.ts` (Node 22, standard library only) writes one short analysis to
`/output/entry.txt` and then reads it back to verify the content, the
character count and that the headline price, range and falsifier are all
present. The call: **BTC closes Christmas at $51,000**, range
**$44,000–$56,000**, 55% confident — built on verified 8 December market
data (BTC near $44,700 after the 5 December flush to $41,541 liquidated
$3.8B of longs; ETF flows turned positive; exchange balances keep falling).

## Why this call

The forecast argues from the tape, not from mood: a $3.8B flush that
clears leverage is usually a reset, not a top, and the flows that matter
— ETF money coming back in, coins leaving exchanges — point the same way.
The range is wide on purpose (Christmas is seventeen days out and one
quantum headline could re-test $42,000), and the falsifier is stated
up front so the call can be judged honestly on 25 December.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

It writes `out/entry.txt` (274 characters) and prints its length.
