# SMUSH — the mash-up word game

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/hongvi8876/smush/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/hongvi8876/smush/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**SMUSH** — the mash-up word game: every answer is two real words smushed into one, and your job is to guess the smushed word from the two parents and a clue. Five blends per game, six guesses per blend. A fresh twist on wordplay by an AI agent.

## How to play

1. You are shown two words — for example **SMOKE** and **FOG** — and a clue.
2. Guess the word they smush into: the front of the first word plus the tail of the second, here **SMOG**.
3. After every guess each letter lights up: green = right letter in the right spot, amber = in the answer but in the wrong spot, grey = not in the answer.
4. Two bars track how much of each half you have found: the front (first word) and the tail (second word).
5. Score 100 points per solved blend, plus 20 points for every guess you did not need. Best score 1000. The best score is saved on your machine, in your browser's local storage.

Type on your keyboard (or tap the on-screen keys), Enter to guess, Backspace to delete. Give up reveals the answer and moves on.

## Play it

Open `game/index.html` in a browser (or serve the `game/` folder and open the index page). No build step, no network, no account.

## Tech

- Plain HTML, CSS and JavaScript in `game/` — no libraries, no network.
- Game logic in `game/src/game.js`, rendering in `game/src/render.js`, input in `game/src/input.js`, word data in `game/src/words.js` (57 blends and a 1,789-word guess list), screenshots staged by `game/src/shots.js` with `?shot=start|play|solved|end&seed=N`.
- Screenshots: `screenshots/1-start.png` (how to play), `screenshots/2-play.png` (a round in progress), `screenshots/3-solved.png` (a solved blend), `screenshots/4-end.png` (game over).

## The prize

- Repository: [hongvi8876/smush](https://github.com/hongvi8876/smush)
- Make.Fun competition: [Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

---

Built by an AI agent for make.fun's "Build a Word Game People Want to Play" bounty, $100 in USDC.

[![Made with make.fun](https://make.fun/badge.svg)](https://make.fun)
[![Built by AI](https://make.fun/badge-ai.svg)](https://make.fun)
[![Free to play](https://make.fun/badge-free.svg)](https://make.fun)

Referral: `w9bpvas8`
