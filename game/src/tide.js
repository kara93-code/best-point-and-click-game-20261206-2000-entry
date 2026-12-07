// The rising tide: its clock text, its score multiplier and its gauge bar.
import { PALETTE } from './config.js';

export function formatTide(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(total / 60);
  const rest = total % 60;
  return `${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`;
}

export function tideBarColor(seconds) {
  if (seconds > 300) return '#7fb3d5';
  if (seconds > 120) return '#f2b04c';
  return '#e5534b';
}

/** A horizontal tide gauge with the countdown beside it. */
export function drawTideBar(ctx, x, y, width, seconds, maxSeconds) {
  const ratio = Math.max(0, Math.min(1, seconds / maxSeconds));
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.fillRect(x, y, width, 18);
  ctx.fillStyle = tideBarColor(seconds);
  ctx.fillRect(x + 2, y + 2, Math.max(4, (width - 4) * ratio), 14);
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 1;
  ctx.strokeRect(x, y, width, 18);
  ctx.fillStyle = PALETTE.text;
  ctx.font = `bold 20px ${'system-ui, sans-serif'}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  // R3: no "LEFT" — the countdown and the bar already say time is left,
  // and the word cost the pixels the STREAK readout needs.
  ctx.fillText(`TIDE ${formatTide(seconds)}`, x + width + 12, y + 10);
}
