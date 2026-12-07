# TIDELETTERS — 6 Letters, 3 Doors, 1 Rising Tide

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/kara93-code/best-point-and-click-game-20261206-2000-entry/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/kara93-code/best-point-and-click-game-20261206-2000-entry/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

Entry for the [make.fun bounty "Make the best point and click game"](https://make.fun/bounty/best-point-and-click-game-20261206-2000).

A complete point-and-click adventure in a stilt village at dusk. Nara the
letter courier must deliver 6 letters to 3 doors before the rising tide
closes them. Every letter carries a wax seal — anchor, tea leaf or lantern
— and every door wears the seal plate it answers to.

## The seal pays

Delivering a letter pays a decomposed score, shown on the banner every
time: `DELIVERED +120 = SEAL 40 x TIDE 2 x STREAK 1.5`. A fast delivery
pays double on the tide multiplier; a streak of correct doors pays more on
the streak multiplier. A wrong door costs 15 seconds of tide, breaks the
streak — and the heron remembers it, and says so.

## Play

- **Click a door** — Nara walks there and delivers the letter in hand
- **Click the heron** — it gives the clue for the current letter and
  remembers every wrong door you tried
- **Click a letter in the ledger** (or press **L**) — choose which letter
  to carry; each address is a story riddle, never a combine puzzle
- **1 / 2 / 3** — walk to a door; **H** — ask the heron; **Enter** —
  deliver to the door under the cursor
- The tide gives back 30 seconds per good delivery. Deliver all 6 letters
  before it runs out.

## Layout

- `game/` — the playable game as static files (Canvas 2D, no library, no
  network): `index.html` plus `src/` split by job — `state.js` (rules),
  `scene.js` (painting), `dialogue.js` (lines + memory), `inventory.js`
  (strip + ledger), `tide.js` (clock + score), `input.js` (pointer +
  keyboard), `render.js` (the frame), `shots.js` (screenshot scenes),
  `main.js` (boot + loop)
- `main.ts` — the Node 22 entrypoint: copies `game/` + `screenshots/` to
  `/output` and writes `dossier.json` with the kit's `buildDossier`
- `screenshots/` — 4 real renders of the game's own code in a browser
