import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { education, type EducationItem } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE } from './fx';

export default function EducationModal({
  item,
  onClose,
  onSwitch,
}: {
  item: EducationItem;
  onClose: () => void;
  onSwitch?: (item: EducationItem) => void;
}) {
  useScrollLock(true);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    closeBtnRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [item.id]);

  const otherInstitutions = education.filter((e) => e.id !== item.id);

  return (
    <motion.div
      className="fixed inset-0 z-[150] flex items-center justify-center overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="education-modal-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Dark backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/85 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Scroller */}
      <div
        ref={scrollerRef}
        data-lenis-prevent
        className="absolute inset-0 overflow-y-auto overscroll-contain px-2 py-4 sm:px-6 sm:py-8 md:px-12 md:py-10"
        onClick={onClose}
      >
        <motion.div
          className="relative mx-auto w-full max-w-4xl overflow-hidden rounded-xl bg-[#181818] text-white shadow-[0_0_90px_rgba(0,0,0,0.95)] ring-1 ring-white/10"
          onClick={(e) => e.stopPropagation()}
          initial={{ scale: 0.95, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 30 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          {/* Close button */}
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-[#181818]/80 text-white backdrop-blur-md transition hover:bg-white hover:text-black focus:outline-none focus:ring-2 focus:ring-white sm:right-6 sm:top-6"
          >
            <span className="text-lg font-bold leading-none">✕</span>
          </button>

          {/* CAMPUS PHOTO BILLBOARD */}
          <div className="relative h-[45vh] min-h-[300px] max-h-[460px] w-full overflow-hidden bg-black sm:h-[50vh]">
            <img
              src={item.image}
              alt={`${item.school} Campus Photo`}
              className="h-full w-full object-cover object-center filter brightness-[0.95]"
            />

            {/* Gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#181818]/85 via-transparent to-transparent" />

            {/* Header Content */}
            <div className="absolute bottom-6 left-6 right-6 z-10 sm:bottom-8 sm:left-10 sm:right-10">
              <div className="mb-2 flex items-center gap-2">
                <span className="rounded bg-[#e50914] px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                  {item.badge}
                </span>
                <span className="text-xs font-semibold text-mist">{item.place}</span>
              </div>

              <h1 id="education-modal-title" className="font-display text-2xl font-black uppercase tracking-wide text-white drop-shadow-md sm:text-4xl md:text-5xl">
                {item.school}
              </h1>
              <p className="mt-1 font-sans text-xs text-[#a3a3a3] sm:text-sm">{item.subtitle}</p>
            </div>
          </div>

          {/* DETAILS SECTION */}
          <div className="px-6 py-8 sm:px-10 sm:py-10">
            {/* Metadata row */}
            <div className="mb-6 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              <span className="font-bold text-[#46d369]">{item.score}</span>
              <span className="text-[#a3a3a3]">{item.period}</span>
              <span className="rounded border border-white/40 px-2 py-0.5 text-[10px] font-bold text-white">
                {item.degree}
              </span>
              <span className="rounded border border-white/30 px-2 py-0.5 text-[10px] font-bold text-white">
                VERIFIED ACADEMIC DOSSIER
              </span>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <p className="font-sans text-sm leading-relaxed text-[#e5e5e5] sm:text-base">
                {item.description}
              </p>
            </div>

            {/* Featured Trophy / Award Section (e.g. INFRONIX '26 1st Place Trophy for PSNA) */}
            {item.awardPhoto && (
              <div className="mt-8 overflow-hidden rounded-xl border border-[#d9b46a]/40 bg-gradient-to-br from-[#240a10] via-[#141214] to-[#0c0c0e] shadow-[0_0_50px_rgba(217,180,106,0.12)] ring-1 ring-[#d9b46a]/20">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d9b46a]/20 bg-[#d9b46a]/10 px-5 py-3">
                  <div className="flex items-center gap-2">
                    <span className="text-base">🏆</span>
                    <span className="text-[11px] font-black uppercase tracking-widest text-[#d9b46a]">
                      COLLEGIATE SPOTLIGHT • 1ST PLACE &amp; TROPHY VICTORY
                    </span>
                  </div>
                  <span className="rounded bg-[#e50914] px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-white">
                    INFRONIX-2K26 · PSNA CET
                  </span>
                </div>
                <div className="grid gap-6 p-5 sm:grid-cols-[minmax(0,180px)_minmax(0,1fr)] md:grid-cols-[minmax(0,220px)_minmax(0,1fr)] items-center">
                  <div className="relative aspect-[3/4] max-h-[320px] overflow-hidden rounded-lg bg-black ring-1 ring-white/10 mx-auto w-full group">
                    <img
                      src={item.awardPhoto}
                      alt={item.awardTitle || 'Stage Trophy Presentation'}
                      className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <span className="absolute bottom-2 left-2 right-2 rounded bg-black/85 px-2 py-1 text-[9px] font-bold text-[#d9b46a] text-center backdrop-blur-sm">
                      🏆 On-Stage Trophy Ceremony
                    </span>
                  </div>
                  <div className="space-y-3">
                    <span className="inline-block rounded-full border border-[#d9b46a]/40 bg-[#d9b46a]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#d9b46a]">
                      Design Arena Champion
                    </span>
                    <h4 className="font-display text-xl font-bold text-white sm:text-2xl">
                      {item.awardTitle}
                    </h4>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#ddd]">
                      {item.awardDetail}
                    </p>
                    <div className="rounded-lg border border-white/10 bg-black/40 p-3 space-y-1.5 text-xs text-smoke">
                      <p className="flex items-center gap-2 text-white">
                        <span className="text-amber-400">🏅</span>
                        <span>Honored on stage by IT Dept Faculty &amp; HOD Dr. A. Vincent Antony Kumar</span>
                      </p>
                      <p className="flex items-center gap-2 text-white">
                        <span className="text-[#00c4cc]">🏛️</span>
                        <span>Department of Information Technology, PSNA CET</span>
                      </p>
                    </div>
                    {item.awardCertificate && (
                      <div className="pt-2">
                        <a
                          href={item.awardCertificate}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded bg-[#e50914] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#b80710] shadow-md"
                        >
                          <span>📜</span> View Official Certificate of Achievement ↗
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Highlights Grid */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <h3 className="mb-4 font-display text-base font-bold tracking-wider text-white sm:text-lg">
                ACADEMIC MILESTONES &amp; HIGHLIGHTS
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {item.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-3 rounded-lg border border-white/5 bg-[#141414] p-3.5">
                    <span className="mt-0.5 text-sm text-[#e50914]">✦</span>
                    <span className="text-xs leading-relaxed text-[#ddd] sm:text-sm">{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Curriculum & Focus Subjects */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <h3 className="mb-3 font-display text-base font-bold tracking-wider text-white sm:text-lg">
                CURRICULUM &amp; TECHNICAL LABORATORIES
              </h3>
              <div className="flex flex-wrap gap-2">
                {item.keyCourses.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-white/10 bg-[#252525] px-3.5 py-1.5 text-xs font-semibold text-[#eee]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Other Institution Switcher (Netflix style "More Like This") */}
            {otherInstitutions.length > 0 && onSwitch && (
              <div className="mt-10 border-t border-white/10 pt-8">
                <h3 className="mb-4 font-display text-base font-bold tracking-wider text-white sm:text-lg">
                  OTHER ACADEMIC CHAPTERS
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {otherInstitutions.map((other) => (
                    <button
                      key={other.id}
                      type="button"
                      onClick={() => onSwitch(other)}
                      className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#121212] text-left transition hover:border-white/30 hover:bg-[#1a1a1a]"
                    >
                      <div className="relative aspect-video w-full overflow-hidden bg-black">
                        <img
                          src={other.image}
                          alt={other.school}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                        <span className="absolute bottom-2 left-2 rounded bg-[#e50914] px-1.5 py-0.5 text-[9px] font-bold text-white">
                          {other.badge}
                        </span>
                      </div>
                      <div className="p-4">
                        <h4 className="font-display text-base text-white group-hover:text-[#e50914]">
                          {other.school}
                        </h4>
                        <p className="mt-1 text-xs text-[#a3a3a3]">{other.degree}</p>
                        <p className="mt-0.5 text-[11px] font-semibold text-[#46d369]">{other.score}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
