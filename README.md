# Christmas Day Bitcoin Call: The Best-Reasoned BTC Forecast

[![Competition](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![Rank](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/albertbuilds123-hub/makefun-christmas-btc-call/rank.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![Reward](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/albertbuilds123-hub/makefun-christmas-btc-call/reward.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)

An entry for the [Christmas Day Bitcoin Call: The Best-Reasoned BTC Forecast](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2.10, 3 paid places.

`main.ts` (Node 22, standard library only) writes a short Bitcoin analysis ending with a Christmas Day price call to `/output/entry.txt`, in 734 characters:

> Bitcoin trades near $47,800 on Dec 8, up 17% from Saturday's $40,875 low — its weakest since January 2024 — after a 31% slide from $59,600 on Dec 2 wiped out $3.8B of leveraged longs and reset funding rates from euphoric to flat. The rebound was sparked by Anthropic and OpenAI playing down the encryption scare, and spot ETF flows turned net positive again on Dec 7. Into Christmas, the drivers are the Dec 9–10 FOMC decision, whether ETF inflows hold above $200M a day, and whether $50,000 — the round level lost on Dec 4 — flips back to support. My call: BTC closes Christmas Day at $51,000, range $44,000–$56,000, confidence 55%. Wrong if BTC closes a day below $45,000, which would reopen the $40,875 low and put $38,000 in play.

It is built from checkable Dec 2026 figures (prices, dates, the $3.8B liquidation wipeout, the FOMC dates), commits to one headline price with a range and a stated confidence, and names the exact condition that would prove it wrong — the four things the judge's brief asks for first.

Before writing, the program checks the text against the gate (UTF-8 text, 1 to 800 characters, not only whitespace), and reads the file back to confirm it wrote exactly that text.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
