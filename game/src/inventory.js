// The inventory strip (two objects, always visible) and the letters ledger
// (the six-letter campaign, with what the heron remembers about each one).
import { DOORS, FONT, INVENTORY, LEDGER, PALETTE } from './config.js';
import { currentLetter, deliveredCount } from './state.js';
import { drawSeal } from './scene.js';

export const INVENTORY_LETTER_RECT = { x: 248, y: 650, width: 312, height: 56 };

function drawBrassKey(ctx, x, y) {
  ctx.strokeStyle = PALETTE.gold;
  ctx.fillStyle = PALETTE.gold;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 9, y); ctx.lineTo(x + 34, y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 26, y); ctx.lineTo(x + 26, y + 8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 33, y); ctx.lineTo(x + 33, y + 8); ctx.stroke();
}

function drawEnvelope(ctx, x, y, w, h, seal) {
  ctx.fillStyle = '#f4ead8';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#c9b896'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w / 2, y + h * 0.55); ctx.lineTo(x + w, y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + w / 2, y + h * 0.55); ctx.lineTo(x + w, y + h); ctx.stroke();
  drawSeal(ctx, seal, x + w / 2, y + h * 0.55, 11);
}

/** The bottom strip: BRASS KEY + the letter Nara carries now. */
export function drawInventoryStrip(ctx, state) {
  const strip = INVENTORY;
  ctx.fillStyle = '#141a22';
  ctx.fillRect(strip.x, strip.y, strip.width, strip.height);
  ctx.fillStyle = PALETTE.gold;
  ctx.fillRect(strip.x, strip.y, strip.width, 2);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `bold 13px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('INVENTORY', 24, strip.y + 20);
  // Slot 1: the brass key.
  ctx.strokeStyle = state.hover === 'key' ? PALETTE.gold : PALETTE.panelEdge;
  ctx.lineWidth = 2;
  ctx.strokeRect(24, strip.y + 26, 200, 34);
  drawBrassKey(ctx, 44, strip.y + 43);
  ctx.fillStyle = PALETTE.text;
  ctx.font = `bold 17px ${FONT}`;
  ctx.fillText('BRASS KEY', 88, strip.y + 49);
  // Slot 2: the letter in hand.
  const letter = currentLetter(state);
  const rect = INVENTORY_LETTER_RECT;
  ctx.strokeStyle = state.hover === 'letter' ? PALETTE.gold : PALETTE.panelEdge;
  ctx.strokeRect(rect.x, rect.y, rect.width, rect.height);
  if (letter !== null) {
    drawEnvelope(ctx, rect.x + 10, rect.y + 8, 52, 40, letter.seal);
    // R2: ring the carried letter's seal in the same gold as its door, so
    // the matching pair is one glance apart.
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(rect.x + 36, rect.y + 30, 16, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = PALETTE.text;
    ctx.font = `bold 17px ${FONT}`;
    ctx.fillText(`LETTER #${letter.id} — ${letter.seal.toUpperCase()} SEAL`, rect.x + 74, rect.y + 25);
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `15px ${FONT}`;
    ctx.fillText(`“${letter.riddle}”`, rect.x + 74, rect.y + 46);
  } else {
    ctx.fillStyle = PALETTE.text;
    ctx.font = `bold 17px ${FONT}`;
    ctx.fillText('NO LETTERS LEFT — EVERY SEAL HOME', rect.x + 74, rect.y + 34);
  }
  // Controls, right side.
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `15px ${FONT}`;
  ctx.textAlign = 'right';
  ctx.fillText('CLICK A DOOR TO DELIVER  ·  H — ASK THE HERON  ·  1 / 2 / 3 — DOORS  ·  L — NEXT LETTER', 1256, strip.y + 42);
  ctx.textAlign = 'left';
}

/** The left ledger: all six letters, their seals and their state. */
export function drawLetterLedger(ctx, state) {
  const panel = LEDGER;
  const rows = 6;
  const height = 30 + rows * panel.rowHeight + 8;
  ctx.fillStyle = 'rgba(20, 26, 34, 0.88)';
  ctx.fillRect(panel.x, panel.y, panel.width, height);
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 1;
  ctx.strokeRect(panel.x, panel.y, panel.width, height);
  ctx.fillStyle = PALETTE.text;
  ctx.font = `bold 18px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(`LETTERS  ${deliveredCount(state)}/6`, panel.x + 12, panel.y + 22);
  // Two lines a row, so the status can never run into the riddle text.
  function ellipsis(text, maxWidth) {
    let out = text;
    while (out.length > 1 && ctx.measureText(out).width > maxWidth) out = out.slice(0, -2);
    return out.length < text.length ? `${out}…` : out;
  }
  state.letters.forEach((letter, index) => {
    const y = panel.y + 30 + index * panel.rowHeight;
    const isCurrent = index === state.currentLetter && !letter.delivered;
    if (isCurrent) {
      ctx.fillStyle = 'rgba(242, 176, 76, 0.16)';
      ctx.fillRect(panel.x + 4, y, panel.width - 8, panel.rowHeight - 4);
    }
    drawSeal(ctx, letter.seal, panel.x + 22, y + 12, 10);
    ctx.fillStyle = letter.delivered ? '#7fb069' : PALETTE.text;
    ctx.font = `${isCurrent ? 'bold ' : ''}14px ${FONT}`;
    ctx.fillText(`LETTER #${letter.id}`, panel.x + 40, y + 16);
    ctx.fillStyle = letter.delivered ? '#7fb069' : isCurrent ? PALETTE.gold : PALETTE.muted;
    ctx.font = `bold 13px ${FONT}`;
    ctx.textAlign = 'right';
    ctx.fillText(letter.delivered ? '✓ HOME' : isCurrent ? '▶ CARRYING' : '· WAITING', panel.x + panel.width - 10, y + 16);
    ctx.textAlign = 'left';
    ctx.fillStyle = letter.delivered ? '#7fb069' : PALETTE.muted;
    ctx.font = `14px ${FONT}`;
    ctx.fillText(ellipsis(letter.riddle, panel.width - 52), panel.x + 40, y + 33);
  });
  // The heron's memory, under the ledger, when it has anything to remember.
  if (state.heronMemory.wrongDoors.length > 0 || state.heronMemory.delivered.length >= 2) {
    const wrongNames = state.heronMemory.wrongDoors.map((id) => DOORS.find((d) => d.id === id).name);
    ctx.fillStyle = 'rgba(20, 26, 34, 0.88)';
    ctx.fillRect(panel.x, panel.y + height + 8, panel.width, 52);
    ctx.strokeStyle = PALETTE.panelEdge;
    ctx.strokeRect(panel.x, panel.y + height + 8, panel.width, 52);
    ctx.fillStyle = PALETTE.gold;
    ctx.font = `bold 13px ${FONT}`;
    ctx.fillText('HERON REMEMBERS', panel.x + 12, panel.y + height + 28);
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `13px ${FONT}`;
    ctx.fillText(
      wrongNames.length > 0 ? `Wrong doors: ${wrongNames.join(', ')}` : `${state.heronMemory.delivered.length} letters home`,
      panel.x + 12, panel.y + height + 48,
    );
  }
}
