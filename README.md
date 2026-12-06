# The Last Lamp of Tanjung Api

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/HirokiAkihiko/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/HirokiAkihiko/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**Make the best point and click game** — make.fun bounty `best-point-and-click-game-20261206-2000` · $100 shared by the top 50 entries · deadline 2026-12-08T03:00:00+07:00.

Bounty: [best-point-and-click-game-20261206-2000 on make.fun](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

## The game

Mira, apprentice keeper of the Tanjung Api lighthouse, has one night to relight the great lamp before the storm takes the ferry. The lamp room is painted in code: a round storm window, a brass telescope, logbooks from 1968, a locked tool drawer, a worn rug, old Bram by the stove, and Kiko the cat.

- **Click to explore** — every hotspot answers with a line of story, and hovering shows what it is. Tab cycles hotspots, Enter uses the focused one.
- **A puzzle from the story, not from combining everything** — oil first, then a fresh wick, then a flame, exactly as Bram's notebook says. Try it out of order and the room tells you why.
- **An NPC who remembers** — Bram greets Mira differently the first time, hides his storm matches until he sees the oil can in her hand, and changes his mind about her once the lamp burns.
- **Inventory with a job for every item** — the notebook (the clue), the spare wick, the brass key under the rug, the oil can in the drawer, the storm matches from Bram's coat.
- **Win** by lighting the lamp: the beam turns, gold over black water, and the ferry answers with its horn.
- **Sound is synthesized** (WebAudio clicks, drawer scrape, match strike, lamp hum) — no audio files, no network requests, plain static files under `game/`.

## Play

```sh
node serve.ts
# open http://localhost:8080
```

Mouse and keyboard: click hotspots, Tab / Shift-Tab to cycle, Enter to use, 1-9 to pick an inventory item, H for a hint, M to mute, Esc to put an item away.

`?shot=cover|mid|puzzle|finale` stages a screenshot scene (the same states a player reaches by playing).

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored make.fun library.
