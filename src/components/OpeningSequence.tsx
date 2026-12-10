import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { useReducedMotionPref } from '../hooks/useMedia';
import { playTaDum } from '../utils/audio';
import { EASE, Magnetic } from './fx';

/**
 * Play authentic Netflix-style "Ta-dum" audio via Web Audio API.
 * Synthesizes deep dual-percussion bass impacts and shimmering harmonic swell.
 */
function playNetflixTadum() {
  try {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;

    // Bass hit 1: Initial transient "Ta"
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(85, now);
    osc1.frequency.exponentialRampToValueAtTime(32, now + 0.35);
    gain1.gain.setValueAtTime(0.65, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.45);

    // Deep sub-hit 2: Heavy resonant "DUM"
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(110, now + 0.22);
    osc2.frequency.exponentialRampToValueAtTime(38, now + 1.5);
    gain2.gain.setValueAtTime(0.001, now);
    gain2.gain.setValueAtTime(0.85, now + 0.22);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 1.9);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.22);
    osc2.stop(now + 1.9);

    // Shimmering harmonic chord tail (Ethereal cinematic reverb aura)
    [220, 277.18, 329.63, 440, 659.25].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + 0.25);
      osc.frequency.linearRampToValueAtTime(freq * 1.015, now + 2.2);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.setValueAtTime(0.06 / (idx + 1), now + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + 0.25);
      osc.stop(now + 2.4);
    });
  } catch {
    // Autoplay or audio context permission restricted
  }
}

function triggerAudio() {
  try {
    playTaDum();
  } catch {
    playNetflixTadum();
  }
}

/**
 * Authentic Netflix-style cinematic introduction:
 * 1. Black screen → Studio card ("A DHANUSH ORIGINAL")
 * 2. Signature Netflix Red initial letter "D" + "Ta-dum" boom + Light ribbons
 * 3. Transition: "D" resolves into the full wordmark "DHANUSH" in pure cinema WHITE
 * 4. Subtitle: "THE SERIES"
 * 5. Portrait reveal in the background (White "DHANUSH" glides up to crown the frame)
 * 6. Role & competencies
 * 7. "▶ PLAY" magnetic button
 */
const TIMELINE = [
  { at: 200, beat: 1 },  // A DHANUSH ORIGINAL studio card
  { at: 1800, beat: 2 }, // Iconic Netflix Red "D" reveal + Ta-dum sound + Light ribbons
  { at: 3400, beat: 3 }, // Transformation to "DHANUSH" in pure WHITE
  { at: 4600, beat: 4 }, // "THE SERIES" subtitle
  { at: 5400, beat: 5 }, // Portrait cinematic reveal (Title glides smoothly up)
  { at: 6200, beat: 6 }, // Role & competencies
  { at: 6900, beat: 7 }, // Play button & letterbox retraction
];

export default function OpeningSequence({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotionPref();
  const [beat, setBeat] = useState(reduced ? 7 : 0);
  const soundPlayedRef = useRef(false);

  // Trigger audio at beat 2
  useEffect(() => {
    if (beat >= 2 && !soundPlayedRef.current) {
      soundPlayedRef.current = true;
      triggerAudio();
    }
  }, [beat]);

  useEffect(() => {
    if (reduced) return;
    const timers = TIMELINE.map(({ at, beat }) => window.setTimeout(() => setBeat(beat), at));
    return () => timers.forEach(clearTimeout);
  }, [reduced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') onDone();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onDone]);

  // Ribbon beam colors for authentic Netflix intro light dispersion
  const ribbonGradients = [
    'from-red-600 via-rose-500 to-transparent',
    'from-red-500 via-purple-500 to-transparent',
    'from-amber-400 via-red-500 to-transparent',
    'from-blue-500 via-cyan-400 to-transparent',
    'from-rose-500 via-pink-500 to-transparent',
    'from-red-600 via-orange-500 to-transparent',
  ];

  return (
    <motion.div
      className="fixed inset-0 z-[120] overflow-hidden bg-black select-none"
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(16px)' }}
      transition={{ duration: 0.9, ease: EASE }}
      role="dialog"
      aria-label="Opening titles"
      onClick={() => {
        // User interaction allows Web Audio context playback if blocked initially
        if (!soundPlayedRef.current) {
          soundPlayedRef.current = true;
          triggerAudio();
        }
      }}
    >
      {/* Letterbox cinematic bars */}
      <motion.div
        className="absolute inset-x-0 top-0 z-30 h-[7vh] bg-black shadow-lg"
        initial={{ y: 0 }}
        animate={{ y: beat >= 7 ? '-100%' : 0 }}
        transition={{ duration: 1.2, ease: EASE }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 z-30 h-[7vh] bg-black shadow-lg"
        initial={{ y: 0 }}
        animate={{ y: beat >= 7 ? '100%' : 0 }}
        transition={{ duration: 1.2, ease: EASE }}
      />

      {/* Netflix ambient radial aura & lens glow */}
      <motion.div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(229,9,20,0.32) 0%, rgba(120,5,15,0.18) 45%, transparent 75%)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: beat >= 2 ? [0, 1, 0.7, 0.95] : 0 }}
        transition={{ duration: 1.2 }}
      />

      {/* Vertical light ribbons radiating across the screen (Signature Netflix intro effect) */}
      <AnimatePresence>
        {(beat === 2 || beat === 3) && (
          <motion.div
            key="ribbons"
            className="absolute inset-0 z-[5] pointer-events-none flex items-center justify-around overflow-hidden opacity-75"
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: [0, 0.95, 0.6, 0], scaleY: [0.1, 1.4, 1.8, 2.2] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {ribbonGradients.map((g, i) => (
              <div
                key={i}
                className={`h-full w-[2px] sm:w-[4px] bg-gradient-to-b ${g} blur-[2px] sm:blur-[3px]`}
                style={{
                  transform: `translateX(${(i - 2.5) * 40}px) scaleY(${1 + (i % 3) * 0.4})`,
                  animationDelay: `${i * 0.08}s`,
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Beat 1: Studio Card (A DHANUSH ORIGINAL) */}
      <AnimatePresence>
        {beat === 1 && (
          <motion.div
            key="studio"
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: 'blur(8px)' }}
            transition={{ duration: 0.5 }}
          >
            <motion.p
              className="font-sans text-xs sm:text-sm font-bold tracking-[0.4em] sm:tracking-[0.65em] text-[#e50914] uppercase drop-shadow-[0_0_20px_rgba(229,9,20,0.8)]"
              initial={{ letterSpacing: '0.2em', opacity: 0, scale: 0.95 }}
              animate={{ letterSpacing: '0.65em', opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, ease: EASE }}
            >
              {profile.originalLabel}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Beat 2: Iconic Netflix Red "D" Reveal */}
      <AnimatePresence>
        {beat === 2 && (
          <motion.div
            key="netflix-d-initial"
            className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center pointer-events-none"
            initial={{ opacity: 0, scale: 2.4, filter: 'blur(30px)' }}
            animate={{ opacity: 1, scale: [2.4, 0.96, 1], filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.9, filter: 'blur(16px)' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Anamorphic horizontal red laser flare */}
            <motion.div
              className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#ff2d3d] to-transparent blur-[1px] pointer-events-none"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: [0, 1, 0.7, 0], scaleX: [0, 1.4, 2] }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />

            <div className="relative">
              <span
                className="font-display font-black tracking-wider uppercase leading-none select-none inline-block drop-shadow-[0_0_60px_rgba(229,9,20,0.95)]"
                style={{
                  fontSize: 'clamp(6.5rem, 26vw, 19rem)',
                  textShadow:
                    '0 0 25px rgba(229,9,20,0.95), 0 0 65px rgba(229,9,20,0.75), 0 0 120px rgba(184,29,36,0.6)',
                  background:
                    'linear-gradient(180deg, #ff2d3d 0%, #e50914 45%, #a8050e 85%, #4a0206 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {profile.firstName[0]}
              </span>

              {/* Subtle authentic Netflix curved bottom arch mask */}
              <div
                className="absolute inset-x-0 bottom-0 h-4 sm:h-6 pointer-events-none bg-black"
                style={{
                  borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
                  transform: 'scaleY(0.7) translateY(40%)',
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Portrait reveal in background */}
      <motion.div
        className="absolute inset-x-0 bottom-0 z-0 mx-auto flex h-[68vh] max-w-[900px] items-end justify-center pointer-events-none"
        initial={{ opacity: 0, scale: 1.15, filter: 'blur(20px) brightness(0.2)' }}
        animate={beat >= 5 ? { opacity: 1, scale: 1, filter: 'blur(0px) brightness(1)' } : {}}
        transition={{ duration: 1.6, ease: EASE }}
      >
        <img
          src={profile.portrait.src}
          srcSet={profile.portrait.srcSet}
          sizes="(max-width: 768px) 100vw, 900px"
          alt={profile.portrait.alt}
          className="h-full w-auto max-w-none object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_55%,transparent_98%)]"
        />
      </motion.div>
      <div aria-hidden className="absolute inset-0 z-[1] bg-[radial-gradient(70%_60%_at_50%_40%,transparent_30%,rgba(0,0,0,0.85)_100%)] pointer-events-none" />

      {/* Beat 3+: Iconic Curved NETFLIX-Style "DHANUSH" in pure cinema WHITE */}
      {beat >= 3 && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center pointer-events-none">
          {/* Subtle horizontal white light streak on entry */}
          <AnimatePresence>
            {beat === 3 && (
              <motion.div
                key="white-streak"
                className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent blur-[1px] pointer-events-none"
                initial={{ opacity: 0, scaleX: 0.1 }}
                animate={{ opacity: [0, 1, 0], scaleX: [0.1, 1.8, 2.6] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            )}
          </AnimatePresence>

          {/* Netflix Curved Arch Typography - DHANUSH in Pure WHITE */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 1.15, filter: 'blur(20px)' }}
            animate={{
              opacity: 1,
              scale: beat >= 5 ? 0.72 : 1,
              filter: 'blur(0px)',
              y: beat >= 5 ? '-28vh' : '0vh',
            }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative">
              <h1
                className="font-display font-black tracking-wider uppercase leading-none text-white select-none drop-shadow-[0_0_50px_rgba(255,255,255,0.7)]"
                style={{
                  fontSize: 'clamp(4.2rem, 18vw, 13.5rem)',
                  color: '#FFFFFF',
                  textShadow:
                    '0 0 20px rgba(255,255,255,0.9), 0 0 50px rgba(255,255,255,0.5), 0 0 90px rgba(255,255,255,0.25), 0 0 120px rgba(229,9,20,0.3)',
                  background:
                    'linear-gradient(180deg, #ffffff 0%, #ffffff 65%, #f2efe9 85%, #ded9cf 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {profile.firstName}
              </h1>

              {/* Authentic Netflix curved bottom arch mask */}
              <div
                className="absolute inset-x-0 bottom-0 h-4 sm:h-6 pointer-events-none bg-black"
                style={{
                  borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
                  transform: 'scaleY(0.7) translateY(40%)',
                }}
              />
            </div>
          </motion.div>

          {/* Subtitle: "THE SERIES" in signature letterspacing */}
          <motion.p
            className="font-sans text-xs sm:text-base font-extrabold uppercase text-[#ff3d5a] tracking-[0.55em] sm:tracking-[0.8em] drop-shadow-[0_2px_15px_rgba(229,9,20,0.9)]"
            initial={{ opacity: 0, letterSpacing: '1.6em' }}
            animate={
              beat >= 4
                ? {
                    opacity: 1,
                    letterSpacing: '0.7em',
                    y: beat >= 5 ? '-28vh' : '0vh',
                  }
                : {}
            }
            transition={{ duration: 1.1, ease: EASE }}
          >
            {profile.seriesTag}
          </motion.p>
        </div>
      )}

      {/* Role + Play action buttons */}
      <div className="absolute inset-x-0 bottom-[9vh] z-20 flex flex-col items-center gap-6 px-4 text-center">
        <motion.p
          className="font-sans text-[11px] sm:text-sm font-semibold uppercase tracking-[0.22em] sm:tracking-[0.4em] text-bone/90"
          initial={{ opacity: 0, y: 14 }}
          animate={beat >= 6 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
        >
          {profile.tagline.join('  •  ')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={beat >= 7 ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <Magnetic>
            <button
              type="button"
              data-cursor="play"
              onClick={onDone}
              tabIndex={beat >= 7 ? 0 : -1}
              className="group flex items-center gap-3 rounded-full bg-white px-9 py-4 font-sans text-base font-black tracking-wider text-black shadow-[0_0_60px_rgba(229,9,20,0.6)] transition hover:bg-[#e50914] hover:text-white hover:scale-105"
            >
              <span className="text-lg transition-transform group-hover:scale-125">▶</span> PLAY
            </button>
          </Magnetic>
        </motion.div>
      </div>

      {/* Skip button */}
      <button
        type="button"
        onClick={onDone}
        className="absolute right-4 top-[calc(7vh+12px)] z-40 rounded-full border border-white/20 bg-black/50 px-4 py-2 font-sans text-[11px] font-semibold tracking-[0.2em] text-mist backdrop-blur-md transition hover:border-white/60 hover:text-bone hover:bg-black/80"
      >
        SKIP INTRO ✕
      </button>
    </motion.div>
  );
}
