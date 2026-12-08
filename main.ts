// Entry for make.fun's "Christmas Day Bitcoin Call" bounty
// (u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e),
// Node 22, standard library only.
//
// The task: a short English analysis of Bitcoin ending with one price
// call for Christmas Day 2026. The judge weighs, in order: a concrete
// Christmas Day prediction; a case built from checkable drivers with
// figures and dates; one headline price plus a range and a stated
// confidence; the assumptions and what would prove the call wrong;
// tight plain English.
//
// The line below is written from fresh Dec 8 2026 market data: BTC near
// $47,800, up 17% from Saturday's $40,875 low (weakest since January
// 2024) after a 31% slide from $59,600 on Dec 2 wiped out $3.8B of
// leveraged longs. It names the FOMC decision, ETF flows and the $50,000
// level as the drivers, commits to $51,000 with a $44,000-$56,000 range
// at 55% confidence, and states the invalidation: a daily close below
// $45,000.
//
// The program writes the analysis to /output/entry.txt, checking it
// first against the gate (UTF-8 text, 1 to 800 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The analysis itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the text.
const LINE = "Bitcoin trades near $47,800 on Dec 8, up 17% from Saturday's $40,875 low — its weakest since January 2024 — after a 31% slide from $59,600 on Dec 2 wiped out $3.8B of leveraged longs and reset funding rates from euphoric to flat. The rebound was sparked by Anthropic and OpenAI playing down the encryption scare, and spot ETF flows turned net positive again on Dec 7. Into Christmas, the drivers are the Dec 9–10 FOMC decision, whether ETF inflows hold above $200M a day, and whether $50,000 — the round level lost on Dec 4 — flips back to support. My call: BTC closes Christmas Day at $51,000, range $44,000–$56,000, confidence 55%. Wrong if BTC closes a day below $45,000, which would reopen the $40,875 low and put $38,000 in play.";

const MAX_CHARS = 800;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
