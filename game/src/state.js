// The game's rules and state, with no drawing and no browser in it: the six
// letters, the three doors, the rising tide, the heron's memory and the
// decomposed score. step() advances one fixed step and the caller reacts to
// what it returns, so the world never knows about screens or pixels.
import {
  DOORS, LETTERS, NARA_START_X, NARA_WALK_SPEED, SCORE,
  TIDE_DELIVERY_BONUS, TIDE_MAX_SECONDS, TIDE_START_SECONDS, TIDE_WRONG_PENALTY,
} from './config.js';
import { HERON_GREETING } from './dialogue.js';

export function createGameState() {
  return {
    phase: 'play', // play | won | lost
    letters: LETTERS.map((letter) => ({ ...letter, delivered: false })),
    currentLetter: 0, // index into letters
    score: 0,
    streak: 0,
    tideSeconds: TIDE_START_SECONDS,
    doorsOpen: { boathouse: false, teahouse: false, lanternloft: false },
    heronMemory: { delivered: [], wrongDoors: [], hintsAsked: 0 },
    nara: { x: NARA_START_X, targetX: NARA_START_X, walking: false },
    pendingDoor: null,
    dialogue: { speaker: 'HERON', text: HERON_GREETING },
    memoryLine: '',
    banner: null, // { text, secondsLeft }
    hover: null, // door id | 'heron' | 'letter' | null
    mouse: { x: 0, y: 0 },
  };
}

export function currentLetter(state) {
  return state.letters[state.currentLetter] ?? null;
}

export function deliveredCount(state) {
  return state.letters.filter((letter) => letter.delivered).length;
}

/** The tide multiplier of the decomposed score: a fast delivery pays double. */
export function tideMultiplier(tideSeconds) {
  if (tideSeconds > 300) return 2;
  if (tideSeconds > 120) return 1.5;
  return 1;
}

export function streakMultiplier(streak) {
  return 1 + 0.5 * Math.max(0, streak - 1);
}

function sealMatches(letter, door) {
  return letter !== null && letter.seal === door.seal;
}

/**
 * Nara reaches a door with the current letter. A matching seal opens the
 * door and pays the decomposed score; a wrong door costs tide, breaks the
 * streak and goes straight into the heron's memory.
 */
export function deliverToDoor(state, doorId) {
  const door = DOORS.find((d) => d.id === doorId);
  const letter = currentLetter(state);
  if (state.phase !== 'play' || door === undefined || letter === null) return null;
  if (!sealMatches(letter, door)) {
    state.streak = 0;
    state.tideSeconds = Math.max(0, state.tideSeconds - TIDE_WRONG_PENALTY);
    state.heronMemory.wrongDoors.push(doorId);
    // R3: a wrong door gets a banner as big as a delivery's, in a
    // contrasting red, so the cost (−15s tide, streak reset) is seen, not
    // just logged in the heron's memory.
    state.banner = {
      text: 'WRONG DOOR — TIDE −15s · STREAK RESET TO ×1.0',
      secondsLeft: 4,
      tone: 'wrong',
    };
    state.dialogue = {
      speaker: 'HERON',
      text: `You tried the ${door.name} already. Its seal is not yours — the heron remembers.`,
    };
    state.memoryLine = `HERON REMEMBERS: ${state.heronMemory.wrongDoors.length} wrong door${state.heronMemory.wrongDoors.length > 1 ? 's' : ''} — last: ${door.name}.`;
    return { ok: false, door };
  }
  const tideMult = tideMultiplier(state.tideSeconds);
  state.streak += 1;
  const streakMult = streakMultiplier(state.streak);
  const points = Math.round(SCORE.sealBase * tideMult * streakMult);
  state.score += points;
  letter.delivered = true;
  state.heronMemory.delivered.push(letter.id);
  state.doorsOpen[doorId] = true;
  state.tideSeconds = Math.min(TIDE_MAX_SECONDS, state.tideSeconds + TIDE_DELIVERY_BONUS);
  state.banner = {
    text: `DELIVERED +${points} = SEAL ${SCORE.sealBase} x TIDE ${tideMult} x STREAK ${streakMult}`,
    secondsLeft: 4,
  };
  state.dialogue = { speaker: door.name, text: `“For ${letter.addressee}. At last.”` };
  state.memoryLine = '';
  const next = state.letters.findIndex((entry) => !entry.delivered);
  if (next === -1) {
    state.phase = 'won';
    state.currentLetter = state.letters.length;
    state.banner = {
      text: `ALL 6 LETTERS DELIVERED — SCORE ${state.score} — THE TIDE NEVER CAUGHT NARA`,
      secondsLeft: 8,
    };
    state.dialogue = { speaker: 'HERON', text: 'Six seals, three doors, one tide — and every letter home.' };
  } else {
    state.currentLetter = next;
  }
  return { ok: true, door, points, tideMult, streakMult };
}

/** Ask the heron: a hint for the current letter, plus what it remembers. */
export function talkToHeron(state) {
  const letter = currentLetter(state);
  state.heronMemory.hintsAsked += 1;
  if (letter === null) {
    state.dialogue = { speaker: 'HERON', text: 'Six seals, three doors, one tide — and every letter home.' };
    return state.dialogue;
  }
  const door = DOORS.find((d) => d.id === letter.door);
  state.dialogue = { speaker: 'HERON', text: `“${letter.hint}” — the heron taps the ${door.name} with its beak.` };
  if (state.heronMemory.wrongDoors.length > 0) {
    const last = DOORS.find((d) => d.id === state.heronMemory.wrongDoors[state.heronMemory.wrongDoors.length - 1]);
    state.memoryLine = `HERON REMEMBERS: you tried the ${last.name} once. Its seal was not yours.`;
  }
  return state.dialogue;
}

export function selectLetter(state, index) {
  if (index < 0 || index >= state.letters.length) return;
  if (state.letters[index].delivered) return;
  state.currentLetter = index;
  const letter = state.letters[index];
  state.dialogue = { speaker: 'NARA', text: `Letter #${letter.id} — “${letter.riddle}.” Seal: ${letter.seal.toUpperCase()}.` };
}

/** One fixed step: the tide rises, Nara walks, the banner fades. */
export function stepGame(state, dt) {
  if (state.phase !== 'play') return;
  state.tideSeconds = Math.max(0, state.tideSeconds - dt);
  if (state.banner !== null) {
    state.banner.secondsLeft -= dt;
    if (state.banner.secondsLeft <= 0) state.banner = null;
  }
  const nara = state.nara;
  const distance = nara.targetX - nara.x;
  if (Math.abs(distance) > 2) {
    const step = Math.sign(distance) * NARA_WALK_SPEED * dt;
    nara.x += Math.abs(step) >= Math.abs(distance) ? distance : step;
    nara.walking = true;
  } else {
    nara.x = nara.targetX;
    nara.walking = false;
    if (state.pendingDoor !== null) {
      const doorId = state.pendingDoor;
      state.pendingDoor = null;
      deliverToDoor(state, doorId);
    }
  }
  if (state.tideSeconds <= 0) {
    state.phase = 'lost';
    state.dialogue = { speaker: 'HERON', text: `The tide closed the doors — ${deliveredCount(state)} of 6 letters home.` };
    state.banner = {
      text: `THE TIDE CLOSED THE DOORS — ${deliveredCount(state)}/6 DELIVERED — CLICK TO TRY AGAIN`,
      secondsLeft: 8,
    };
  }
}

export function resetGame(state) {
  const fresh = createGameState();
  for (const key of Object.keys(fresh)) state[key] = fresh[key];
}
