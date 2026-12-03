// One clear job: turn keys and clicks into game moves, then repaint.
import {
  backspace,
  giveUp,
  nextBlend,
  startGame,
  submitGuess,
  typeLetter,
  PHASE_OVER,
  PHASE_PLAY,
  PHASE_RESULT,
  PHASE_TITLE,
} from './game.js';
import { readBest, saveBest } from './render.js';

function bestOf(game, best) {
  return Math.max(best, game.score);
}

/** Wire the document's keys and buttons to the game. `render` repaints. */
export function bindInput(game, renderer, doc = document) {
  let best = readBest();

  function paint() {
    renderer.render(game, best);
  }

  function tryGuess() {
    if (game.phase !== PHASE_PLAY) return;
    const result = submitGuess(game, game.input);
    if (!result.ok && result.reason === 'not-word') {
      game.message = `"${game.input}" is not in the word list — try another word.`;
    } else if (!result.ok && result.reason === 'length') {
      game.message = `That word needs ${game.current.blend.answer.length} letters.`;
    }
    if (game.phase === PHASE_OVER) {
      best = bestOf(game, best);
      saveBest(best);
    }
    paint();
  }

  doc.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (game.phase === PHASE_TITLE && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      startGame(game);
      paint();
      return;
    }
    if (game.phase === PHASE_RESULT && event.key === 'Enter') {
      event.preventDefault();
      nextBlend(game);
      if (game.phase === PHASE_OVER) {
        best = bestOf(game, best);
        saveBest(best);
      }
      paint();
      return;
    }
    if (game.phase === PHASE_OVER && event.key === 'Enter') {
      event.preventDefault();
      startGame(game);
      paint();
      return;
    }
    if (game.phase !== PHASE_PLAY) return;
    if (/^[a-zA-Z]$/.test(event.key)) {
      typeLetter(game, event.key);
      paint();
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      backspace(game);
      paint();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      tryGuess();
    }
  });

  renderer.keyboard.addEventListener('click', (event) => {
    const key = event.target.closest('button');
    if (!key || game.phase !== PHASE_PLAY) return;
    if (key.dataset.letter) {
      typeLetter(game, key.dataset.letter);
      paint();
    } else if (key.dataset.action === 'backspace') {
      backspace(game);
      paint();
    } else if (key.dataset.action === 'enter') {
      tryGuess();
    }
  });

  doc.getElementById('btn-start').addEventListener('click', () => {
    startGame(game);
    paint();
  });
  doc.getElementById('btn-giveup').addEventListener('click', () => {
    if (game.phase !== PHASE_PLAY) return;
    giveUp(game);
    paint();
  });
  doc.getElementById('btn-new').addEventListener('click', () => {
    startGame(game);
    paint();
  });
  doc.getElementById('btn-next').addEventListener('click', () => {
    nextBlend(game);
    if (game.phase === PHASE_OVER) {
      best = bestOf(game, best);
      saveBest(best);
    }
    paint();
  });
  doc.getElementById('btn-again').addEventListener('click', () => {
    startGame(game);
    paint();
  });
}
