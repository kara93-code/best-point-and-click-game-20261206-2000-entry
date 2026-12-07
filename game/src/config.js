// Every tuning number, colour and piece of story data in one place.
// The playfield is a fixed 1280x720 logical area; the renderer scales it to
// the window, so no rule below depends on the screen size.
export const FIELD = { width: 1280, height: 720, dockTop: 470, dockBottom: 522 };

export const STEP = 1 / 60;
export const TIDE_START_SECONDS = 432; // 7:12 on the gauge at the first frame
export const TIDE_MAX_SECONDS = 480;
export const TIDE_DELIVERY_BONUS = 30; // seconds the tide gives back per good delivery
export const TIDE_WRONG_PENALTY = 15; // seconds a wrong door costs
export const NARA_WALK_SPEED = 260;

export const SCORE = { sealBase: 40 };

export const PALETTE = {
  skyTop: '#2b3a67',
  skyMid: '#c96f4a',
  skyLow: '#e8a35c',
  sun: '#ffd98a',
  sea: '#17384a',
  seaLight: '#2a5a6e',
  dockWood: '#7a5230',
  dockWoodDark: '#5d3d22',
  dockEdge: '#4a2f18',
  panel: '#1d2733',
  panelEdge: '#3a4a5c',
  text: '#f4ead8',
  muted: '#b9ac93',
  gold: '#f2b04c',
  banner: '#12291f',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

// The three doors of the stilt village. Each one is a painted house on the
// dock with a seal plate above its door; the plate is the hotspot.
export const DOORS = [
  {
    id: 'boathouse', name: 'BOATHOUSE', seal: 'anchor', sealName: 'ANCHOR',
    color: '#2e5f8a', roof: '#22486b', trim: '#9fc4de',
    x: 300, width: 220, wallTop: 200, doorX: 375, doorWidth: 70, doorTop: 340,
  },
  {
    id: 'teahouse', name: 'TEA HOUSE', seal: 'tea', sealName: 'TEA LEAF',
    color: '#4a7a52', roof: '#33573a', trim: '#b7d8ae',
    x: 540, width: 220, wallTop: 200, doorX: 615, doorWidth: 70, doorTop: 340,
  },
  {
    id: 'lanternloft', name: 'LANTERN LOFT', seal: 'lantern', sealName: 'LANTERN',
    color: '#8a4a2e', roof: '#63341f', trim: '#f0c08a',
    x: 780, width: 220, wallTop: 200, doorX: 855, doorWidth: 70, doorTop: 340,
  },
];

export function doorById(id) {
  return DOORS.find((door) => door.id === id);
}

// Six letters, one campaign. Each letter's address is a story riddle, never
// a combine puzzle: the clue names a person, the person names a door.
export const LETTERS = [
  {
    id: 1, seal: 'anchor', door: 'boathouse',
    riddle: 'Mends nets at dawn',
    addressee: 'the dawn net-mender',
    hint: 'He mends nets at dawn — the blue door.',
  },
  {
    id: 2, seal: 'tea', door: 'teahouse',
    riddle: 'Keeps the first steep',
    addressee: 'the keeper of the first steep',
    hint: 'The first steep is hers — the green door.',
  },
  {
    id: 3, seal: 'lantern', door: 'lanternloft',
    riddle: 'Lights the loft at dusk',
    addressee: 'the lighter of the loft lamp',
    hint: 'The loft lamp burns at dusk — the amber door.',
  },
  {
    id: 4, seal: 'anchor', door: 'boathouse',
    riddle: 'Lost her oar in the storm',
    addressee: 'the captain without an oar',
    hint: 'The captain waits where the boats sleep — the blue door.',
  },
  {
    id: 5, seal: 'tea', door: 'teahouse',
    riddle: 'Sings while the kettle boils',
    addressee: 'the singer by the kettle',
    hint: 'Her kettle never cools — the green door.',
  },
  {
    id: 6, seal: 'lantern', door: 'lanternloft',
    riddle: 'Keeps the last light on the pier',
    addressee: 'the keeper of the last light',
    hint: 'The last light is his — the amber door.',
  },
];

export const HERON_POST = { x: 1152, top: 318, base: 470 };
export const NARA_START_X = 640;
export const LEDGER = { x: 16, y: 76, width: 228, rowHeight: 38 };
export const DIALOGUE = { x: 252, y: 548, width: 776, height: 84 };
export const INVENTORY = { x: 0, y: 644, width: 1280, height: 68 };
