// One clear job: the deterministic scenes behind ?shot=start|play|solved|end.
// Each one plays the real rules forward from a fresh game for a fixed script,
// so the frame is what a short game really looks like and the same seed always
// gives the same frame. The scripted guesses are real words from the guess
// list — the ones closest to the answer, so they show the same green/amber
// feedback a player's near-misses would.
import { createGame, nextBlend, startGame, submitScripted } from './game.js';
import { GUESS_WORDS } from './words.js';
import { BLENDS_PER_GAME } from './config.js';

/** How many letters a word shares with the answer in the right spot. */
function positionScore(word, answer) {
  let score = 0;
  for (let i = 0; i < answer.length; i += 1) if (word[i] === answer[i]) score += 1;
  return score;
}

/**
 * The `n` dictionary words closest to the answer (same length, not the
 * answer itself), best first; ties break alphabetically, so the order is
 * the same on every machine.
 */
function nearMisses(answer, n) {
  const lower = answer.toLowerCase();
  return [...GUESS_WORDS]
    .filter((w) => w.length === answer.length && w !== lower)
    .map((w) => ({ w: w.toUpperCase(), s: positionScore(w, lower) }))
    .sort((a, b) => b.s - a.s || (a.w < b.w ? -1 : 1))
    .slice(0, n)
    .map((x) => x.w);
}

/**
 * Two near-misses with different feedback: the closest word, then the
 * closest word that scores lower, so the two rows do not look alike.
 */
function variedPair(answer) {
  const ranked = nearMisses(answer, 40);
  const lower = answer.toLowerCase();
  const first = ranked[0];
  const firstScore = positionScore(first.toLowerCase(), lower);
  const second = ranked.find((w) => positionScore(w.toLowerCase(), lower) < firstScore) ?? ranked[1];
  return [first, second];
}

/**
 * Set a fresh game to the named scene (start, play, solved or end; any other
 * name is start) and return it, painted and ready to screenshot.
 */
export function stageShot(name, seed) {
  const game = createGame(seed);
  if (name === 'play') {
    startGame(game);
    const answer = game.current.blend.answer;
    const [first, second] = variedPair(answer);
    submitScripted(game, first);
    submitScripted(game, second);
    game.input = answer.slice(0, 3);
    return game;
  }
  if (name === 'solved') {
    startGame(game);
    const answer = game.current.blend.answer;
    const [first, second] = variedPair(answer);
    submitScripted(game, first);
    submitScripted(game, second);
    submitScripted(game, answer);
    return game;
  }
  if (name === 'end') {
    // A full game: solve in 2, solve in 4, fail, solve in 1, solve in 3.
    const plan = [2, 4, 0, 1, 3];
    startGame(game);
    for (let i = 0; i < BLENDS_PER_GAME; i += 1) {
      const answer = game.current.blend.answer;
      if (plan[i] === 0) {
        for (const guess of nearMisses(answer, 6)) submitScripted(game, guess);
      } else {
        for (const guess of nearMisses(answer, plan[i] - 1)) submitScripted(game, guess);
        submitScripted(game, answer);
      }
      if (i < BLENDS_PER_GAME - 1) nextBlend(game);
    }
    // The last blend's result panel is dismissed, landing on the final screen.
    nextBlend(game);
    return game;
  }
  return game;
}
