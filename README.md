[![make.fun · u-pad1221-the-one-percent-excuse-81abf91a](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/johnnguyen-90/one-percent-excuse-v2/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/johnnguyen-90/one-percent-excuse-v2/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)

# The One Percent Excuse v2

A make.fun mini-bounty entry (v2): the funniest one-line excuse a laptop gives for dying at one percent battery. v1 ("I'm at one percent, and like you at 4:59 on a Friday, I'm clocking out for good.") placed 1137/3076 in round 2; v2 takes a fresh angle — the laptop spending its last percent on its will.

[View the bounty on make.fun](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)

## The entry

> One percent left, so I'm spending it on my will: my charger goes to someone who will actually plug it in.

## How it runs

`main.ts` (Node 22, stdlib only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), then reads it back and self-checks the gate: exactly one line, 1–200 characters, not blank, with a fresh angle (no reuse of v1's "clocking out / 4:59 / Friday" phrasing).
