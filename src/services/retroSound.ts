// Authentic 1980s 8-bit PC Speaker / NES / Dendy Web Audio Synthesizer
// Zero external files, 100% browser-native, instant playback.

const SOUND_KEY = 'uspehcode_sound_enabled_v1';

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  try {
    const raw = localStorage.getItem(SOUND_KEY);
    return raw === null ? true : raw === '1';
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(SOUND_KEY, enabled ? '1' : '0');
  } catch {
    // ignore
  }
}

function playTone(
  freq: number,
  durationSec: number,
  delaySec = 0,
  type: OscillatorType = 'square',
  volume = 0.06
): void {
  if (!isSoundEnabled()) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

/** Crisp 80s PC Speaker UI button click */
export function playClick(): void {
  playTone(720, 0.03, 0, 'square', 0.035);
}

/** Retro computer run/execute chirp */
export function playRun(): void {
  playTone(440, 0.045, 0, 'square', 0.045);
  playTone(660, 0.055, 0.045, 'square', 0.045);
}

/** Classic 8-bit victory / correct answer arpeggio (Dendy/NES style) */
export function playSuccess(): void {
  playTone(523.25, 0.07, 0.0, 'square', 0.055); // C5
  playTone(659.25, 0.07, 0.07, 'square', 0.055); // E5
  playTone(783.99, 0.07, 0.14, 'square', 0.055); // G5
  playTone(1046.5, 0.16, 0.21, 'square', 0.06); // C6
}

/** Classic 8-bit error / wrong answer buzz */
export function playError(): void {
  playTone(220, 0.1, 0.0, 'sawtooth', 0.055);
  playTone(155, 0.18, 0.1, 'sawtooth', 0.055);
}

/** 8-bit achievement / level-up fanfare */
export function playAchievement(): void {
  playTone(587.33, 0.08, 0.0, 'square', 0.055); // D5
  playTone(783.99, 0.08, 0.08, 'square', 0.055); // G5
  playTone(987.77, 0.08, 0.16, 'square', 0.055); // B5
  playTone(1174.66, 0.24, 0.24, 'square', 0.065); // D6
}

/** 8-bit arcade exam start chime */
export function playExamStart(): void {
  playTone(392.0, 0.08, 0.0, 'triangle', 0.07); // G4
  playTone(523.25, 0.08, 0.09, 'triangle', 0.07); // C5
  playTone(659.25, 0.16, 0.18, 'square', 0.055); // E5
}
