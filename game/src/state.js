// Game state for The Last Lamp of Tanjung Api.
// One scene, one goal: relight the lamp before the ferry is lost in the storm.
// Flags are the NPC's memory: Bram answers differently once he has seen
// what Mira already did, and the lamp remembers every step in order.

export const ITEMS = {
  notebook: {
    id: 'notebook',
    name: "Keeper's Notebook",
    blurb: 'Bram’s handwriting: oil, wick, wipe the glass, then flame. Never flame first.',
  },
  rag: {
    id: 'rag',
    name: 'Soot Rag',
    blurb: 'A keeper’s rag, stiff with old soot. It scrubs the lamp glass clear.',
  },
  wick: {
    id: 'wick',
    name: 'Spare Wick',
    blurb: 'A clean cotton wick, still stiff with newness.',
  },
  key: {
    id: 'key',
    name: 'Brass Key',
    blurb: 'Small, warm from the rug. It fits the tool drawer.',
  },
  oil: {
    id: 'oil',
    name: 'Oil Can',
    blurb: 'Heavy lamp oil. The lamp drinks it gladly.',
  },
  matches: {
    id: 'matches',
    name: 'Storm Matches',
    blurb: 'Bram’s matches. They strike even in the damp.',
  },
};

export function freshState() {
  return {
    startedAt: Date.now(),
    selectedItem: null,
    hoveredHotspot: null,
    focusedHotspot: null,
    dialogue: {
      speaker: 'MIRA',
      line: 'The lamp is dark, the storm is coming, and the ferry is still out there. I have to relight it before midnight.',
    },
    inventory: ['notebook', 'wick'],
    flags: {
      talkedToBram: false,
      rugLifted: false,
      drawerUnlocked: false,
      oilRead: false,
      matchesGiven: false,
      lampOiled: false,
      wickFitted: false,
      glassCleaned: false,
      chartRead: false,
      lampLit: false,
      catPetted: false,
      windowSeen: false,
      bookRead: false,
      telescopeSeen: false,
      won: false,
      moves: 0,
    },
    log: [],
  };
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function giveItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
  return state;
}

export function takeItem(state, id) {
  state.inventory = state.inventory.filter((entry) => entry !== id);
  return state;
}

export function remember(state, flag) {
  state.flags[flag] = true;
  return state;
}

export function say(state, speaker, line) {
  state.dialogue = { speaker, line };
  state.log.push(`${speaker}: ${line}`);
  return state;
}

export function lampReady(state) {
  return state.flags.lampOiled && state.flags.wickFitted && state.flags.glassCleaned;
}

export function lampProgress(state) {
  if (state.flags.lampLit) return 4;
  if (state.flags.glassCleaned) return 3;
  if (state.flags.wickFitted) return 2;
  if (state.flags.lampOiled) return 1;
  return 0;
}
