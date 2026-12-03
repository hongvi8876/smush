// One clear job: the rules of SMUSH, with no DOM in it. A game is plain state;
// every function below takes the game and returns what happened, so the same
// code runs the interactive game and the screenshot scenes.
import { BLENDS, isValidGuess, splitBlend } from './words.js';
import { createRandom, shuffle } from './rng.js';
import {
  BLENDS_PER_GAME,
  GUESSES_PER_BLEND,
  POINTS_PER_SOLVE,
  POINTS_PER_UNUSED_GUESS,
} from './config.js';

export const PHASE_TITLE = 'title';
export const PHASE_PLAY = 'play';
export const PHASE_RESULT = 'result';
export const PHASE_OVER = 'over';

/** A fresh game: the seed deals BLENDS_PER_GAME blends in a fixed order. */
export function createGame(seed) {
  const random = createRandom(seed);
  return {
    seed,
    blends: shuffle(BLENDS, random).slice(0, BLENDS_PER_GAME),
    blendIndex: 0,
    phase: PHASE_TITLE,
    score: 0,
    solved: 0,
    current: null,
    input: '',
    message: '',
    results: [],
  };
}

function newBlend(game) {
  const blend = game.blends[game.blendIndex];
  const { front, tail } = splitBlend(blend);
  game.current = {
    blend,
    front,
    tail,
    guesses: [],
    solved: false,
    failed: false,
    points: 0,
    bestFront: 0,
    bestTail: 0,
  };
  game.input = '';
  game.message = '';
}

/** Start (or restart) a game from the title screen. */
export function startGame(game) {
  game.blendIndex = 0;
  game.score = 0;
  game.solved = 0;
  game.results = [];
  newBlend(game);
  game.phase = PHASE_PLAY;
  game.message = `Blend 1 of ${BLENDS_PER_GAME}: what two words made this one?`;
}

/**
 * The feedback for a guess against the answer: each letter is 'right' (right
 * letter, right spot), 'close' (in the answer, wrong spot) or 'wrong', with
 * duplicates counted the way the answer has them; plus how many letters of
 * the front part and of the tail part sit in their right spots.
 */
export function feedbackFor(guess, answer, front) {
  const marks = Array(answer.length).fill('wrong');
  const remaining = {};
  for (let i = 0; i < answer.length; i += 1) {
    if (guess[i] === answer[i]) marks[i] = 'right';
    else remaining[answer[i]] = (remaining[answer[i]] ?? 0) + 1;
  }
  for (let i = 0; i < answer.length; i += 1) {
    if (marks[i] === 'right') continue;
    if ((remaining[guess[i]] ?? 0) > 0) {
      marks[i] = 'close';
      remaining[guess[i]] -= 1;
    }
  }
  let frontHit = 0;
  for (let i = 0; i < front; i += 1) if (guess[i] === answer[i]) frontHit += 1;
  let tailHit = 0;
  for (let i = front; i < answer.length; i += 1) if (guess[i] === answer[i]) tailHit += 1;
  return { marks, frontHit, tailHit };
}

function finishBlend(game, solved) {
  const cur = game.current;
  cur.solved = solved;
  cur.failed = !solved;
  if (solved) {
    const unused = GUESSES_PER_BLEND - cur.guesses.length;
    cur.points = POINTS_PER_SOLVE + POINTS_PER_UNUSED_GUESS * unused;
    game.score += cur.points;
    game.solved += 1;
  }
  game.results.push({
    blend: cur.blend,
    solved,
    guessesUsed: cur.guesses.length,
    points: cur.points,
  });
  game.phase = PHASE_RESULT;
}

/** Apply a guess to the current blend. Assumes it is already checked. */
function applyGuess(game, word) {
  const cur = game.current;
  const fb = feedbackFor(word, cur.blend.answer, cur.front);
  cur.guesses.push({ word, marks: fb.marks, frontHit: fb.frontHit, tailHit: fb.tailHit });
  cur.bestFront = Math.max(cur.bestFront, fb.frontHit);
  cur.bestTail = Math.max(cur.bestTail, fb.tailHit);
  game.input = '';
  if (word === cur.blend.answer) {
    game.message = `That's it — ${cur.blend.answer}!`;
    finishBlend(game, true);
    return { ok: true, solved: true };
  }
  if (cur.guesses.length >= GUESSES_PER_BLEND) {
    game.message = `Out of guesses — the answer was ${cur.blend.answer}.`;
    finishBlend(game, false);
    return { ok: true, solved: false };
  }
  const left = GUESSES_PER_BLEND - cur.guesses.length;
  game.message = `${left} ${left === 1 ? 'guess' : 'guesses'} left. Front ${cur.bestFront}/${cur.front} · tail ${cur.bestTail}/${cur.tail}.`;
  return { ok: true, solved: false };
}

/**
 * The player's guess: it must be the answer's length and in the word list.
 * Returns { ok, reason } — 'length', 'not-word', or nothing when it lands.
 */
export function submitGuess(game, word) {
  if (game.phase !== PHASE_PLAY) return { ok: false, reason: 'not-playing' };
  const upper = word.toUpperCase();
  const answer = game.current.blend.answer;
  if (upper.length !== answer.length) return { ok: false, reason: 'length' };
  if (!isValidGuess(upper)) return { ok: false, reason: 'not-word' };
  return applyGuess(game, upper);
}

/** A scripted guess (screenshot scenes): the same rules, no word-list check. */
export function submitScripted(game, word) {
  if (game.phase !== PHASE_PLAY) return { ok: false, reason: 'not-playing' };
  return applyGuess(game, word.toUpperCase());
}

/** Give up on this blend: the answer is revealed, no points, move on. */
export function giveUp(game) {
  if (game.phase !== PHASE_PLAY) return;
  game.message = `The answer was ${game.current.blend.answer}.`;
  finishBlend(game, false);
}

/** Advance after a blend's result: next blend, or the final screen. */
export function nextBlend(game) {
  if (game.phase !== PHASE_RESULT) return;
  game.blendIndex += 1;
  if (game.blendIndex >= BLENDS_PER_GAME) {
    game.phase = PHASE_OVER;
    return;
  }
  newBlend(game);
  game.phase = PHASE_PLAY;
  game.message = `Blend ${game.blendIndex + 1} of ${BLENDS_PER_GAME}: what two words made this one?`;
}

/** Type a letter into the current guess (at most the answer's length). */
export function typeLetter(game, letter) {
  if (game.phase !== PHASE_PLAY) return;
  const answer = game.current.blend.answer;
  if (game.input.length < answer.length) game.input += letter.toUpperCase();
}

/** Delete the last typed letter. */
export function backspace(game) {
  if (game.phase !== PHASE_PLAY) return;
  game.input = game.input.slice(0, -1);
}
