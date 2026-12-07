// The screenshot scenes behind ?shot=cover|door|heron|payoff. Each one plays
// the real rules forward from a fresh state, so the frame is what a short
// game really looks like and the same seed always gives the same frame.
import { deliverToDoor, resetGame, talkToHeron } from './state.js';
import { DOOR_KNOCK } from './dialogue.js';

/**
 * Set `state` to the named scene and return the screen to draw over it.
 * cover: the first frame — Nara on the dock, three glowing seal plates.
 * door: a matching seal under the cursor at the Tea House, 1/6 home.
 * heron: the heron hands over the clue it remembers, 1/6 home.
 * payoff: the Tea House door open, the decomposed score on the banner, 2/6.
 */
export function stageShot(name, state) {
  resetGame(state);
  if (name === 'door') {
    deliverToDoor(state, 'boathouse');
    state.nara.x = 650;
    state.nara.targetX = 650;
    state.hover = 'teahouse';
    state.mouse = { x: 650, y: 312 };
    state.dialogue = { speaker: 'TEA HOUSE', text: DOOR_KNOCK.teahouse };
    state.tideSeconds = 401;
    state.banner = null;
    state.memoryLine = '';
    return;
  }
  if (name === 'heron') {
    deliverToDoor(state, 'boathouse');
    deliverToDoor(state, 'boathouse'); // wrong door for letter #2 — the heron remembers
    talkToHeron(state);
    state.nara.x = 1060;
    state.nara.targetX = 1060;
    state.hover = 'heron';
    state.mouse = { x: 1140, y: 280 };
    state.tideSeconds = 288;
    // R3: the WRONG DOOR banner from the wrong delivery stays up — this
    // shot teaches that a wrong door has a visible cost, and the heron is
    // the way back.
    return;
  }
  if (name === 'payoff') {
    deliverToDoor(state, 'boathouse');
    deliverToDoor(state, 'teahouse');
    state.nara.x = 650;
    state.nara.targetX = 650;
    state.hover = null;
    state.mouse = { x: 0, y: 0 };
    state.tideSeconds = 418;
    state.memoryLine = '';
    return;
  }
  // cover (and any other name): the opening frame. No cursor tag here: the
  // tag would sit on Nara's hat, and the three seal plates already read as
  // hotspots on their own.
  state.nara.x = 640;
  state.nara.targetX = 640;
  state.hover = null;
  state.mouse = { x: 0, y: 0 };
}
