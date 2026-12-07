// Painting only: the stilt village at dusk, drawn with canvas shapes and
// gradients. No image files, no network — every pixel comes from this file.
import { DOORS, FIELD, HERON_POST, PALETTE } from './config.js';
import { createRandom } from './random.js';
import { currentLetter } from './state.js';

const shimmer = createRandom(7);
const SHIMMER_LINES = [];
for (let i = 0; i < 46; i += 1) {
  SHIMMER_LINES.push({
    x: shimmer() * FIELD.width,
    y: 410 + shimmer() * 290,
    len: 30 + shimmer() * 90,
    alpha: 0.05 + shimmer() * 0.12,
  });
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** The wax seal of a letter or a door: anchor, tea leaf or lantern. */
export function drawSeal(ctx, seal, cx, cy, r) {
  ctx.save();
  ctx.translate(cx, cy);
  if (seal === 'anchor') {
    ctx.fillStyle = '#274b66';
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#9fc4de'; ctx.fillStyle = '#9fc4de'; ctx.lineWidth = Math.max(2, r * 0.14);
    ctx.beginPath(); ctx.arc(0, 0, r * 0.82, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -r * 0.62); ctx.lineTo(0, r * 0.55); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-r * 0.42, -r * 0.38); ctx.lineTo(r * 0.42, -r * 0.38); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, r * 0.28, r * 0.42, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  } else if (seal === 'tea') {
    ctx.fillStyle = '#2c4a2a';
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8fce8f';
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.72);
    ctx.quadraticCurveTo(r * 0.78, -r * 0.1, 0, r * 0.72);
    ctx.quadraticCurveTo(-r * 0.78, -r * 0.1, 0, -r * 0.72);
    ctx.fill();
    ctx.strokeStyle = '#2c4a2a'; ctx.lineWidth = Math.max(1.5, r * 0.08);
    ctx.beginPath(); ctx.moveTo(0, -r * 0.6); ctx.lineTo(0, r * 0.6); ctx.stroke();
  } else {
    ctx.fillStyle = '#5d3410';
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f2b04c';
    roundRect(ctx, -r * 0.42, -r * 0.5, r * 0.84, r * 0.95, r * 0.18); ctx.fill();
    ctx.fillStyle = '#7a4a12';
    ctx.fillRect(-r * 0.3, -r * 0.68, r * 0.6, r * 0.2);
    ctx.fillRect(-r * 0.3, r * 0.45, r * 0.6, r * 0.16);
    ctx.strokeStyle = '#ffe1a0'; ctx.lineWidth = Math.max(1.5, r * 0.07);
    ctx.beginPath(); ctx.moveTo(-r * 0.42, 0); ctx.lineTo(r * 0.42, 0); ctx.stroke();
  }
  ctx.restore();
}

function paintSky(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, 400);
  sky.addColorStop(0, PALETTE.skyTop);
  sky.addColorStop(0.55, PALETTE.skyMid);
  sky.addColorStop(1, PALETTE.skyLow);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, FIELD.width, 400);
  // Low sun with a halo, the focal point the three doors point at.
  const glow = ctx.createRadialGradient(980, 130, 8, 980, 130, 150);
  glow.addColorStop(0, 'rgba(255, 217, 138, 0.95)');
  glow.addColorStop(0.35, 'rgba(255, 190, 110, 0.45)');
  glow.addColorStop(1, 'rgba(255, 190, 110, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(800, 0, 360, 300);
  ctx.fillStyle = PALETTE.sun;
  ctx.beginPath(); ctx.arc(980, 130, 42, 0, Math.PI * 2); ctx.fill();
  // Soft clouds.
  ctx.fillStyle = 'rgba(244, 234, 216, 0.28)';
  for (const [x, y, w] of [[180, 90, 150], [420, 150, 110], [760, 70, 130], [1120, 210, 120]]) {
    ctx.beginPath(); ctx.ellipse(x, y, w, 16, 0, 0, Math.PI * 2); ctx.fill();
  }
  // Distant stilt silhouettes on the horizon.
  ctx.fillStyle = 'rgba(43, 58, 103, 0.55)';
  for (const [x, w, h] of [[60, 90, 42], [1080, 110, 36], [1210, 60, 30]]) {
    ctx.fillRect(x, 400 - h, w, h);
    ctx.fillRect(x + w * 0.3, 400 - h - 14, w * 0.4, 14);
  }
  // Two birds.
  ctx.strokeStyle = 'rgba(29, 39, 51, 0.8)'; ctx.lineWidth = 2;
  for (const [x, y] of [[330, 120], [360, 108]]) {
    ctx.beginPath(); ctx.moveTo(x - 9, y); ctx.quadraticCurveTo(x, y - 7, x + 9, y); ctx.stroke();
  }
}

function paintSea(ctx) {
  const sea = ctx.createLinearGradient(0, 400, 0, FIELD.height);
  sea.addColorStop(0, PALETTE.seaLight);
  sea.addColorStop(1, '#0e2434');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 400, FIELD.width, FIELD.height - 400);
  // Sun road on the water.
  ctx.fillStyle = 'rgba(255, 217, 138, 0.16)';
  for (let i = 0; i < 12; i += 1) {
    const y = 412 + i * 24;
    const w = 60 + i * 14;
    ctx.fillRect(980 - w / 2, y, w, 5);
  }
  ctx.fillStyle = 'rgba(244, 234, 216, 1)';
  for (const line of SHIMMER_LINES) {
    ctx.globalAlpha = line.alpha;
    ctx.fillRect(line.x, line.y, line.len, 2);
  }
  ctx.globalAlpha = 1;
}

function paintDock(ctx) {
  // Support posts first, behind the walkway.
  ctx.fillStyle = PALETTE.dockWoodDark;
  for (let x = 40; x < FIELD.width; x += 130) {
    ctx.fillRect(x, 522, 18, 110);
    ctx.fillStyle = 'rgba(244, 234, 216, 0.08)';
    ctx.fillRect(x, 522, 18, 110);
    ctx.fillStyle = PALETTE.dockWoodDark;
  }
  // Walkway planks.
  ctx.fillStyle = PALETTE.dockWood;
  ctx.fillRect(0, FIELD.dockTop, FIELD.width, FIELD.dockBottom - FIELD.dockTop);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.18)';
  for (let x = 0; x < FIELD.width; x += 46) ctx.fillRect(x, FIELD.dockTop, 2, FIELD.dockBottom - FIELD.dockTop);
  ctx.fillStyle = 'rgba(255, 235, 200, 0.14)';
  ctx.fillRect(0, FIELD.dockTop, FIELD.width, 4);
  // Rope rail along the back edge.
  ctx.strokeStyle = '#c9a86a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 462); ctx.lineTo(FIELD.width, 462); ctx.stroke();
  ctx.fillStyle = PALETTE.dockEdge;
  for (let x = 30; x < FIELD.width; x += 150) ctx.fillRect(x, 448, 6, 24);
}

/** One painted house: wall, roof, sign, lit windows and its seal plate. */
function paintDoorHouse(ctx, door, state) {
  const open = state.doorsOpen[door.id];
  const hovered = state.hover === door.id;
  const cx = door.x + door.width / 2;
  // Wall.
  ctx.fillStyle = door.color;
  ctx.fillRect(door.x, door.wallTop, door.width, FIELD.dockTop - door.wallTop);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
  for (let y = door.wallTop + 26; y < FIELD.dockTop; y += 30) ctx.fillRect(door.x, y, door.width, 2);
  // Roof.
  ctx.fillStyle = door.roof;
  ctx.beginPath();
  ctx.moveTo(door.x - 14, door.wallTop + 6);
  ctx.lineTo(cx, door.wallTop - 52);
  ctx.lineTo(door.x + door.width + 14, door.wallTop + 6);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255, 235, 200, 0.2)';
  ctx.beginPath();
  ctx.moveTo(door.x - 14, door.wallTop + 6);
  ctx.lineTo(cx, door.wallTop - 52);
  ctx.lineTo(cx, door.wallTop - 38);
  ctx.lineTo(door.x - 6, door.wallTop + 6);
  ctx.closePath(); ctx.fill();
  // Sign board with the house name.
  ctx.fillStyle = '#1d2733';
  roundRect(ctx, cx - 92, door.wallTop + 18, 184, 34, 6); ctx.fill();
  ctx.strokeStyle = door.trim; ctx.lineWidth = 2;
  roundRect(ctx, cx - 92, door.wallTop + 18, 184, 34, 6); ctx.stroke();
  ctx.fillStyle = PALETTE.text;
  ctx.font = `bold 21px ${'system-ui, sans-serif'}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(door.name, cx, door.wallTop + 36);
  // Lit windows.
  ctx.fillStyle = open ? '#ffe1a0' : '#ffd98a';
  ctx.globalAlpha = open ? 1 : 0.85;
  ctx.fillRect(door.x + 22, 268, 40, 44);
  ctx.fillRect(door.x + door.width - 62, 268, 40, 44);
  ctx.globalAlpha = 1;
  ctx.strokeStyle = door.roof; ctx.lineWidth = 3;
  ctx.strokeRect(door.x + 22, 268, 40, 44);
  ctx.strokeRect(door.x + door.width - 62, 268, 40, 44);
  // The door itself; an open door spills light onto the dock.
  if (open) {
    const spill = ctx.createLinearGradient(door.doorX, 340, door.doorX, 500);
    spill.addColorStop(0, 'rgba(255, 225, 160, 0.85)');
    spill.addColorStop(1, 'rgba(255, 225, 160, 0)');
    ctx.fillStyle = spill;
    ctx.beginPath();
    ctx.moveTo(door.doorX - 6, 340);
    ctx.lineTo(door.doorX + door.doorWidth + 6, 340);
    ctx.lineTo(door.doorX + door.doorWidth + 42, 512);
    ctx.lineTo(door.doorX - 42, 512);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffe9bd';
    ctx.fillRect(door.doorX, door.doorTop, door.doorWidth, FIELD.dockTop - door.doorTop);
  } else {
    ctx.fillStyle = '#241708';
    ctx.fillRect(door.doorX, door.doorTop, door.doorWidth, FIELD.dockTop - door.doorTop);
    ctx.fillStyle = 'rgba(255, 235, 200, 0.1)';
    for (let y = door.doorTop + 18; y < FIELD.dockTop; y += 26) ctx.fillRect(door.doorX, y, door.doorWidth, 2);
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath(); ctx.arc(door.doorX + door.doorWidth - 12, 410, 5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = door.trim; ctx.lineWidth = 3;
  ctx.strokeRect(door.doorX, door.doorTop, door.doorWidth, FIELD.dockTop - door.doorTop);
  // Seal plate above the door — the hotspot. It glows when it answers.
  const plateX = door.doorX + door.doorWidth / 2;
  const plateY = 312;
  if (hovered) {
    const halo = ctx.createRadialGradient(plateX, plateY, 4, plateX, plateY, 52);
    halo.addColorStop(0, 'rgba(242, 176, 76, 0.5)');
    halo.addColorStop(1, 'rgba(242, 176, 76, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(plateX - 52, plateY - 52, 104, 104);
  }
  ctx.fillStyle = '#f4ead8';
  ctx.beginPath(); ctx.arc(plateX, plateY, 27, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = hovered ? PALETTE.gold : '#8a7a5c'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(plateX, plateY, 27, 0, Math.PI * 2); ctx.stroke();
  drawSeal(ctx, door.seal, plateX, plateY, 20);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `12px ${'system-ui, sans-serif'}`;
  ctx.fillText(door.sealName, plateX, plateY - 42);
  // R2: the carried letter's matching door is ringed in gold, so the pair
  // reads at a glance in every frame — same gold as the letter's own seal.
  const carried = currentLetter(state);
  if (carried !== null && carried.seal === door.seal) {
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(plateX, plateY, 33, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(242, 176, 76, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(plateX, plateY, 38, 0, Math.PI * 2); ctx.stroke();
  }
}

function paintHeron(ctx, state) {
  const post = HERON_POST;
  ctx.fillStyle = PALETTE.dockWoodDark;
  ctx.fillRect(post.x, post.top, 16, post.base - post.top);
  ctx.fillStyle = '#c9a86a';
  ctx.fillRect(post.x - 4, post.top - 6, 24, 8);
  // The heron: grey-white body, long S neck, yellow beak, one leg.
  const hx = post.x + 8;
  const hy = post.top - 18;
  ctx.strokeStyle = '#3a3a3a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(hx, hy + 16); ctx.lineTo(hx, post.top - 4); ctx.stroke();
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath(); ctx.ellipse(hx, hy, 26, 17, -0.25, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#cfc9bb';
  ctx.beginPath(); ctx.ellipse(hx + 16, hy - 6, 20, 9, -0.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#e8e4da'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(hx - 18, hy - 6); ctx.quadraticCurveTo(hx - 34, hy - 26, hx - 26, hy - 44); ctx.stroke();
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath(); ctx.arc(hx - 25, hy - 48, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8a13a';
  ctx.beginPath(); ctx.moveTo(hx - 32, hy - 50); ctx.lineTo(hx - 52, hy - 45); ctx.lineTo(hx - 32, hy - 44); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1d2733';
  ctx.beginPath(); ctx.arc(hx - 27, hy - 51, 2, 0, Math.PI * 2); ctx.fill();
  if (state.hover === 'heron') {
    ctx.fillStyle = PALETTE.gold;
    ctx.font = `bold 15px ${'system-ui, sans-serif'}`;
    ctx.textAlign = 'center';
    ctx.fillText('▼ TALK', hx, hy - 66);
  }
}

/** Nara, the letter courier: wide hat and satchel, readable at a glance. */
export function paintNara(ctx, x, feetY, walking, walkPhase) {
  const bob = walking ? Math.sin(walkPhase) * 2 : 0;
  const top = feetY - 118 + bob;
  ctx.save();
  ctx.translate(x, 0);
  // Shadow on the dock.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath(); ctx.ellipse(0, feetY + 4, 34, 7, 0, 0, Math.PI * 2); ctx.fill();
  // Legs.
  ctx.strokeStyle = '#2c2118'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  const stride = walking ? Math.sin(walkPhase) * 10 : 0;
  ctx.beginPath(); ctx.moveTo(-4, feetY - 52); ctx.lineTo(-4 + stride, feetY - 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(6, feetY - 52); ctx.lineTo(6 - stride, feetY - 2); ctx.stroke();
  // Coat.
  ctx.fillStyle = '#a83c2a';
  ctx.beginPath();
  ctx.moveTo(-22, feetY - 54);
  ctx.quadraticCurveTo(-26, top + 44, -18, top + 34);
  ctx.lineTo(18, top + 34);
  ctx.quadraticCurveTo(26, top + 44, 22, feetY - 54);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#7e2b1d';
  ctx.fillRect(-22, feetY - 58, 44, 6);
  // Satchel across the body, with a letter peeking out.
  ctx.strokeStyle = '#5d3d22'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-18, top + 38); ctx.lineTo(16, top + 62); ctx.stroke();
  ctx.fillStyle = '#8a5a2e';
  ctx.fillRect(2, top + 58, 30, 24);
  ctx.fillStyle = '#f4ead8';
  ctx.fillRect(7, top + 50, 20, 12);
  // Head and wide-brim hat.
  ctx.fillStyle = '#e8b98d';
  ctx.beginPath(); ctx.arc(0, top + 22, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8c96a';
  ctx.beginPath(); ctx.ellipse(0, top + 12, 30, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9a44a';
  ctx.beginPath(); ctx.ellipse(0, top + 6, 15, 9, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#2c2118';
  ctx.fillRect(-15, top + 8, 30, 4);
  ctx.restore();
}

export function paintScene(ctx, state, walkPhase) {
  paintSky(ctx);
  paintSea(ctx);
  paintDock(ctx);
  for (const door of DOORS) paintDoorHouse(ctx, door, state);
  paintHeron(ctx, state);
  paintNara(ctx, state.nara.x, 512, state.nara.walking, walkPhase);
}
