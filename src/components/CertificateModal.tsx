import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { certifications, type Certification } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE } from './fx';
import { SeriesMark } from './Poster';

export default function CertificateModal({
  cert,
  onClose,
  onSwitch,
}: {
  cert: Certification;
  onClose: () => void;
  onSwitch: (cert: Certification) => void;
}) {
  useScrollLock(true);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [copiedId, setCopiedId] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const hasGallery = Boolean(cert.gallery && cert.gallery.length > 0);
  const totalImages = hasGallery ? cert.gallery!.length : 1;
  const currentImage = hasGallery ? cert.gallery![activeImageIndex].src : cert.image;
  const currentCaption = hasGallery ? cert.gallery![activeImageIndex].caption : '';
  const currentTag = hasGallery ? cert.gallery![activeImageIndex].tag : '';

  const nextImage = () => {
    if (!hasGallery) return;
    setActiveImageIndex((prev) => (prev + 1) % cert.gallery!.length);
  };

  const prevImage = () => {
    if (!hasGallery) return;
    setActiveImageIndex((prev) => (prev - 1 + cert.gallery!.length) % cert.gallery!.length);
  };

  useEffect(() => {
    closeBtnRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && hasGallery) nextImage();
      if (e.key === 'ArrowLeft' && hasGallery) prevImage();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, hasGallery]);

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    setCopiedId(false);
    setActiveImageIndex(0);
  }, [cert.id]);

  const copyCredentialId = () => {
    navigator.clipboard.writeText(cert.credentialId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2400);
  };

  const isWorkshop = cert.category === 'workshop';
  const isHackathon = cert.category === 'hackathon';
  const certItems = certifications.filter((c) => c.category === 'certificate');
  const hackathonItems = certifications.filter((c) => c.category === 'hackathon');
  const workshopItems = certifications.filter((c) => c.category === 'workshop');

  return (
    <motion.div
      className="fixed inset-0 z-[150] flex items-center justify-center overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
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

      {/* Scroller Container */}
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

          {/* TOP HEADER BRANDING */}
          <div className="border-b border-white/10 px-6 py-5 sm:px-10 sm:py-6">
            <div className="flex items-center gap-3">
              <SeriesMark className="text-xl" />
              <div className="h-6 w-px bg-white/20" />
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#e50914] sm:text-xs">
                  {isWorkshop
                    ? 'DHANUSH RAM J • TECHNICAL WORKSHOP RECORD'
                    : isHackathon
                    ? 'DHANUSH ORIGINAL • HACKATHON & CONTEST RECORD'
                    : 'DHANUSH ORIGINAL • VERIFIED CREDENTIAL'}
                </p>
                <h1 id="cert-modal-title" className="font-display text-lg font-bold tracking-wide text-white sm:text-2xl">
                  {cert.name}
                </h1>
              </div>
            </div>
          </div>

          {/* OFFICIAL CERTIFICATE / WORKSHOP IMAGE DISPLAY */}
          <div className="p-4 sm:p-8 md:p-10 space-y-8">
            <div className="relative overflow-hidden rounded-2xl border-2 border-white/10 bg-black/80 shadow-[0_0_60px_rgba(0,0,0,0.9)]">
              {/* Photo Display Frame */}
              <div className="relative flex min-h-[320px] sm:min-h-[440px] items-center justify-center p-3 sm:p-6 bg-gradient-to-b from-[#141414] to-[#0a0a0a]">
                <img
                  key={currentImage}
                  src={currentImage}
                  alt={currentCaption || cert.name}
                  className="max-h-[520px] w-auto max-w-full rounded-lg object-contain shadow-2xl ring-1 ring-white/10 transition duration-300"
                  loading="eager"
                />

                {/* Multi-Photo Navigation Controls */}
                {hasGallery && totalImages > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        prevImage();
                      }}
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-black/75 text-white backdrop-blur-md transition hover:bg-[#e50914] hover:scale-110 shadow-lg ring-1 ring-white/20"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        nextImage();
                      }}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-black/75 text-white backdrop-blur-md transition hover:bg-[#e50914] hover:scale-110 shadow-lg ring-1 ring-white/20"
                    >
                      ›
                    </button>
                    <div className="absolute top-3 right-3 rounded-full bg-black/80 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-white backdrop-blur-md ring-1 ring-white/20">
                      📸 {activeImageIndex + 1} / {totalImages} · {currentTag}
                    </div>
                  </>
                )}
              </div>

              {/* Caption if in gallery */}
              {currentCaption && (
                <div className="border-t border-white/10 bg-[#0f0f0f] px-5 py-3 text-center sm:text-left">
                  <p className="text-xs sm:text-sm font-medium text-bone/90 flex items-center gap-2 justify-center sm:justify-start">
                    <span className="text-[#00a4ef]">📷</span>
                    <span>{currentCaption}</span>
                  </p>
                </div>
              )}

              {/* Multi-photo Thumbnail Strip */}
              {hasGallery && (
                <div className="flex gap-2.5 overflow-x-auto border-t border-white/10 bg-[#161616] p-3 sm:px-5">
                  {cert.gallery!.map((item, idx) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      className={`group relative flex shrink-0 items-center gap-2 rounded-lg border p-1 transition ${
                        idx === activeImageIndex
                          ? 'border-[#e50914] bg-[#2a1114] ring-2 ring-[#e50914]/80'
                          : 'border-white/10 bg-black/50 hover:border-white/30'
                      }`}
                    >
                      <img
                        src={item.src}
                        alt={item.tag}
                        className="h-12 w-16 rounded object-cover"
                        loading="lazy"
                      />
                      <span className="hidden sm:inline-block pr-2 text-[10px] font-bold text-smoke group-hover:text-white">
                        {item.tag}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* Info ribbon below image */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#121212] px-5 py-3.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-wider"
                    style={{
                      backgroundColor: `${cert.badgeColor}22`,
                      color: cert.badgeColor,
                      border: `1px solid ${cert.badgeColor}55`,
                    }}
                  >
                    <span>
                      {isWorkshop
                        ? '🛠️ TECHNICAL WORKSHOP'
                        : isHackathon
                        ? '⚡ HACKATHON & CONTEST'
                        : '📜 VERIFIED CREDENTIAL'}
                    </span>
                  </span>
                  <span className="font-mono text-xs font-bold text-smoke">{cert.credentialId}</span>
                  <span className="text-xs text-smoke">· Issued {cert.issued}</span>
                </div>
                <a
                  href={currentImage}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-bone hover:text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
                >
                  <span>🔍</span> View Full Resolution Image ↗
                </a>
              </div>
            </div>

            {/* INSTITUTION & EVENT METADATA (IF APPLICABLE) */}
            {(cert.location || cert.event) && (
              <div className="rounded-xl border border-white/10 bg-gradient-to-r from-[#171f28] via-[#101720] to-[#121214] p-4 sm:p-5">
                <div className="grid gap-3 sm:grid-cols-2">
                  {cert.location && (
                    <div className="flex items-start gap-2.5">
                      <span className="text-lg">🏛️</span>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#00a4ef]">Host Institution</p>
                        <p className="text-xs sm:text-sm font-semibold text-white">{cert.location}</p>
                      </div>
                    </div>
                  )}
                  {cert.event && (
                    <div className="flex items-start gap-2.5">
                      <span className="text-lg">🎯</span>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#d9b46a]">Event / Fest</p>
                        <p className="text-xs sm:text-sm font-semibold text-white">{cert.event}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* CURRICULUM DETAILS & SKILLS */}
            <div className="space-y-6">
              <div>
                <h3 className="mb-2 font-display text-base font-bold tracking-wider text-white">
                  {isWorkshop
                    ? 'TECHNICAL WORKSHOP DETAILS'
                    : isHackathon
                    ? 'HACKATHON & COMPETITIVE SPRINT DETAILS'
                    : 'CREDENTIAL & CURRICULUM BREAKDOWN'}
                </h3>
                <p className="font-sans text-sm leading-relaxed text-[#ddd]">{cert.description}</p>
              </div>

              {/* Highlights bullets if present */}
              {cert.highlights && cert.highlights.length > 0 && (
                <div>
                  <h3 className="mb-2.5 font-display text-base font-bold tracking-wider text-white">
                    {isWorkshop
                      ? 'KEY WORKSHOP HIGHLIGHTS & TAKEAWAYS'
                      : isHackathon
                      ? 'HACKATHON HIGHLIGHTS & MILESTONES'
                      : 'KEY CURRICULUM HIGHLIGHTS'}
                  </h3>
                  <ul className="space-y-2">
                    {cert.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-[#ddd]">
                        <span className="mt-1 flex h-1.5 w-1.5 shrink-0 rounded-full bg-[#00a4ef]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h3 className="mb-2.5 font-display text-base font-bold tracking-wider text-white">
                  {isWorkshop
                    ? 'KEY FOCUS & HANDS-ON PRACTICES'
                    : isHackathon
                    ? 'COMPETITIVE STACK & SPRINT SKILLS'
                    : 'VERIFIED COMPETENCIES & SKILLS'}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/10 bg-[#252525] px-3.5 py-1.5 text-xs font-semibold text-[#eee]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={copyCredentialId}
                  className="flex items-center gap-2 rounded bg-white px-5 py-2.5 text-xs font-black uppercase tracking-wider text-black transition hover:bg-white/85"
                >
                  <span>{copiedId ? '✓' : '📋'}</span> {copiedId ? 'COPIED CREDENTIAL ID!' : 'COPY CREDENTIAL ID'}
                </button>

                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded border border-white/30 bg-[#252525] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:border-white hover:bg-[#333]"
                  >
                    <span>↗</span> {isWorkshop ? 'VIEW ON LINKEDIN' : 'VERIFY ON ISSUER PLATFORM'}
                  </a>
                )}

                <a
                  href={currentImage}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded border border-white/30 bg-[#1c1c1c] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-bone transition hover:border-white hover:bg-[#2a2a2a]"
                >
                  <span>🖼️</span> OPEN IMAGE
                </a>
              </div>
            </div>

            {/* SWITCH TO OTHER CERTIFICATES & WORKSHOPS */}
            <div className="mt-10 border-t border-white/10 pt-8 space-y-8">
              {/* Hackathons Section */}
              {hackathonItems.length > 0 && (
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-display text-sm font-bold tracking-wider text-white sm:text-base">
                      ⚡ HACKATHONS &amp; CONTESTS ({hackathonItems.length})
                    </h3>
                    <span className="text-xs text-smoke">Competitive hackathon &amp; symposium victories</span>
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {hackathonItems.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => onSwitch(c)}
                        className={`flex items-center gap-3 rounded-xl border p-2.5 text-left transition ${
                          c.id === cert.id
                            ? 'border-[#e50914] bg-[#221013] shadow-[0_0_20px_rgba(229,9,20,0.3)] ring-1 ring-[#e50914]'
                            : 'border-white/10 bg-[#141414] hover:border-white/25 hover:bg-[#1f1f1f]'
                        }`}
                      >
                        <img
                          src={c.image}
                          alt={c.name}
                          className="h-14 w-20 shrink-0 rounded object-cover ring-1 ring-white/10"
                          loading="lazy"
                        />
                        <div className="min-w-0 flex-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-violet-400">
                            {c.issuer}
                          </span>
                          <p className="truncate text-xs font-semibold text-white">{c.name}</p>
                          <p className="font-mono text-[10px] text-smoke">{c.issued}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Workshops Section (NIT Trichy) */}
              {workshopItems.length > 0 && (
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-display text-sm font-bold tracking-wider text-white sm:text-base">
                      🛠️ TECHNICAL WORKSHOP ({workshopItems.length})
                    </h3>
                    <span className="text-xs text-smoke">Hands-on industry engineering workshop</span>
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {workshopItems.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => onSwitch(c)}
                        className={`flex items-center gap-3 rounded-xl border p-2.5 text-left transition ${
                          c.id === cert.id
                            ? 'border-[#e50914] bg-[#221013] shadow-[0_0_20px_rgba(229,9,20,0.3)] ring-1 ring-[#e50914]'
                            : 'border-white/10 bg-[#141414] hover:border-white/25 hover:bg-[#1f1f1f]'
                        }`}
                      >
                        <img
                          src={c.image}
                          alt={c.name}
                          className="h-14 w-20 shrink-0 rounded object-cover ring-1 ring-white/10"
                          loading="lazy"
                        />
                        <div className="min-w-0 flex-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                            {c.issuer}
                          </span>
                          <p className="truncate text-xs font-semibold text-white">{c.name}</p>
                          <p className="font-mono text-[10px] text-smoke">{c.issued}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Certifications Section */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold tracking-wider text-white sm:text-base">
                    📜 LINKEDIN &amp; PROFESSIONAL CERTIFICATIONS ({certItems.length})
                  </h3>
                  <span className="text-xs text-smoke">Official verified credentials</span>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {certItems.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => onSwitch(c)}
                      className={`flex items-center gap-3 rounded-xl border p-2.5 text-left transition ${
                        c.id === cert.id
                          ? 'border-[#e50914] bg-[#221013] shadow-[0_0_20px_rgba(229,9,20,0.3)] ring-1 ring-[#e50914]'
                          : 'border-white/10 bg-[#141414] hover:border-white/25 hover:bg-[#1f1f1f]'
                      }`}
                    >
                      <img
                        src={c.image}
                        alt={c.name}
                        className="h-14 w-20 shrink-0 rounded object-cover ring-1 ring-white/10"
                        loading="lazy"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#e50914]">
                          {c.issuer}
                        </span>
                        <p className="truncate text-xs font-semibold text-white">{c.name}</p>
                        <p className="font-mono text-[10px] text-smoke">{c.credentialId}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
