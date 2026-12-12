import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { projects, type Project } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE, Magnetic } from './fx';
import { ProjectArt } from './Poster';

const block = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: EASE } },
};

export default function ProjectModal({ project, onClose, onSwitch }: { project: Project; onClose: () => void; onSwitch: (p: Project) => void }) {
  useScrollLock(true);
  const scroller = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
    setActivePhotoIndex(0);
  }, [project.id]);

  const more = projects.filter((p) => p.id !== project.id);
  const gallery = project.gallery ?? [];
  const currentPhoto = gallery[activePhotoIndex];

  return (
    <motion.div className="fixed inset-0 z-[140]" role="dialog" aria-modal="true" aria-labelledby={`title-${project.id}-modal`}>
      <motion.div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <div ref={scroller} data-lenis-prevent className="absolute inset-0 overflow-y-auto overscroll-contain" onClick={onClose}>
        <motion.div
          className="relative mx-auto min-h-full max-w-5xl bg-ink-2 shadow-2xl sm:my-10 sm:min-h-0 sm:rounded-2xl"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: 30, transition: { duration: 0.3 } }}
        >
          {/* billboard */}
          <div className="relative h-[52vh] min-h-[340px] overflow-hidden sm:rounded-t-2xl">
            <motion.div layoutId={`art-${project.id}`} className="absolute inset-0" transition={{ duration: 0.7, ease: EASE }}>
              <ProjectArt project={project} />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/30 to-transparent" />
            <button
              ref={closeBtn}
              type="button"
              onClick={onClose}
              data-cursor="close"
              aria-label="Close project"
              className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-lg text-bone backdrop-blur transition hover:bg-black"
            >
              ✕
            </button>
            <div className="absolute inset-x-0 bottom-0 px-5 pb-6 sm:px-10">
              <motion.p className="mb-2 flex items-center gap-2 text-[11px] font-bold tracking-[0.34em] text-bone/80" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                <span className="font-display text-xl tracking-normal text-crimson-2">S</span> ORIGINAL
              </motion.p>
              <motion.h2
                id={`title-${project.id}-modal`}
                layoutId={`title-${project.id}`}
                className="font-display text-[clamp(2.8rem,8vw,6rem)] leading-[0.86] tracking-wide text-bone"
                transition={{ duration: 0.7, ease: EASE }}
              >
                {project.title}
              </motion.h2>
            </div>
          </div>

          <motion.div className="px-5 pb-12 sm:px-10" initial="hidden" animate="show" transition={{ staggerChildren: 0.08, delayChildren: 0.25 }}>
            <motion.div variants={block} className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-mist">
              <span className="font-semibold text-[#46e3a8]">{project.year}</span>
              <span className="h-1 w-1 rounded-full bg-smoke" />
              <span>{project.genre}</span>
            </motion.div>

            <motion.p variants={block} className="mt-4 max-w-3xl text-lg leading-relaxed text-bone sm:text-xl">
              {project.logline}
            </motion.p>

            {(project.github || project.liveUrl) && (
              <motion.div variants={block} className="mt-6 flex flex-wrap gap-3">
                {project.github && (
                  <Magnetic>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="link"
                      className="flex min-h-12 items-center gap-2 rounded-md bg-bone px-6 text-[15px] font-bold text-ink transition hover:bg-white"
                    >
                      GitHub ↗
                    </a>
                  </Magnetic>
                )}
                {project.liveUrl && (
                  <Magnetic>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="link"
                      className="flex min-h-12 items-center gap-2 rounded-md border border-[#34d399]/50 bg-[#34d399]/15 px-6 text-[15px] font-bold text-[#6ee7b7] transition hover:bg-[#34d399]/30"
                    >
                      Live Demo ↗
                    </a>
                  </Magnetic>
                )}
              </motion.div>
            )}

            {/* impact */}
            <motion.section variants={block} className="mt-12">
              <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Result / Impact</h3>
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-3 lg:grid-cols-5">
                {project.metrics.map((m, i) => (
                  <motion.div
                    key={m.label}
                    className="bg-ink p-4 sm:p-5"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.07, duration: 0.5, ease: EASE }}
                  >
                    <p className="font-display text-4xl leading-none text-bone sm:text-5xl" style={{ color: i === 0 ? project.palette.accent : undefined }}>
                      {m.value}
                    </p>
                    <p className="mt-2 text-xs leading-snug text-mist">{m.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            <div className="mt-12 grid gap-10 lg:grid-cols-[3fr_2fr]">
              <motion.section variants={block}>
                <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">My Contribution</h3>
                <ul className="space-y-4">
                  {project.build.map((b) => (
                    <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-bone/85">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: project.palette.accent }} />
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.section>
              <div className="space-y-10">
                <motion.section variants={block}>
                  <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Tech Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((t) => (
                      <span key={t} className="glass rounded-full px-3 py-1.5 text-sm font-medium text-bone">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.section>
                <motion.section variants={block}>
                  <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Key Features</h3>
                  <ul className="space-y-2.5">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-bone/85">
                        <span className="text-crimson-2">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.section>
              </div>
            </div>

            {/* HACKATHON SPOTLIGHT & PHOTO GALLERY */}
            {project.hackathon && (
              <motion.section variants={block} className="mt-14 rounded-2xl border border-white/15 bg-gradient-to-b from-[#181324] to-[#0d0a14] p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7928ca]/50 bg-[#7928ca]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#d4a8ff]">
                      <span>⚡</span> 24-Hour Hackathon Build
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-wide text-white sm:text-3xl">
                      {project.hackathon.name}
                    </h3>
                  </div>
                  <div className="rounded-lg bg-white/5 px-3.5 py-2 text-right">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#a3a3a3]">Dates</p>
                    <p className="text-xs font-semibold text-white">{project.hackathon.dates}</p>
                  </div>
                </div>

                {/* Event Metadata Grid */}
                <div className="mt-5 grid gap-3 sm:grid-cols-3 text-xs">
                  <div className="rounded-xl bg-black/40 p-3.5 ring-1 ring-white/10">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#7928ca]">Venue &amp; Campus</p>
                    <p className="mt-1 font-semibold text-white">{project.hackathon.college}</p>
                  </div>
                  <div className="rounded-xl bg-black/40 p-3.5 ring-1 ring-white/10">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#4cc9ff]">Team Representation</p>
                    <p className="mt-1 font-semibold text-white">Team &ldquo;{project.hackathon.team}&rdquo; (Dhanush Ram)</p>
                  </div>
                  <div className="rounded-xl bg-black/40 p-3.5 ring-1 ring-white/10">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#46e3a8]">Organizers &amp; Partners</p>
                    <p className="mt-1 font-semibold text-white">{project.hackathon.organizedBy}</p>
                  </div>
                </div>

                {/* Interactive Gallery */}
                {gallery.length > 0 && currentPhoto && (
                  <div className="mt-6">
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a3a3a3]">
                        EVENT GALLERY &bull; {activePhotoIndex + 1} OF {gallery.length}
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setActivePhotoIndex((prev) => (prev - 1 + gallery.length) % gallery.length)}
                          aria-label="Previous photo"
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white transition hover:bg-white hover:text-black"
                        >
                          ‹
                        </button>
                        <button
                          type="button"
                          onClick={() => setActivePhotoIndex((prev) => (prev + 1) % gallery.length)}
                          aria-label="Next photo"
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white transition hover:bg-white hover:text-black"
                        >
                          ›
                        </button>
                      </div>
                    </div>

                    {/* Main Featured Photo */}
                    <div className="relative aspect-[16/10] max-h-[460px] w-full overflow-hidden rounded-xl bg-black ring-1 ring-white/10">
                      <img
                        key={currentPhoto.src}
                        src={currentPhoto.src}
                        alt={currentPhoto.caption}
                        className="h-full w-full object-contain object-center transition-all duration-300"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent p-4 sm:p-5">
                        <span className="rounded bg-[#7928ca]/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white">
                          {currentPhoto.tag}
                        </span>
                        <p className="mt-1.5 text-xs text-white/90 sm:text-sm">
                          {currentPhoto.caption}
                        </p>
                      </div>
                    </div>

                    {/* Thumbnail Strip */}
                    <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
                      {gallery.map((item, idx) => {
                        const active = idx === activePhotoIndex;
                        return (
                          <button
                            key={item.src}
                            type="button"
                            onClick={() => setActivePhotoIndex(idx)}
                            className={`relative aspect-[16/10] w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                              active ? 'border-[#7928ca] ring-2 ring-[#7928ca]/50' : 'border-white/20 opacity-60 hover:opacity-100'
                            }`}
                          >
                            <img src={item.src} alt={item.tag} className="h-full w-full object-cover" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </motion.section>
            )}

            {/* more like this */}
            <motion.section variants={block} className="mt-14 border-t border-white/10 pt-8">
              <h3 className="mb-4 font-sans text-lg font-semibold text-bone">More Originals</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {more.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    data-cursor="view"
                    onClick={() => onSwitch(p)}
                    className="group relative aspect-video overflow-hidden rounded-xl text-left ring-1 ring-white/10 transition hover:ring-white/30"
                  >
                    <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                      <ProjectArt project={p} />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-mist">{p.genre}</p>
                      <p className="font-display text-3xl leading-none tracking-wide text-bone">{p.title}</p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.section>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
