// Boot: ?seed=N fixes the dealt blends. ?shot=start|play|solved|end (with
// &seed=N) stages that scene instead of running the loop, paints it and sets
// window.__shotReady for a screenshot.
import { createGame } from './game.js';
import { createRenderer } from './render.js';
import { bindInput } from './input.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const renderer = createRenderer(document);

if (shot) {
  const game = stageShot(shot, seed);
  renderer.render(game, 0);
  requestAnimationFrame(() => {
    renderer.render(game, 0);
    window.__shotReady = true;
  });
} else {
  const game = createGame(seed);
  bindInput(game, renderer);
  renderer.render(game, 0);
}
