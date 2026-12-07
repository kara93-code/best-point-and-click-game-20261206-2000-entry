// Every spoken line in one place: the heron's memory lines, the doors'
// answers and the delivery lines. The heron never repeats itself — what it
// says depends on what the player already did.
export const HERON_GREETING = 'Match the wax seal to its door, Nara — the tide waits for no letter.';

export const DOOR_KNOCK = {
  boathouse: 'From inside: “Nets first, letters second — but the dawn mender is here.”',
  teahouse: 'From inside: “The kettle is on. Bring the seal, not the steam.”',
  lanternloft: 'From inside: “The lamp is lit. Who carries light to light?”',
};

export const DOOR_OPEN_LINE = {
  boathouse: 'The boathouse door swings open — rope, tar and morning rain.',
  teahouse: 'The tea house door slides open — steam, cedar and a low song.',
  lanternloft: 'The lantern loft door opens — warm light spills onto the dock.',
};

export function heronMemoryLine(wrongDoors, deliveredIds) {
  if (wrongDoors.length === 0 && deliveredIds.length === 0) return '';
  const parts = [];
  if (deliveredIds.length > 0) parts.push(`${deliveredIds.length} letter${deliveredIds.length > 1 ? 's' : ''} home`);
  if (wrongDoors.length > 0) parts.push(`${wrongDoors.length} wrong door${wrongDoors.length > 1 ? 's' : ''}`);
  return `HERON REMEMBERS: ${parts.join(' · ')}.`;
}
