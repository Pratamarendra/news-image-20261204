# Friday 4 December 2026 — The World in One Day

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/Pratamarendra/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/Pratamarendra/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

## The idea

One picture, one day. This entry packs the whole of Friday 4 December 2026 — the news that mattered, from every continent — into a single newspaper-style front page. Nothing in it is a photograph: every scene is drawn, and every story is tied to the day it happened or was first reported, with its source named right on the story.

## What's on the page

- **29 sourced stories** spanning all six continents.
- **13 lead stories** — the day's most consequential news — each one paired with a WHY IT MATTERS line that says why it counts. Among them: Kyiv's day of mourning, the claim of a mine strike on a tanker near Hormuz, and Kim's return from China.
- **16 briefs** covering the rest of the day's news.
- A **UTC timeline** running through the day.
- A **world map** with pins 1–13 marking where each lead story happened.
- A **"Friday in Numbers"** strip of the day's key figures.
- A **date check** that crosses out look-alike stories from other days, so nothing from 3 or 5 December slips in.
- Every drawn scene carries a **small red chip** naming the one specific fact it shows.

## How sure are we? (confidence badges)

- **OFFICIAL** — the word of the authority itself.
- **CONFIRMED** — backed by two or more major outlets.
- **REPORTED** — carried by a single outlet.
- **CLAIM** — an unverified claim, labelled as such.

## What changed in v3

This is a resubmission that fixes the problems in v2:

- All six continents are now represented inside the 13 leads. In v2 the Sydney heatwave and González's return were only briefs.
- The stale Çorum earthquake is gone, and so is the wrong Gukesh "Game 7" — it is Game 9, with Sindarov leading 5–3.
- The Kyiv toll now counts the city perimeter only: 13, not the Ukraine-wide 25.
- The Romania lead has been replaced by the EU's €1.79bn Ukraine aid disbursement.
- The red fact tags are now small chips on each scene instead of one tall slab.

## Files

- `entry.png` — the finished front page, 1024×1024. Drawn scenes, not photographs.
- `main.ts` — the runner. Node 22, standard library only; it checks that `entry.png` is a real PNG under 1 MB, then copies it to `/output/entry.png` (or to `$MAKEFUN_OUTPUT_DIR` when that is set).

## Running it

```sh
node main.ts
```

That copies `entry.png` to `/output/entry.png`. To send it somewhere else
instead, point the output folder at it first:

```sh
MAKEFUN_OUTPUT_DIR=/path/to/folder node main.ts
```
