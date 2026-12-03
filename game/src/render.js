// One clear job: paint the game state into the page. It reads the game and
// writes the DOM; it never changes the rules.
import { GUESSES_PER_BLEND, BLENDS_PER_GAME } from './config.js';
import { PHASE_OVER, PHASE_PLAY, PHASE_RESULT, PHASE_TITLE } from './game.js';

const KEY_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

/** The best score, read from the browser when it lets us. */
export function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem('smush-best') ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

export function saveBest(value) {
  try {
    window.localStorage.setItem('smush-best', String(value));
  } catch {
    // Storage can be off: the best score then lasts this visit only.
  }
}

export function createRenderer(doc) {
  const $ = (id) => doc.getElementById(id);
  const screens = {
    [PHASE_TITLE]: $('screen-title'),
    [PHASE_PLAY]: $('screen-play'),
    [PHASE_RESULT]: $('screen-result'),
    [PHASE_OVER]: $('screen-over'),
  };

  // The on-screen keyboard, built once; keys are coloured as the game goes.
  const keyboard = $('keyboard');
  for (const row of KEY_ROWS) {
    const rowEl = doc.createElement('div');
    rowEl.className = 'key-row';
    for (const letter of row) {
      const key = doc.createElement('button');
      key.type = 'button';
      key.className = 'key';
      key.dataset.letter = letter;
      key.textContent = letter;
      rowEl.appendChild(key);
    }
    keyboard.appendChild(rowEl);
  }
  const actionRow = doc.createElement('div');
  actionRow.className = 'key-row';
  for (const [label, action] of [['ENTER', 'enter'], ['⌫', 'backspace']]) {
    const key = doc.createElement('button');
    key.type = 'button';
    key.className = 'key wide';
    key.dataset.action = action;
    key.textContent = label;
    actionRow.appendChild(key);
  }
  keyboard.appendChild(actionRow);

  function keyMarks(game) {
    const rank = { wrong: 1, close: 2, right: 3 };
    const marks = {};
    for (const g of game.current?.guesses ?? []) {
      for (let i = 0; i < g.word.length; i += 1) {
        const letter = g.word[i];
        if ((rank[g.marks[i]] ?? 0) > (rank[marks[letter]] ?? 0)) marks[letter] = g.marks[i];
      }
    }
    return marks;
  }

  function renderGuesses(game) {
    const box = $('guesses');
    box.textContent = '';
    const cur = game.current;
    const len = cur.blend.answer.length;
    for (let r = 0; r < GUESSES_PER_BLEND; r += 1) {
      const row = doc.createElement('div');
      row.className = 'guess-row';
      const guess = cur.guesses[r];
      for (let i = 0; i < len; i += 1) {
        const cell = doc.createElement('span');
        cell.className = 'cell';
        if (guess) {
          cell.textContent = guess.word[i];
          cell.classList.add(guess.marks[i]);
        } else if (r === cur.guesses.length && i < game.input.length) {
          cell.textContent = game.input[i];
          cell.classList.add('typed');
        }
        row.appendChild(cell);
      }
      box.appendChild(row);
    }
  }

  function renderPlay(game, best) {
    const cur = game.current;
    $('blend-label').textContent = `Blend ${game.blendIndex + 1} of ${BLENDS_PER_GAME}`;
    $('score-label').textContent = `Score ${game.score}`;
    $('best-label').textContent = `Best ${best}`;
    $('word-a').textContent = cur.blend.a;
    $('word-b').textContent = cur.blend.b;
    $('clue').textContent = cur.blend.clue;
    $('answer-length').textContent = cur.blend.answer.length;
    $('bar-a-word').textContent = cur.blend.a;
    $('bar-b-word').textContent = cur.blend.b;
    $('bar-a-fill').style.width = `${(100 * cur.bestFront) / cur.front}%`;
    $('bar-b-fill').style.width = `${(100 * cur.bestTail) / cur.tail}%`;
    $('bar-a-text').textContent = `${cur.bestFront}/${cur.front}`;
    $('bar-b-text').textContent = `${cur.bestTail}/${cur.tail}`;
    $('message').textContent = game.message;
    renderGuesses(game);
    const marks = keyMarks(game);
    for (const key of keyboard.querySelectorAll('.key[data-letter]')) {
      key.classList.remove('right', 'close', 'wrong');
      if (marks[key.dataset.letter]) key.classList.add(marks[key.dataset.letter]);
    }
  }

  function renderResult(game) {
    const cur = game.current;
    $('result-title').textContent = cur.solved ? 'Solved!' : cur.guesses.length >= GUESSES_PER_BLEND ? 'Out of guesses' : 'Given up';
    $('result-answer').textContent = `${cur.blend.a} + ${cur.blend.b} = ${cur.blend.answer}`;
    $('result-detail').textContent = cur.solved
      ? `${cur.blend.clue} — ${cur.points} points (${cur.guesses.length} ${cur.guesses.length === 1 ? 'guess' : 'guesses'} used).`
      : `${cur.blend.clue} — no points this blend.`;
    $('btn-next').textContent = game.blendIndex + 1 >= BLENDS_PER_GAME ? 'See results' : 'Next blend';
  }

  function renderOver(game, best) {
    $('final-score').textContent = `Score ${game.score}`;
    $('final-blends').textContent = `You solved ${game.solved} of ${BLENDS_PER_GAME} blends.`;
    const recap = $('final-recap');
    recap.textContent = '';
    for (const r of game.results) {
      const li = doc.createElement('li');
      li.textContent = `${r.blend.a} + ${r.blend.b} = ${r.blend.answer} — ${r.solved ? `${r.points} points` : 'not solved'}`;
      recap.appendChild(li);
    }
    $('final-best').textContent = game.score >= best && game.score > 0 ? 'A new best score!' : `Best score: ${best}`;
  }

  /** Paint every screen from the game state. `best` is the stored best score. */
  function render(game, best) {
    for (const [phase, el] of Object.entries(screens)) el.hidden = phase !== game.phase;
    // The result panel floats over the play screen, so both stay visible.
    if (game.phase === PHASE_RESULT) {
      screens[PHASE_PLAY].hidden = false;
      renderPlay(game, best);
      renderResult(game);
    } else if (game.phase === PHASE_PLAY) {
      renderPlay(game, best);
    } else if (game.phase === PHASE_OVER) {
      renderOver(game, best);
    } else {
      $('title-best').textContent = best > 0 ? `Best score: ${best}` : 'Five blends, six guesses each — how many can you smush?';
    }
    const status = doc.getElementById('status');
    if (status) status.textContent = game.message;
  }

  return { render, keyboard };
}
