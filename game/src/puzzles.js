// Puzzles: the story's chain, in order, with wrong moves answered in-story.
// Nothing is solved by combining everything with everything: each step
// needs the right object, in the right place, at the right time, and the
// room tells Mira why when she tries it too early.

import { giveItem, hasItem, lampReady, remember, say, takeItem } from './state.js';
import { LINES, bramLineFor } from './dialogue.js';

export const HOTSPOTS = [
  { id: 'lamp', label: 'The Great Lamp', x: 560, y: 150, w: 160, h: 210, kind: 'lamp' },
  { id: 'window', label: 'Storm Window', x: 60, y: 90, w: 240, h: 260, kind: 'window' },
  { id: 'telescope', label: 'Brass Telescope', x: 980, y: 180, w: 150, h: 130, kind: 'telescope' },
  { id: 'bookshelf', label: 'Logbook Shelf', x: 330, y: 110, w: 130, h: 240, kind: 'bookshelf' },
  { id: 'bram', label: 'Old Bram', x: 950, y: 360, w: 170, h: 180, kind: 'bram' },
  { id: 'drawer', label: 'Tool Drawer', x: 360, y: 430, w: 170, h: 110, kind: 'drawer' },
  { id: 'rug', label: 'Worn Rug', x: 620, y: 520, w: 220, h: 60, kind: 'rug' },
  { id: 'cat', label: 'Kiko the Cat', x: 780, y: 520, w: 120, h: 70, kind: 'cat' },
  { id: 'mira', label: 'Mira', x: 700, y: 340, w: 110, h: 200, kind: 'mira' },
  { id: 'chart', label: 'Chart Table', x: 70, y: 565, w: 250, h: 105, kind: 'chart' },
];

export function hotspotAt(x, y) {
  return HOTSPOTS.find((spot) => x >= spot.x && x <= spot.x + spot.w && y >= spot.y && y <= spot.y + spot.h) || null;
}

export function hotspotLabel(state, spot) {
  if (spot.id === 'drawer') return state.flags.drawerUnlocked ? 'Tool Drawer (open)' : 'Tool Drawer (locked)';
  if (spot.id === 'lamp') {
    if (state.flags.lampLit) return 'The Great Lamp (burning)';
    if (lampReady(state)) return 'The Great Lamp (ready for flame)';
    if (state.flags.lampOiled && state.flags.wickFitted) return 'The Great Lamp (sooty glass)';
    return 'The Great Lamp (dark)';
  }
  return spot.label;
}

function useSelectedOn(state, spotId, fallback) {
  const item = state.selectedItem;
  if (!item) return fallback(state);
  return { state, consumed: false, handled: false };
}

export function activateHotspot(state, spot) {
  state.flags.moves += 1;
  const item = state.selectedItem;
  switch (spot.id) {
    case 'rug': return liftRug(state);
    case 'drawer': return openDrawer(state, item);
    case 'lamp': return touchLamp(state, item);
    case 'bram': return talkToBram(state);
    case 'window': return lookWindow(state);
    case 'bookshelf': return readBooks(state);
    case 'cat': return petCat(state);
    case 'telescope': return lookTelescope(state);
    case 'mira': return lookAtMira(state);
    case 'chart': return readChart(state);
    default: return state;
  }
}

function liftRug(state) {
  if (state.flags.rugLifted) return say(state, 'MIRA', LINES.rugAgain);
  remember(state, 'rugLifted');
  giveItem(state, 'key');
  return say(state, 'MIRA', LINES.rugFirst);
}

function openDrawer(state, item) {
  if (state.flags.drawerUnlocked) return say(state, 'MIRA', LINES.drawerAgain);
  if (item === 'key' || hasItem(state, 'key')) {
    remember(state, 'drawerUnlocked');
    takeItem(state, 'key');
    giveItem(state, 'oil');
    giveItem(state, 'rag');
    state.selectedItem = null;
    return say(state, 'MIRA', LINES.drawerOpen);
  }
  return say(state, 'MIRA', LINES.drawerLocked);
}

function touchLamp(state, item) {
  if (state.flags.lampLit) return say(state, 'MIRA', LINES.lampLit);
  if (item === 'oil' && !state.flags.lampOiled) {
    remember(state, 'lampOiled');
    takeItem(state, 'oil');
    state.selectedItem = null;
    return say(state, 'MIRA', LINES.lampOiled);
  }
  if (item === 'wick' && state.flags.lampOiled && !state.flags.wickFitted) {
    remember(state, 'wickFitted');
    takeItem(state, 'wick');
    state.selectedItem = null;
    return say(state, 'MIRA', LINES.lampWicked);
  }
  if (item === 'rag' && !state.flags.glassCleaned) {
    remember(state, 'glassCleaned');
    takeItem(state, 'rag');
    state.selectedItem = null;
    return say(state, 'MIRA', LINES.lampCleaned);
  }
  if (item === 'matches' && lampReady(state)) return lightLamp(state);
  if (item === 'matches' && state.flags.lampOiled && state.flags.wickFitted) return say(state, 'MIRA', LINES.wrongClean);
  if (item === 'matches') return say(state, 'MIRA', LINES.wrongMatch);
  if (item === 'wick' && !state.flags.lampOiled) return say(state, 'MIRA', LINES.wrongWick);
  if (item === 'oil' && state.flags.lampOiled) return say(state, 'MIRA', LINES.lampWicked);
  if (item) return say(state, 'MIRA', LINES.wrongItem);
  if (!state.flags.lampOiled) return say(state, 'MIRA', LINES.lampDark);
  if (!state.flags.wickFitted) return say(state, 'MIRA', LINES.lampOiled);
  return say(state, 'MIRA', LINES.lampWicked);
}

function lightLamp(state) {
  remember(state, 'lampLit');
  remember(state, 'won');
  takeItem(state, 'matches');
  state.selectedItem = null;
  return say(state, 'MIRA', LINES.lampLit);
}

function talkToBram(state) {
  const line = bramLineFor(state);
  const firstTime = !state.flags.talkedToBram;
  remember(state, 'talkedToBram');
  if (hasItem(state, 'oil') && !state.flags.matchesGiven) {
    remember(state, 'matchesGiven');
    giveItem(state, 'matches');
  }
  const speaker = firstTime && !state.flags.matchesGiven ? 'BRAM' : 'BRAM';
  return say(state, speaker, line);
}

function lookWindow(state) {
  const first = !state.flags.windowSeen;
  remember(state, 'windowSeen');
  return say(state, 'MIRA', first ? LINES.windowFirst : LINES.windowAgain);
}

function readBooks(state) {
  const first = !state.flags.bookRead;
  remember(state, 'bookRead');
  return say(state, 'MIRA', first ? LINES.bookFirst : LINES.bookAgain);
}

function petCat(state) {
  const first = !state.flags.catPetted;
  remember(state, 'catPetted');
  return say(state, 'KIKO', first ? LINES.catFirst : LINES.catAgain);
}

function lookTelescope(state) {
  const first = !state.flags.telescopeSeen;
  remember(state, 'telescopeSeen');
  return say(state, 'MIRA', first ? LINES.telescopeFirst : LINES.telescopeAgain);
}

function lookAtMira(state) {
  if (state.flags.lampLit) return say(state, 'MIRA', LINES.win);
  return say(state, 'MIRA', 'MIRA: Me — apprentice keeper, one dark lamp, one storm, and a notebook full of Bram’s rules.');
}

function readChart(state) {
  const first = !state.flags.chartRead;
  remember(state, 'chartRead');
  return say(state, 'MIRA', first ? LINES.chartFirst : LINES.chartAgain);
}

export { useSelectedOn };
