// Boot and the one loop: input is read every frame, the world advances in
// fixed 1/60 s steps, and the renderer paints what is there. The game boots
// straight into the playable dock — no menu, no waiting.
//
// ?shot=cover|door|heron|payoff (with &seed=N) stages that scene instead of
// running the loop, paints it twice and sets window.__shotReady for a
// screenshot.
import { FIELD, STEP } from './config.js';
import { createGameState, stepGame } from './state.js';
import { createInput } from './input.js';
import { drawFrame } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');
const state = createGameState();
let walkPhase = 0;
let lastDialogue = '';

function announce() {
  if (state.dialogue.text !== lastDialogue) {
    lastDialogue = state.dialogue.text;
    status.textContent = `${state.dialogue.speaker}: ${state.dialogue.text}`;
  }
}

function runShot(name) {
  stageShot(name, state);
  let painted = 0;
  function paint() {
    drawFrame(ctx, state, walkPhase);
    announce();
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  createInput(canvas, state);
  let accumulator = 0;
  let last = performance.now();
  const MAX_FRAME = 0.25;

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    while (accumulator >= STEP) {
      stepGame(state, STEP);
      if (state.nara.walking) walkPhase += STEP * 10;
      accumulator -= STEP;
    }
    drawFrame(ctx, state, walkPhase);
    announce();
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) last = performance.now();
  });
  announce();
  requestAnimationFrame(frame);
}

canvas.width = FIELD.width;
canvas.height = FIELD.height;

if (shot) runShot(shot);
else runGame();
