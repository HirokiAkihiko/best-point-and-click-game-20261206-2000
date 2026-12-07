// Boot and render loop for The Last Lamp of Tanjung Api.
// Canvas paints the room every frame; the DOM holds the dialogue line
// and the inventory strip, so both stay readable at any window size.

import { freshState, hasItem, say } from './state.js';
import { ITEMS } from './state.js';
import { paintScene } from './scene.js';
import { activateHotspot, hotspotLabel } from './puzzles.js';
import { bindInput } from './input.js';
import { hintFor } from './dialogue.js';
import { playClick, playPickup, soundFor, toggleMute } from './audio.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const dialogueEl = document.getElementById('dialogue');
const speakerEl = document.getElementById('speaker');
const lineEl = document.getElementById('line');
const slotsEl = document.getElementById('slots');
const toastEl = document.getElementById('toast');
const statusEl = document.getElementById('status');

const state = freshState();
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) stageShot(state, shot);

const ICONS = {
  notebook: '<svg width="22" height="22" viewBox="0 0 22 22"><rect x="4" y="2" width="14" height="18" rx="2" fill="#b98a2e"/><rect x="7" y="5" width="8" height="2" fill="#f3e9d2"/><rect x="7" y="9" width="8" height="2" fill="#f3e9d2"/><rect x="7" y="13" width="5" height="2" fill="#f3e9d2"/></svg>',
  wick: '<svg width="22" height="22" viewBox="0 0 22 22"><path d="M11 2 C14 7 16 10 16 14 a5 5 0 1 1 -10 0 C6 10 8 7 11 2 Z" fill="#f3e9d2"/></svg>',
  key: '<svg width="22" height="22" viewBox="0 0 22 22"><circle cx="7" cy="11" r="5" fill="none" stroke="#ffbf47" stroke-width="3"/><path d="M11 11 h9 M17 11 v4 M20 11 v3" stroke="#ffbf47" stroke-width="3"/></svg>',
  oil: '<svg width="22" height="22" viewBox="0 0 22 22"><path d="M5 8 h9 l3 4 v6 a2 2 0 0 1 -2 2 H7 a2 2 0 0 1 -2 -2 Z" fill="#2e6b8a"/><path d="M14 8 l4 -4" stroke="#2e6b8a" stroke-width="3"/></svg>',
  matches: '<svg width="22" height="22" viewBox="0 0 22 22"><rect x="5" y="8" width="3" height="12" rx="1" fill="#c9a24a"/><circle cx="6.5" cy="6" r="3" fill="#ff6a2e"/><rect x="12" y="8" width="3" height="12" rx="1" fill="#c9a24a"/><circle cx="13.5" cy="6" r="3" fill="#ff6a2e"/></svg>',
  rag: '<svg width="22" height="22" viewBox="0 0 22 22"><path d="M4 6 q4 -3 8 0 q4 3 8 0 v10 q-4 3 -8 0 q-4 -3 -8 0 Z" fill="#7a7f8a"/><path d="M7 10 q3 -2 6 0 M7 14 q3 -2 6 0" stroke="#4a4f58" stroke-width="2" fill="none"/></svg>',
};

function renderInventory() {
  slotsEl.innerHTML = '';
  const maxSlots = Math.max(4, state.inventory.length);
  for (let i = 0; i < maxSlots; i += 1) {
    const id = state.inventory[i];
    const slot = document.createElement('button');
    slot.type = 'button';
    slot.className = 'slot' + (id ? '' : ' empty') + (id && state.selectedItem === id ? ' selected' : '');
    if (id) {
      slot.innerHTML = `${ICONS[id] || ''}<span>${ITEMS[id].name}</span>`;
      slot.title = ITEMS[id].blurb;
      slot.addEventListener('click', () => selectItem(id));
    } else {
      slot.textContent = '— empty —';
      slot.disabled = true;
    }
    slotsEl.appendChild(slot);
  }
}

function renderDialogue() {
  speakerEl.textContent = state.dialogue.speaker;
  lineEl.textContent = state.dialogue.line;
  statusEl.textContent = `${state.dialogue.speaker}: ${state.dialogue.line}`;
}

function showToast(text) {
  toastEl.hidden = false;
  toastEl.textContent = text;
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

function selectItem(id) {
  state.selectedItem = state.selectedItem === id ? null : id;
  if (id && state.selectedItem === id) {
    playPickup();
    showToast(`${ITEMS[id].name} selected — click a hotspot to use it.`);
  }
  renderInventory();
}

function onHotspot(spot) {
  const before = state.flags.lampLit;
  activateHotspot(state, spot);
  soundFor(state, spot.id);
  if (!before && state.flags.lampLit) showToast('The lamp is lit!');
  renderDialogue();
  renderInventory();
}

bindInput(canvas, state, {
  onHotspot,
  onFocus: (spot) => {
    showToast(hotspotLabel(state, spot));
  },
  onSelectItem: (id) => {
    if (id) selectItem(id);
    else {
      state.selectedItem = null;
      renderInventory();
    }
  },
  onHint: () => {
    say(state, 'HINT', hintFor(state));
    playClick();
    renderDialogue();
  },
  onMute: () => {
    const muted = toggleMute();
    showToast(muted ? 'Sound off.' : 'Sound on.');
  },
});

renderDialogue();
renderInventory();

function frame(timeMs) {
  paintScene(ctx, state, timeMs);
  window.requestAnimationFrame(frame);
}
window.requestAnimationFrame(frame);

// Expose the live state for playtests and screenshots.
window.__lampGame = { state, hasItem };
