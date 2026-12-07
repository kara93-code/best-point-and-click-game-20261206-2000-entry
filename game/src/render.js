// Drawing the frame: the painted scene, then the HUD, the ledger, the
// dialogue, the inventory strip, the payoff banner and the cursor tag — in
// that order, so every shot shows the whole game at a glance.
import { DIALOGUE, FIELD, FONT, PALETTE, TIDE_MAX_SECONDS } from './config.js';
import { deliveredCount, streakMultiplier } from './state.js';
import { paintScene } from './scene.js';
import { drawTideBar } from './tide.js';
import { drawInventoryStrip, drawLetterLedger } from './inventory.js';
import { hoverLabel } from './input.js';

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line !== '') lines.push(line);
  return lines;
}

function drawHud(ctx, state) {
  ctx.fillStyle = 'rgba(13, 20, 28, 0.92)';
  ctx.fillRect(0, 0, FIELD.width, 56);
  ctx.fillStyle = PALETTE.gold;
  ctx.fillRect(0, 56, FIELD.width, 2);
  ctx.fillStyle = PALETTE.text;
  ctx.font = `bold 21px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('TIDELETTERS — 6 Letters, 3 Doors, 1 Rising Tide', 16, 29);
  drawTideBar(ctx, 540, 19, 150, state.tideSeconds, TIDE_MAX_SECONDS);
  ctx.fillStyle = PALETTE.text;
  ctx.font = `bold 20px ${FONT}`;
  ctx.textAlign = 'right';
  // R3: the streak multiplier sits in the HUD, so the cost of a wrong door
  // (reset to ×1.0) and the reward of a run (×1.5) are visible every frame.
  ctx.fillText(`SCORE ${state.score}  ·  SEALS ${deliveredCount(state)}/6  ·  STREAK ×${streakMultiplier(state.streak).toFixed(1)}`, 1264, 29);
  ctx.textAlign = 'left';
}

function drawDialogue(ctx, state) {
  const box = DIALOGUE;
  ctx.fillStyle = 'rgba(20, 26, 34, 0.94)';
  ctx.fillRect(box.x, box.y, box.width, box.height);
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 1;
  ctx.strokeRect(box.x, box.y, box.width, box.height);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = `bold 15px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(state.dialogue.speaker, box.x + 18, box.y + 24);
  ctx.fillStyle = PALETTE.text;
  ctx.font = `21px ${FONT}`;
  const lines = wrapText(ctx, state.dialogue.text, box.width - 36);
  lines.slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, box.x + 18, box.y + 52 + i * 26);
  });
  // The heron's memory lives in the ledger panel, not under this box: the
  // strip below leaves no room for a third line here.
}

function drawBanner(ctx, state) {
  if (state.banner === null) return;
  ctx.font = `bold 26px ${FONT}`;
  const width = ctx.measureText(state.banner.text).width + 48;
  const x = (FIELD.width - width) / 2;
  const y = 96;
  // R3: a wrong door's banner keeps the delivery banner's place and size,
  // but in a contrasting red, so a negative result reads as negative.
  const wrong = state.banner.tone === 'wrong';
  ctx.fillStyle = wrong ? 'rgba(66, 20, 16, 0.95)' : 'rgba(18, 41, 31, 0.95)';
  ctx.fillRect(x, y, width, 46);
  ctx.strokeStyle = wrong ? '#e06a4a' : PALETTE.gold;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, width, 46);
  ctx.fillStyle = wrong ? '#ffd9c9' : '#ffe1a0';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(state.banner.text, FIELD.width / 2, y + 24);
  ctx.textAlign = 'left';
}

function drawCursorTag(ctx, state) {
  const label = hoverLabel(state);
  if (label === '' || state.mouse.x === 0) return;
  ctx.font = `bold 16px ${FONT}`;
  const width = ctx.measureText(label).width + 24;
  let x = Math.min(state.mouse.x + 16, FIELD.width - width - 8);
  let y = Math.min(state.mouse.y + 20, 540);
  ctx.fillStyle = 'rgba(13, 20, 28, 0.95)';
  ctx.fillRect(x, y, width, 30);
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 1;
  ctx.strokeRect(x, y, width, 30);
  ctx.fillStyle = '#ffe1a0';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 12, y + 16);
}

function drawEndPanel(ctx, state) {
  const won = state.phase === 'won';
  ctx.fillStyle = 'rgba(10, 16, 24, 0.55)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  ctx.fillStyle = 'rgba(20, 26, 34, 0.97)';
  const w = 680;
  const h = 190;
  const x = (FIELD.width - w) / 2;
  const y = 240;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = PALETTE.text;
  ctx.font = `bold 34px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(won ? 'EVERY LETTER HOME' : 'THE TIDE CLOSED THE DOORS', FIELD.width / 2, y + 58);
  ctx.font = `22px ${FONT}`;
  ctx.fillStyle = PALETTE.muted;
  ctx.fillText(
    won
      ? `6 letters · 3 doors · 1 tide — final score ${state.score}`
      : `${deliveredCount(state)} of 6 letters delivered — score ${state.score}`,
    FIELD.width / 2, y + 104,
  );
  ctx.fillStyle = PALETTE.gold;
  ctx.font = `bold 20px ${FONT}`;
  ctx.fillText('CLICK TO PLAY AGAIN', FIELD.width / 2, y + 152);
  ctx.textAlign = 'left';
}

/** Paint one frame: the scene, then every layer of interface over it. */
export function drawFrame(ctx, state, walkPhase) {
  paintScene(ctx, state, walkPhase);
  drawHud(ctx, state);
  drawLetterLedger(ctx, state);
  drawDialogue(ctx, state);
  drawInventoryStrip(ctx, state);
  drawBanner(ctx, state);
  drawCursorTag(ctx, state);
  if (state.phase === 'won' || state.phase === 'lost') drawEndPanel(ctx, state);
}
