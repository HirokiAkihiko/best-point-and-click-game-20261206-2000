// Sound: everything is synthesized with WebAudio, no audio files.
// A click, a drawer scrape, a match strike and the lamp's low hum.

let context = null;
let muted = false;
let humNodes = null;

export function ensureAudio() {
  if (!context) {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      context = new AudioContext();
    } catch {
      context = null;
    }
  }
  if (context && context.state === 'suspended') void context.resume();
  return context;
}

export function toggleMute() {
  muted = !muted;
  if (muted) stopHum();
  return muted;
}

function tone(freq, seconds, type, gainValue, when = 0) {
  if (!context || muted) return;
  const start = context.currentTime + when;
  const osc = context.createOscillator();
  const gain = context.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(gainValue, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
  osc.connect(gain).connect(context.destination);
  osc.start(start);
  osc.stop(start + seconds + 0.05);
}

function noise(seconds, gainValue, filterFreq) {
  if (!context || muted) return;
  const start = context.currentTime;
  const length = Math.floor(context.sampleRate * seconds);
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / length);
  const source = context.createBufferSource();
  source.buffer = buffer;
  const filter = context.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = filterFreq;
  const gain = context.createGain();
  gain.gain.value = gainValue;
  source.connect(filter).connect(gain).connect(context.destination);
  source.start(start);
}

export function playClick() {
  ensureAudio();
  tone(660, 0.07, 'triangle', 0.08);
}

export function playPickup() {
  ensureAudio();
  tone(520, 0.09, 'sine', 0.1);
  tone(780, 0.12, 'sine', 0.1, 0.07);
}

export function playDrawer() {
  ensureAudio();
  noise(0.35, 0.12, 900);
  tone(180, 0.2, 'sawtooth', 0.03);
}

export function playMatch() {
  ensureAudio();
  noise(0.18, 0.2, 3200);
  tone(1180, 0.25, 'sine', 0.06, 0.1);
}

export function playChime() {
  ensureAudio();
  [523, 659, 784, 1046].forEach((freq, index) => tone(freq, 0.5, 'sine', 0.09, index * 0.12));
}

export function startHum() {
  if (!context || muted || humNodes) return;
  const osc = context.createOscillator();
  const gain = context.createGain();
  osc.type = 'sine';
  osc.frequency.value = 58;
  gain.gain.value = 0.035;
  osc.connect(gain).connect(context.destination);
  osc.start();
  humNodes = { osc, gain };
}

export function stopHum() {
  if (!humNodes) return;
  try {
    humNodes.osc.stop();
  } catch {
    // Already stopped.
  }
  humNodes = null;
}

export function soundFor(state, spotId) {
  ensureAudio();
  if (spotId === 'drawer') playDrawer();
  else if (spotId === 'lamp' && state.flags.lampLit) {
    playMatch();
    playChime();
    startHum();
  } else if (spotId === 'bram' && state.flags.matchesGiven) playPickup();
  else playClick();
}
