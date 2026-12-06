// Painted scene: the lamp room of Tanjung Api, drawn in code.
// Warm wood and brass inside, a storm sea outside the round window,
// Mira standing by the great lamp, old Bram by the stove, Kiko the cat.
// When the lamp is lit the whole room turns gold and a beam sweeps the sea.

import { HOTSPOTS, hotspotLabel } from './puzzles.js';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function skyGradient(ctx, lit) {
  const sky = ctx.createLinearGradient(0, 0, 0, 800);
  if (lit) {
    sky.addColorStop(0, '#2a1e4d');
    sky.addColorStop(0.55, '#7a4a2e');
    sky.addColorStop(1, '#3a2418');
  } else {
    sky.addColorStop(0, '#101a33');
    sky.addColorStop(0.55, '#26355e');
    sky.addColorStop(1, '#4a2f22');
  }
  return sky;
}

export function paintScene(ctx, state, timeMs) {
  const time = timeMs / 1000;
  const lit = state.flags.lampLit;
  ctx.fillStyle = skyGradient(ctx, lit);
  ctx.fillRect(0, 0, 1280, 800);
  paintFloor(ctx, lit);
  paintWindow(ctx, state, time, lit);
  paintBookshelf(ctx, state);
  paintLamp(ctx, state, time, lit);
  paintTelescope(ctx, state);
  paintDrawer(ctx, state);
  paintRug(ctx, state);
  paintStove(ctx, lit);
  paintBram(ctx, state, time);
  paintMira(ctx, state, time);
  paintCat(ctx, state, time);
  if (lit) paintBeam(ctx, time);
  paintHotspotMarkers(ctx, state, time);
  if (state.flags.won) paintWinBanner(ctx, time);
}

function paintFloor(ctx, lit) {
  ctx.fillStyle = lit ? '#5a3d24' : '#3d2b1c';
  ctx.fillRect(0, 500, 1280, 300);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = 540; y < 800; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }
  const glow = ctx.createRadialGradient(640, 300, 40, 640, 300, 520);
  glow.addColorStop(0, lit ? 'rgba(255,190,80,0.28)' : 'rgba(255,190,80,0.05)');
  glow.addColorStop(1, 'rgba(255,190,80,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1280, 800);
}

function paintWindow(ctx, state, time, lit) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(180, 220, 125, 0, Math.PI * 2);
  ctx.clip();
  const sea = ctx.createLinearGradient(0, 95, 0, 345);
  sea.addColorStop(0, '#1c2c52');
  sea.addColorStop(0.6, '#233f66');
  sea.addColorStop(1, '#0e1a30');
  ctx.fillStyle = sea;
  ctx.fillRect(55, 95, 250, 250);
  ctx.fillStyle = '#f7e8c0';
  ctx.beginPath();
  ctx.arc(240, 140, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(247,232,192,0.25)';
  ctx.beginPath();
  ctx.arc(240, 140, 36, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(220,235,255,0.7)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i += 1) {
    const y = 250 + i * 22 + Math.sin(time * 1.4 + i) * 4;
    ctx.beginPath();
    ctx.moveTo(70, y);
    ctx.quadraticCurveTo(180, y - 12, 290, y + 4);
    ctx.stroke();
  }
  ctx.fillStyle = '#ffe9a8';
  ctx.fillRect(150, 292, 10, 8);
  ctx.fillStyle = '#2b2118';
  ctx.beginPath();
  ctx.moveTo(150, 300);
  ctx.lineTo(165, 300);
  ctx.lineTo(158, 282);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(200,220,255,0.55)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 14; i += 1) {
    const x = 70 + ((i * 53 + time * 90) % 220);
    const y = 110 + ((i * 37) % 180);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 6, y + 16);
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = '#8a6a2f';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(180, 220, 125, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#8a6a2f';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(180, 95);
  ctx.lineTo(180, 345);
  ctx.moveTo(55, 220);
  ctx.lineTo(305, 220);
  ctx.stroke();
  ctx.fillStyle = '#e8d9b0';
  ctx.font = 'italic 15px Georgia, serif';
  ctx.fillText('the storm sea — the ferry is out there', 52, 372);
}

function paintBookshelf(ctx, state) {
  ctx.fillStyle = '#4a2f1a';
  roundRect(ctx, 330, 110, 130, 240, 8);
  ctx.fill();
  const colours = ['#a33d2e', '#2e6b4f', '#b98a2e', '#3d5a8a', '#7a3d6b', '#c96a2e'];
  for (let row = 0; row < 3; row += 1) {
    for (let i = 0; i < 5; i += 1) {
      ctx.fillStyle = colours[(row * 5 + i) % colours.length];
      ctx.fillRect(340 + i * 22, 128 + row * 72, 16, 52);
    }
  }
  ctx.fillStyle = '#e8d9b0';
  ctx.font = '15px Georgia, serif';
  ctx.fillText('logbooks', 356, 368);
}

function paintLamp(ctx, state, time, lit) {
  const cx = 640;
  ctx.fillStyle = '#2e2118';
  ctx.fillRect(600, 330, 80, 26);
  ctx.fillStyle = '#8a6a2f';
  ctx.fillRect(612, 300, 56, 32);
  const glass = ctx.createLinearGradient(580, 150, 700, 360);
  if (lit) {
    glass.addColorStop(0, 'rgba(255,220,120,0.95)');
    glass.addColorStop(1, 'rgba(255,170,60,0.85)');
  } else {
    glass.addColorStop(0, 'rgba(120,140,170,0.55)');
    glass.addColorStop(1, 'rgba(60,70,95,0.55)');
  }
  ctx.fillStyle = glass;
  ctx.beginPath();
  ctx.moveTo(575, 300);
  ctx.lineTo(705, 300);
  ctx.lineTo(685, 170);
  ctx.lineTo(595, 170);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#5a3d16';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.fillStyle = lit ? '#fff3c0' : '#3a3f52';
  ctx.beginPath();
  ctx.ellipse(640, 240, 14, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  if (lit) {
    const flicker = 0.75 + Math.sin(time * 7) * 0.08 + Math.sin(time * 13) * 0.05;
    const glow = ctx.createRadialGradient(640, 235, 10, 640, 235, 190);
    glow.addColorStop(0, `rgba(255,210,110,${0.55 * flicker})`);
    glow.addColorStop(1, 'rgba(255,210,110,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(640, 235, 190, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#8a6a2f';
  ctx.beginPath();
  ctx.moveTo(595, 170);
  ctx.lineTo(685, 170);
  ctx.lineTo(665, 140);
  ctx.lineTo(615, 140);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8d9b0';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText(lit ? 'THE GREAT LAMP — BURNING' : 'THE GREAT LAMP — DARK', 540, 128);
}

function paintTelescope(ctx, state) {
  ctx.strokeStyle = '#c9a24a';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(985, 290);
  ctx.lineTo(1110, 205);
  ctx.stroke();
  ctx.fillStyle = '#5a3d16';
  ctx.beginPath();
  ctx.arc(1112, 203, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a2f1a';
  ctx.fillRect(1030, 290, 14, 60);
  ctx.strokeStyle = '#4a2f1a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(1037, 330);
  ctx.lineTo(1010, 380);
  ctx.moveTo(1037, 330);
  ctx.lineTo(1064, 380);
  ctx.stroke();
  ctx.fillStyle = '#e8d9b0';
  ctx.font = '15px Georgia, serif';
  ctx.fillText('telescope', 1000, 368);
}

function paintDrawer(ctx, state) {
  ctx.fillStyle = '#5a3a20';
  roundRect(ctx, 360, 430, 170, 110, 8);
  ctx.fill();
  ctx.strokeStyle = '#2e1c0e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(360, 485);
  ctx.lineTo(530, 485);
  ctx.stroke();
  ctx.fillStyle = '#c9a24a';
  ctx.beginPath();
  ctx.arc(445, 458, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(445, 512, 7, 0, Math.PI * 2);
  ctx.fill();
  if (state.flags.drawerUnlocked) {
    ctx.fillStyle = '#2e1c0e';
    ctx.fillRect(375, 438, 140, 40);
    ctx.fillStyle = '#e8d9b0';
    ctx.font = '14px Georgia, serif';
    ctx.fillText('open — oil found', 382, 464);
  } else {
    ctx.fillStyle = '#e8d9b0';
    ctx.font = '15px Georgia, serif';
    ctx.fillText('tool drawer — locked', 372, 560);
  }
}

function paintRug(ctx, state) {
  ctx.fillStyle = state.flags.rugLifted ? '#7a2e2e' : '#8a2f3d';
  roundRect(ctx, 620, 520, 220, 60, 12);
  ctx.fill();
  ctx.strokeStyle = '#e8c96a';
  ctx.lineWidth = 3;
  roundRect(ctx, 632, 530, 196, 40, 8);
  ctx.stroke();
  if (!state.flags.rugLifted) {
    ctx.fillStyle = '#e8d9b0';
    ctx.font = '15px Georgia, serif';
    ctx.fillText('worn rug — something under it?', 636, 600);
  }
}

function paintStove(ctx, lit) {
  ctx.fillStyle = '#3a3a3a';
  roundRect(ctx, 880, 480, 120, 90, 10);
  ctx.fill();
  ctx.fillStyle = lit ? '#ff9a2e' : '#ff6a2e';
  ctx.beginPath();
  ctx.ellipse(940, 522, 26, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,200,90,0.8)';
  ctx.beginPath();
  ctx.ellipse(940, 524, 14, 17, 0, 0, Math.PI * 2);
  ctx.fill();
}

function paintBram(ctx, state, time) {
  const bob = Math.sin(time * 1.2) * 2;
  ctx.fillStyle = '#2e4a3a';
  roundRect(ctx, 960, 410 + bob, 130, 100, 20);
  ctx.fill();
  ctx.fillStyle = '#d9b48a';
  ctx.beginPath();
  ctx.arc(1025, 388 + bob, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath();
  ctx.arc(1025, 368 + bob, 30, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath();
  ctx.ellipse(1025, 412 + bob, 16, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c1c1c';
  ctx.fillRect(1010, 382 + bob, 8, 4);
  ctx.fillRect(1032, 382 + bob, 8, 4);
  ctx.fillStyle = '#e8d9b0';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText('OLD BRAM', 968, 532);
  ctx.font = '14px Georgia, serif';
  ctx.fillText(state.flags.matchesGiven ? '“Light it, girl.”' : '“Oil, wick, flame.”', 952, 552);
}

function paintMira(ctx, state, time) {
  const sway = Math.sin(time * 1.6) * 3;
  ctx.fillStyle = '#7a2e4d';
  roundRect(ctx, 712 + sway, 410, 86, 120, 18);
  ctx.fill();
  ctx.fillStyle = '#d9a06a';
  ctx.beginPath();
  ctx.arc(755 + sway, 380, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2b1a12';
  ctx.beginPath();
  ctx.arc(755 + sway, 364, 26, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#2b1a12';
  ctx.fillRect(728 + sway, 380, 8, 42);
  ctx.fillRect(774 + sway, 380, 8, 42);
  ctx.fillStyle = '#ffbf47';
  ctx.beginPath();
  ctx.arc(755 + sway, 360, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8d9b0';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText('MIRA', 736, 552);
}

function paintCat(ctx, state, time) {
  const purr = state.flags.catPetted ? Math.sin(time * 9) * 2 : 0;
  ctx.fillStyle = '#c96a2e';
  ctx.beginPath();
  ctx.ellipse(840 + purr, 560, 52, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(888 + purr, 542, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(876, 526);
  ctx.lineTo(882, 512);
  ctx.lineTo(890, 526);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(896, 526);
  ctx.lineTo(902, 512);
  ctx.lineTo(908, 528);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1c1c1c';
  ctx.fillRect(894, 538, 4, 3);
  ctx.fillStyle = '#e8d9b0';
  ctx.font = '15px Georgia, serif';
  ctx.fillText('Kiko', 822, 600);
}

function paintBeam(ctx, time) {
  const angle = -0.5 + Math.sin(time * 0.35) * 0.45;
  ctx.save();
  ctx.translate(640, 235);
  ctx.rotate(angle);
  const beam = ctx.createLinearGradient(0, 0, 700, 0);
  beam.addColorStop(0, 'rgba(255,220,120,0.5)');
  beam.addColorStop(1, 'rgba(255,220,120,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.lineTo(700, -90);
  ctx.lineTo(700, 90);
  ctx.lineTo(0, 18);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function paintHotspotMarkers(ctx, state, time) {
  const pulse = 0.6 + Math.sin(time * 3) * 0.4;
  ctx.font = '13px Georgia, serif';
  ctx.textAlign = 'center';
  for (const spot of HOTSPOTS) {
    const cx = spot.x + spot.w / 2;
    const cy = spot.y + 8;
    const active = state.hoveredHotspot === spot.id || state.focusedHotspot === spot.id;
    ctx.fillStyle = active ? `rgba(255,191,71,${0.95})` : `rgba(255,217,138,${0.45 + pulse * 0.3})`;
    ctx.beginPath();
    ctx.arc(cx, cy, active ? 9 : 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(20,16,8,0.85)';
    ctx.lineWidth = 2;
    ctx.stroke();
    if (active) {
      ctx.fillStyle = '#ffe9a8';
      ctx.fillText(hotspotLabel(state, spot), cx, spot.y - 8);
    }
  }
  ctx.textAlign = 'left';
}

function paintWinBanner(ctx, time) {
  const glow = 0.75 + Math.sin(time * 2) * 0.25;
  ctx.fillStyle = `rgba(10,12,26,${0.72 * glow})`;
  ctx.fillRect(340, 28, 600, 58);
  ctx.strokeStyle = '#ffbf47';
  ctx.lineWidth = 2;
  ctx.strokeRect(340, 28, 600, 58);
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE LAMP IS LIT — THE FERRY IS SAFE', 640, 64);
  ctx.textAlign = 'left';
}
