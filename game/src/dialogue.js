// Dialogue: what Mira, Bram and the room itself say.
// Bram is the memory of the game. He never repeats his first greeting
// once he knows Mira has started, and he only hands over the matches
// after Mira shows him the oil can — proof she is really doing the work.

export const BRAM_FIRST =
  'BRAM: So. The lamp went out on your watch, girl. Oil first, then the wick, then wipe the soot off the glass, then flame. Never flame first — I wrote it in your notebook.';

export const BRAM_AFTER_OIL =
  'BRAM: You found the oil — and my old soot rag, I see. Good. You are not just standing there feeling sorry for the dark. Here — my storm matches. Strike one only when the glass is wiped clean.';

export const BRAM_BEFORE_OIL =
  'BRAM: The matches stay in my coat until I see oil in your hand. A flame with nothing to burn is just a wish, Mira.';

export const BRAM_AFTER_MATCHES =
  'BRAM: Wick in, oil in, glass wiped, match ready. Light it, and mind the glass — it bites when it is hot.';

export const BRAM_SOOT =
  'BRAM: Do not strike yet, girl. That glass is black with soot — the light would die behind it. Wipe it first, like I taught you.';

export const BRAM_LIT =
  'BRAM: There she burns. I taught your mother on this same lamp, you know. She would be proud of you tonight.';

export const LINES = {
  rugFirst: 'MIRA: The rug is crooked — something hard underneath. A brass key! Bram must have hidden it here years ago.',
  rugAgain: 'MIRA: Just floorboards under the rug now. The key is already in my pack.',
  drawerLocked: 'MIRA: The tool drawer is locked. The key has to be somewhere in this room.',
  drawerOpen: 'MIRA: The drawer opens! An oil can, Bram’s soot rag — and a torn log page: “Oil, wick, wipe the glass, then flame.”',
  drawerAgain: 'MIRA: Empty now, except for the smell of oil and old paper.',
  lampDark: 'MIRA: The great lamp, cold and dark. It needs oil first, then a fresh wick, then a wiped glass, then a flame.',
  lampOiled: 'MIRA: Oil glugs into the lamp. Now the wick — the old one is black and drowned.',
  lampWicked: 'MIRA: The new wick sits straight and clean. But the glass is black with soot — no light would pass. The rag, first.',
  lampCleaned: 'MIRA: I scrub and the soot comes off in clouds. The glass is clear — now the bay will see the flame the moment it catches.',
  chartFirst: 'MIRA: The chart table: the ferry route inked in red, and forty years of keepers’ notes in the margins. “When in doubt, watch the water, not the sky.”',
  chartAgain: 'MIRA: The red line runs straight past our light. The ferry follows it home — if the light is there.',
  lampLit: 'MIRA: Light! The beam turns, slow and gold, and out in the storm the ferry answers with its horn!',
  windowFirst: 'MIRA: Through the glass: black water, white spray, and the ferry’s small light, holding on. Hurry, Mira.',
  windowAgain: 'MIRA: The ferry is still out there. The storm has not taken it yet.',
  bookFirst: 'MIRA: The logbook, 1968: “A lamp is a promise. Break it once and the sea remembers.” I will not break it.',
  bookAgain: 'MIRA: Every keeper wrote the same four words: oil, wick, glass, flame.',
  catFirst: 'KIKO: The cat blinks at me, slow, and curls tighter around the warm stove. He has seen a hundred storms.',
  catAgain: 'MIRA: Kiko purrs when I pass. Even the cat knows the lamp is the whole job tonight.',
  telescopeFirst: 'MIRA: Through the telescope the ferry is closer than I feared — and its lamp is out too. It is looking for ours.',
  telescopeAgain: 'MIRA: The ferry waits for our beam. No pressure, then.',
  wrongOil: 'MIRA: Not yet — the lamp is empty. Oil first, or the flame has nothing to eat.',
  wrongMatch: 'MIRA: A match now would only burn my fingers. Oil, wick, a wiped glass, then flame.',
  wrongClean: 'MIRA: Wait — the glass is still black with soot. A flame behind that would be a candle in a cave. Wipe it first.',
  wrongWick: 'MIRA: The old wick is drowned in the dark. It needs oil around it before a new wick makes sense.',
  wrongItem: 'MIRA: That does not belong here. The lamp only wants oil, a wick, a clean glass and a flame — in that order.',
  hintStart: 'HINT: Lift the rug by the stove, then unlock the drawer with the key you find.',
  hintOil: 'HINT: Show Bram the oil can — he keeps the storm matches in his coat.',
  hintClean: 'HINT: Oil and wick are in. Now wipe the soot off the lamp glass with Bram’s rag.',
  hintLight: 'HINT: Oil, wick, wiped glass — now a match on the great lamp.',
  win: 'MIRA: The beam is turning. The ferry sounds its horn — twice, for thank you. Tanjung Api keeps its promise.',
};

export function bramLineFor(state) {
  if (state.flags.lampLit) return BRAM_LIT;
  if (state.flags.matchesGiven && state.flags.lampOiled && state.flags.wickFitted && !state.flags.glassCleaned) return BRAM_SOOT;
  if (state.flags.matchesGiven) return BRAM_AFTER_MATCHES;
  if (hasOil(state)) return BRAM_AFTER_OIL;
  if (state.flags.talkedToBram) return BRAM_BEFORE_OIL;
  return BRAM_FIRST;
}

function hasOil(state) {
  return state.inventory.includes('oil');
}

export function hintFor(state) {
  if (state.flags.lampLit) return LINES.win;
  if (state.flags.lampOiled && state.flags.wickFitted && !state.flags.glassCleaned) return LINES.hintClean;
  if (state.flags.lampOiled && state.flags.wickFitted) return LINES.hintLight;
  if (state.flags.drawerUnlocked) return LINES.hintOil;
  return LINES.hintStart;
}
