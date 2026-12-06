// Input: mouse and keyboard, one shared path.
// Click a hotspot (or press Enter on the focused one) and the puzzle
// module answers. Tab cycles hotspots, number keys pick inventory items,
// H asks for a hint, M mutes the synthesized sound.

import { HOTSPOTS, hotspotAt, hotspotLabel } from './puzzles.js';

export function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

export function bindInput(canvas, state, handlers) {
  const label = document.getElementById('hotspot-label');

  function showLabel(spot, clientX, clientY) {
    if (!spot) {
      label.hidden = true;
      return;
    }
    label.hidden = false;
    label.textContent = hotspotLabel(state, spot);
    label.style.left = `${clientX}px`;
    label.style.top = `${clientY}px`;
  }

  canvas.addEventListener('mousemove', (event) => {
    const point = canvasPoint(canvas, event);
    const spot = hotspotAt(point.x, point.y);
    state.hoveredHotspot = spot ? spot.id : null;
    canvas.style.cursor = spot ? 'pointer' : 'default';
    showLabel(spot, event.clientX, event.clientY);
  });

  canvas.addEventListener('mouseleave', () => {
    state.hoveredHotspot = null;
    label.hidden = true;
  });

  canvas.addEventListener('click', (event) => {
    const point = canvasPoint(canvas, event);
    const spot = hotspotAt(point.x, point.y);
    if (!spot) return;
    handlers.onHotspot(spot);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      const current = HOTSPOTS.findIndex((spot) => spot.id === state.focusedHotspot);
      const next = HOTSPOTS[(current + (event.shiftKey ? HOTSPOTS.length - 1 : 1)) % HOTSPOTS.length];
      state.focusedHotspot = next.id;
      state.hoveredHotspot = next.id;
      handlers.onFocus(next);
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      const spot = HOTSPOTS.find((entry) => entry.id === (state.focusedHotspot || state.hoveredHotspot));
      if (spot) {
        event.preventDefault();
        handlers.onHotspot(spot);
      }
      return;
    }
    if (event.key >= '1' && event.key <= '9') {
      const index = Number(event.key) - 1;
      const id = state.inventory[index];
      if (id) handlers.onSelectItem(id);
      return;
    }
    if (event.key === 'h' || event.key === 'H') {
      handlers.onHint();
      return;
    }
    if (event.key === 'm' || event.key === 'M') {
      handlers.onMute();
      return;
    }
    if (event.key === 'Escape') {
      state.selectedItem = null;
      handlers.onSelectItem(null);
    }
  });
  return { showLabel };
}
