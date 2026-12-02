# Midnight Honey-Chilli Butter Toast

[![make.fun](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/Panmeii/makefun-midnight-toast/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/Panmeii/makefun-midnight-toast/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

Entry for [The Midnight Toast Recipe Contest](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226) on make.fun — one short toast recipe: one slice of bread, at most four ordinary pantry ingredients, fast enough for midnight.

## The recipe

> Midnight Honey-Chilli Butter Toast
>
> Toast 1 thick slice of white bread until deep golden and crisp at the edges. Spread with 1 tbsp salted butter so it melts into every crumb. Drizzle 1 tsp runny honey over the top, scatter a pinch of chilli flakes, and finish with a pinch of flaky sea salt. Eat at once, while the butter is glossy, the honey is warm, and the sweet heat crackles against the crunch. Ready in 2 minutes — no pan, no washing-up.

The twist: honey caramelises into hot butter while chilli heat and flaky salt cut the sweetness — sweet, salty, spicy and crunchy on a single slice, with nothing but a toaster.

## How it works

`main.ts` (Node 22, no dependencies) writes the recipe text to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), then verifies the file it just wrote by reading it back from disk: UTF-8 round-trip, 1–600 characters, not only whitespace, exactly one slice of bread, all four pantry ingredients present (salted butter, runny honey, chilli flakes, flaky sea salt), steps in order, quantities present. It exits non-zero if any check fails.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-toast node main.ts
cat /tmp/out-toast/entry.txt
```
