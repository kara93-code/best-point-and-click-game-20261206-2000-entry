// Pointer and keyboard input. A click walks Nara to the hotspot first and
// uses the answer when she arrives, so walking and using happen at once;
// the hover label always says what the hotspot will answer.
import { DOORS, HERON_POST, LEDGER } from './config.js';
import { currentLetter, deliverToDoor, resetGame, selectLetter, talkToHeron } from './state.js';
import { DOOR_KNOCK } from './dialogue.js';
import { INVENTORY_LETTER_RECT } from './inventory.js';

export function doorHit(x, y) {
  for (const door of DOORS) {
    const plateX = door.doorX + door.doorWidth / 2;
    const plateY = 312;
    const inPlate = (x - plateX) ** 2 + (y - plateY) ** 2 <= 36 * 36;
    const inDoor = x >= door.doorX - 6 && x <= door.doorX + door.doorWidth + 6
      && y >= door.doorTop && y <= 470;
    if (inPlate || inDoor) return door;
  }
  return null;
}

export function heronHit(x, y) {
  const hx = HERON_POST.x + 8;
  const hy = HERON_POST.top - 30;
  return (x - hx) ** 2 + (y - hy) ** 2 <= 62 * 62;
}

export function ledgerHit(x, y) {
  if (x < LEDGER.x || x > LEDGER.x + LEDGER.width) return -1;
  const row = Math.floor((y - (LEDGER.y + 30)) / LEDGER.rowHeight);
  return row >= 0 && row < 6 ? row : -1;
}

function letterSlotHit(x, y) {
  const r = INVENTORY_LETTER_RECT;
  return x >= r.x && x <= r.x + r.width && y >= r.y && y <= r.y + r.height;
}

/** What the cursor tag says over the hovered hotspot. */
export function hoverLabel(state) {
  if (state.hover === 'heron') return 'ASK THE HERON — IT REMEMBERS';
  if (state.hover === 'letter') return 'NEXT LETTER';
  if (state.hover === 'key') return 'BRASS KEY — OPENS NO DOOR YET';
  const door = DOORS.find((d) => d.id === state.hover);
  if (door === undefined) return '';
  const letter = currentLetter(state);
  if (letter === null) return `${door.name} — ALL LETTERS HOME`;
  return letter.seal === door.seal
    ? `${door.name} — MATCHES, USE LETTER #${letter.id}`
    : `${door.name} — SEAL DIFFERS, ASK THE HERON`;
}

function walkToDoor(state, door) {
  state.nara.targetX = door.doorX + door.doorWidth / 2;
  state.pendingDoor = door.id;
  state.dialogue = { speaker: 'NARA', text: DOOR_KNOCK[door.id] };
}

export function createInput(canvas, state) {
  function toLogical(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * 1280,
      y: ((event.clientY - rect.top) / rect.height) * 720,
    };
  }

  canvas.addEventListener('pointermove', (event) => {
    const point = toLogical(event);
    state.mouse = point;
    const door = doorHit(point.x, point.y);
    if (door !== null) state.hover = door.id;
    else if (heronHit(point.x, point.y)) state.hover = 'heron';
    else if (letterSlotHit(point.x, point.y)) state.hover = 'letter';
    else state.hover = null;
    canvas.style.cursor = state.hover === null ? 'default' : 'pointer';
  });

  canvas.addEventListener('pointerdown', (event) => {
    if (state.phase === 'lost' || state.phase === 'won') {
      resetGame(state);
      return;
    }
    const point = toLogical(event);
    const door = doorHit(point.x, point.y);
    if (door !== null) {
      walkToDoor(state, door);
      return;
    }
    if (heronHit(point.x, point.y)) {
      state.nara.targetX = 1060;
      talkToHeron(state);
      return;
    }
    const row = ledgerHit(point.x, point.y);
    if (row >= 0) {
      selectLetter(state, row);
      return;
    }
    if (letterSlotHit(point.x, point.y)) {
      const next = state.letters.findIndex((entry, i) => !entry.delivered && i !== state.currentLetter);
      if (next >= 0) selectLetter(state, next);
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    if (event.code === 'Digit1' || event.code === 'Digit2' || event.code === 'Digit3') {
      const door = DOORS[Number(event.code.slice(-1)) - 1];
      if (door !== undefined) walkToDoor(state, door);
    } else if (event.code === 'KeyH') {
      state.nara.targetX = 1060;
      talkToHeron(state);
    } else if (event.code === 'KeyL') {
      const next = state.letters.findIndex((entry, i) => !entry.delivered && i !== state.currentLetter);
      if (next >= 0) selectLetter(state, next);
    } else if (event.code === 'Enter' || event.code === 'Space') {
      const door = DOORS.find((d) => d.id === state.hover);
      if (door !== undefined) {
        if (Math.abs(state.nara.x - (door.doorX + door.doorWidth / 2)) < 4) deliverToDoor(state, door.id);
        else walkToDoor(state, door);
      }
    }
  });
}
