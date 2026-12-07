// Screenshot staging: ?shot= stages a real game state for the camera.
// The game itself is unchanged — these are the same states a player
// reaches by playing. Cover first: Mira, Bram, the dark lamp, three
// glowing hotspots, a dialogue line, and two objects in the pack.

import { giveItem, remember, say } from './state.js';
import { LINES } from './dialogue.js';

export const SHOT_NAMES = ['cover', 'mid', 'puzzle', 'finale'];

export function stageShot(state, name) {
  switch (name) {
    case 'mid': {
      remember(state, 'rugLifted');
      remember(state, 'drawerUnlocked');
      giveItem(state, 'key');
      giveItem(state, 'oil');
      state.inventory = ['notebook', 'wick', 'oil', 'rag'];
      say(state, 'MIRA', LINES.drawerOpen);
      return state;
    }
    case 'puzzle': {
      remember(state, 'rugLifted');
      remember(state, 'drawerUnlocked');
      remember(state, 'talkedToBram');
      remember(state, 'matchesGiven');
      remember(state, 'lampOiled');
      remember(state, 'wickFitted');
      state.inventory = ['notebook', 'rag', 'matches'];
      say(state, 'BRAM', 'BRAM: Oil in the lamp, wick fitted, match in your hand. Wipe the soot off the glass, then strike — in that order.');
      return state;
    }
    case 'finale': {
      remember(state, 'rugLifted');
      remember(state, 'drawerUnlocked');
      remember(state, 'talkedToBram');
      remember(state, 'matchesGiven');
      remember(state, 'lampOiled');
      remember(state, 'wickFitted');
      remember(state, 'glassCleaned');
      remember(state, 'lampLit');
      remember(state, 'won');
      state.inventory = ['notebook'];
      say(state, 'MIRA', LINES.lampLit);
      return state;
    }
    case 'cover':
    default: {
      state.hoveredHotspot = 'lamp';
      state.focusedHotspot = 'lamp';
      say(state, 'MIRA', 'The lamp is dark, the storm is coming, and the ferry is still out there. I have to relight it before midnight.');
      return state;
    }
  }
}
