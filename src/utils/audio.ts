// Netflix-inspired Audio Engine using Web Audio API
// Synthesizes authentic Netflix "Ta-dum" and UI feedback without external audio files.

let audioCtx: AudioContext | null = null;
let isMuted = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function toggleMute(): boolean {
  isMuted = !isMuted;
  return isMuted;
}

export function getMuteState(): boolean {
  return isMuted;
}

/**
 * Iconic Netflix "TA-DUM" Sound Synthesizer
 * Layer 1: Heavy sub-bass percussive punch (30-65Hz)
 * Layer 2: Resonant cinematic metal/anvil harmonic transient
 * Layer 3: Warm cello/orchestral sustained overtone with exponential decay
 */
export function playTaDum(): void {
  if (isMuted) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Master gain
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.75, now);
    master.connect(ctx.destination);

    // --- BEAT 1: "TA" (Sharp lower-register hit at t = 0) ---
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(95, now);
    osc1.frequency.exponentialRampToValueAtTime(38, now + 0.35);
    gain1.gain.setValueAtTime(0.85, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    osc1.connect(gain1);
    gain1.connect(master);
    osc1.start(now);
    osc1.stop(now + 0.5);

    // --- BEAT 2: "DUM" (The massive iconic orchestral boom at t = 0.28s) ---
    const t2 = now + 0.28;

    // Sub-bass rumble
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(75, t2);
    subOsc.frequency.exponentialRampToValueAtTime(32, t2 + 1.2);
    subGain.gain.setValueAtTime(0.95, t2);
    subGain.gain.exponentialRampToValueAtTime(0.001, t2 + 1.8);
    subOsc.connect(subGain);
    subGain.connect(master);
    subOsc.start(t2);
    subOsc.stop(t2 + 1.9);

    // Harmonic Rich Chord (D minor feel: D2=73.4Hz, A2=110Hz, D3=146.8Hz, F3=174.6Hz, A3=220Hz)
    const freqs = [73.4, 110.0, 146.8, 174.6, 220.0];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, t2);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, t2);
      filter.frequency.exponentialRampToValueAtTime(180, t2 + 2.2);

      const amp = 0.35 / (idx + 1);
      gain.gain.setValueAtTime(0.001, t2);
      gain.gain.linearRampToValueAtTime(amp, t2 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, t2 + 2.6);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(master);

      osc.start(t2);
      osc.stop(t2 + 2.8);
    });

    // Atmospheric Shimmer / Vinyl warmth
    const bufferSize = ctx.sampleRate * 1.5;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.05;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(1200, t2);
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.2, t2);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, t2 + 1.4);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(master);
    noise.start(t2);
    noise.stop(t2 + 1.5);
  } catch {
    // Graceful fallback if Web Audio is blocked or unsupported
  }
}

/**
 * Snappy UI click tone
 */
export function playClickSound(): void {
  if (isMuted) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  } catch {
    // Ignore
  }
}
