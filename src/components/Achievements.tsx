import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { achievements, certifications, type Certification } from '../data/portfolio';
import { EASE, SectionHeading, Tilt } from './fx';
import { RailButtons } from './Rail';

function Laurel({ side }: { side: 'l' | 'r' }) {
  return (
    <svg viewBox="0 0 30 64" className={`h-14 w-auto text-[#d9b46a] ${side === 'r' ? '-scale-x-100' : ''}`} aria-hidden>
      <path d="M26 62C10 52 4 36 8 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      {[10, 18, 26, 34, 42, 50].map((y, i) => (
        <ellipse key={y} cx={i < 2 ? 9 : 8 + i * 1.6} cy={y} rx="5" ry="2.2" fill="currentColor" opacity="0.85" transform={`rotate(-40 ${8 + i * 1.6} ${y})`} />
      ))}
    </svg>
  );
}

export default function Achievements({ onOpenCert }: { onOpenCert?: (cert: Certification) => void }) {
  const rail = useRef<HTMLDivElement>(null);
  const [folder, setFolder] = useState<'all' | 'certificate' | 'hackathon' | 'workshop'>('all');
  const [viewMode, setViewMode] = useState<'rail' | 'grid'>('rail');

  const filtered = certifications.filter((c) => (folder === 'all' ? true : c.category === folder));
  const certCount = certifications.filter((c) => c.category === 'certificate').length;
  const hackathonCount = certifications.filter((c) => c.category === 'hackathon').length;
  const workshopCount = certifications.filter((c) => c.category === 'workshop').length;

  return (
    <>
      <SectionHeading kicker="Awards season" title="Top Moments" />

      <div className="gutter grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 [perspective:1400px]">
        {achievements.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 50, rotateX: 18 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
          >
            <Tilt max={8} className="group h-full rounded-2xl">
              <article
                onClick={() => {
                  if (a.certId) {
                    const c = certifications.find((item) => item.id === a.certId);
                    if (c) onOpenCert?.(c);
                  }
                }}
                className={`relative flex h-full min-h-[340px] flex-col items-center overflow-hidden rounded-2xl bg-[radial-gradient(120%_80%_at_50%_0%,#2a1f10,#0d0b08_60%,#07070a)] px-5 pb-6 pt-8 text-center ring-1 ring-[#d9b46a]/20 transition duration-500 group-hover:ring-[#d9b46a]/60 ${
                  a.certId ? 'cursor-pointer' : ''
                }`}
              >
                <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d9b46a]/70 to-transparent" />
                <div aria-hidden className="absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[#d9b46a]/10 blur-3xl transition duration-700 group-hover:bg-[#d9b46a]/25" />
                <div className="relative flex items-center gap-1">
                  <Laurel side="l" />
                  <div className="px-1">
                    <p className="text-[9px] font-bold uppercase leading-tight tracking-[0.24em] text-[#d9b46a]">{a.laurel}</p>
                  </div>
                  <Laurel side="r" />
                </div>
                <h3 className="relative mt-6 font-display text-[2.1rem] leading-[0.92] tracking-wide text-bone">{a.title}</h3>
                <p className="relative mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#d9b46a]">{a.org}</p>
                <p className="relative mt-4 text-[13px] leading-relaxed text-bone/70">{a.detail}</p>
                {a.certId ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      const c = certifications.find((item) => item.id === a.certId);
                      if (c) onOpenCert?.(c);
                    }}
                    data-cursor="play"
                    className="relative mt-auto inline-flex min-h-10 items-center justify-center gap-1.5 pt-5 text-xs font-bold tracking-wider text-[#d9b46a] underline decoration-[#d9b46a]/60 underline-offset-4 hover:text-white hover:decoration-white transition"
                  >
                    <span>
                      📸 View {certifications.find((item) => item.id === a.certId)?.gallery?.length ?? ''} Photos &amp; Certificate ↗
                    </span>
                  </button>
                ) : a.link ? (
                  <a
                    href={a.link}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="link"
                    className="relative mt-auto inline-flex min-h-10 items-center gap-1 pt-5 text-xs font-semibold tracking-wide text-bone underline decoration-[#d9b46a]/60 underline-offset-4 hover:decoration-[#d9b46a]"
                  >
                    View certificate ↗
                  </a>
                ) : null}
              </article>
            </Tilt>
          </motion.div>
        ))}
      </div>

      {/* Certifications, Hackathons & Workshops Folder Section */}
      <div className="mt-16">
        <div className="gutter mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#e50914]">Folders &amp; Archives</span>
            </div>
            <h3 className="font-sans text-xl font-semibold text-bone sm:text-2xl">
              Certifications &amp; Hackathons <span className="text-mist">· {certifications.length} records</span>
            </h3>
          </div>

          {/* Folder Filter Tabs + Grid/Rail Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex flex-wrap rounded-lg bg-ink-2 p-1 ring-1 ring-white/10">
              <button
                type="button"
                onClick={() => setFolder('all')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  folder === 'all' ? 'bg-[#e50914] text-white shadow' : 'text-smoke hover:text-white'
                }`}
              >
                📁 All ({certifications.length})
              </button>
              <button
                type="button"
                onClick={() => setFolder('certificate')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  folder === 'certificate' ? 'bg-[#e50914] text-white shadow' : 'text-smoke hover:text-white'
                }`}
              >
                📜 Certifications ({certCount})
              </button>
              <button
                type="button"
                onClick={() => setFolder('hackathon')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  folder === 'hackathon' ? 'bg-[#e50914] text-white shadow' : 'text-smoke hover:text-white'
                }`}
              >
                ⚡ Hackathons &amp; Contests ({hackathonCount})
              </button>
              <button
                type="button"
                onClick={() => setFolder('workshop')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  folder === 'workshop' ? 'bg-[#e50914] text-white shadow' : 'text-smoke hover:text-white'
                }`}
              >
                🛠️ Workshop ({workshopCount})
              </button>
            </div>

            <div className="hidden rounded-lg bg-ink-2 p-1 ring-1 ring-white/10 sm:inline-flex">
              <button
                type="button"
                onClick={() => setViewMode('rail')}
                title="Rail view"
                className={`rounded px-2.5 py-1 text-xs font-semibold transition ${
                  viewMode === 'rail' ? 'bg-white/15 text-white' : 'text-smoke hover:text-white'
                }`}
              >
                ↔ Rail
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                title="Grid view"
                className={`rounded px-2.5 py-1 text-xs font-semibold transition ${
                  viewMode === 'grid' ? 'bg-white/15 text-white' : 'text-smoke hover:text-white'
                }`}
              >
                ⊞ Grid
              </button>
            </div>
          </div>
        </div>

        {/* Category Description Banner */}
        <div className="gutter mb-4">
          <p className="text-xs text-smoke">
            {folder === 'workshop'
              ? '🛠️ Technical Workshop: Hands-on AI-Driven Networking conducted by Juniper Networks during Pragyan 2025 at NIT Trichy.'
              : folder === 'hackathon'
              ? '⚡ Hackathons & Contests: 36-hr Hackovation 2.0 at VIT Vellore, AI Image Detection Finalist at PSG iTech, 1st Place Trophy in Design Arena at PSNA INFRONIX, and Hack o\' Holics 5.0.'
              : folder === 'certificate'
              ? '📜 Professional Certifications: Verified credentials from Infosys, Microsoft, Cisco, freeCodeCamp, Red Hat, and Udemy.'
              : '📁 Browse all verified credentials, hackathons, and technical workshop records.'}
          </p>
        </div>

        {/* Display: Horizontal Rail vs Grid */}
        <AnimatePresence mode="wait">
          {viewMode === 'rail' ? (
            <div key="rail-view" className="group/rail relative">
              <div ref={rail} className="rail gutter flex snap-x gap-4 overflow-x-auto pb-4 pt-1">
                {filtered.map((c, i) => (
                  <motion.button
                    key={c.id || c.name}
                    type="button"
                    onClick={() => onOpenCert?.(c)}
                    data-cursor="play"
                    className="group relative flex w-[280px] shrink-0 snap-start flex-col overflow-hidden rounded-xl bg-ink-2 text-left ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:ring-[#e50914]/80 hover:shadow-[0_10px_30px_rgba(229,9,20,0.2)]"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: Math.min(i, 8) * 0.03, ease: EASE }}
                  >
                    {/* Real Image Thumbnail */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/60">
                      <img
                        src={c.image}
                        alt={c.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-transparent to-black/40" />
                      <span
                        className={`absolute left-2.5 top-2.5 rounded px-2 py-0.5 text-[9px] font-black uppercase tracking-wider backdrop-blur-md shadow ${
                          c.category === 'workshop'
                            ? 'bg-amber-500/90 text-black'
                            : c.category === 'hackathon'
                            ? 'bg-violet-600/95 text-white'
                            : 'bg-crimson/90 text-white'
                        }`}
                      >
                        {c.category === 'workshop'
                          ? '🛠️ WORKSHOP'
                          : c.category === 'hackathon'
                          ? '⚡ HACKATHON'
                          : '📜 CERTIFICATE'}
                      </span>
                      {c.gallery && c.gallery.length > 0 && (
                        <span className="absolute bottom-2 left-2.5 rounded bg-black/85 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-[#4cc9ff] backdrop-blur-md ring-1 ring-[#4cc9ff]/50">
                          📸 {c.gallery.length} PHOTOS
                        </span>
                      )}
                      <span className="absolute bottom-2 right-2.5 rounded bg-black/70 px-1.5 py-0.5 text-[9px] font-bold text-bone">
                        {c.issued}
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-[0.24em] text-[#e50914]">
                          {c.issuer}
                        </span>
                        <p className="mt-1.5 font-display text-sm font-semibold leading-snug text-bone line-clamp-2 group-hover:text-white">
                          {c.name}
                        </p>
                      </div>
                      <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-2.5 text-[10px] text-smoke">
                        <span className="font-mono truncate max-w-[170px]">{c.credentialId}</span>
                        <span className="shrink-0 font-bold text-white group-hover:text-[#e50914]">VIEW ↗</span>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
              <RailButtons rail={rail} />
            </div>
          ) : (
            <motion.div
              key="grid-view"
              className="gutter grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {filtered.map((c) => (
                <button
                  key={c.id || c.name}
                  type="button"
                  onClick={() => onOpenCert?.(c)}
                  className="group relative flex flex-col overflow-hidden rounded-xl bg-ink-2 text-left ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:ring-[#e50914]/80 hover:shadow-[0_10px_30px_rgba(229,9,20,0.2)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/60">
                    <img
                      src={c.image}
                      alt={c.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-transparent to-black/40" />
                    <span
                      className={`absolute left-2.5 top-2.5 rounded px-2 py-0.5 text-[9px] font-black uppercase tracking-wider backdrop-blur-md shadow ${
                        c.category === 'workshop'
                          ? 'bg-amber-500/90 text-black'
                          : c.category === 'hackathon'
                          ? 'bg-violet-600/95 text-white'
                          : 'bg-crimson/90 text-white'
                      }`}
                    >
                      {c.category === 'workshop'
                        ? '🛠️ WORKSHOP'
                        : c.category === 'hackathon'
                        ? '⚡ HACKATHON'
                        : '📜 CERTIFICATE'}
                    </span>
                    {c.gallery && c.gallery.length > 0 && (
                      <span className="absolute bottom-2 left-2.5 rounded bg-black/85 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-[#4cc9ff] backdrop-blur-md ring-1 ring-[#4cc9ff]/50">
                        📸 {c.gallery.length} PHOTOS
                      </span>
                    )}
                    <span className="absolute bottom-2 right-2.5 rounded bg-black/70 px-1.5 py-0.5 text-[9px] font-bold text-bone">
                      {c.issued}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-[0.24em] text-[#e50914]">
                        {c.issuer}
                      </span>
                      <p className="mt-1.5 font-display text-sm font-semibold leading-snug text-bone line-clamp-2 group-hover:text-white">
                        {c.name}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-2.5 text-[10px] text-smoke">
                      <span className="font-mono truncate max-w-[170px]">{c.credentialId}</span>
                      <span className="shrink-0 font-bold text-white group-hover:text-[#e50914]">VIEW ↗</span>
                    </div>
                  </div>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
