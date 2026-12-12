import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { certifications, education, projects, seasons, type Certification, type EducationItem, type Project } from '../data/portfolio';
import { EASE, SectionHeading } from './fx';
import EpisodeCard from './EpisodeCard';
import { RailButtons } from './Rail';

export default function Seasons({
  onOpenEducation,
  onOpenProject,
  onOpenCert,
}: {
  onOpenEducation?: (item: EducationItem) => void;
  onOpenProject?: (project: Project) => void;
  onOpenCert?: (cert: Certification) => void;
}) {
  const [active, setActive] = useState(seasons.length - 2);
  const season = seasons[active];
  const rail = useRef<HTMLDivElement>(null);

  return (
    <>
      <SectionHeading
        kicker={`${seasons.length} Seasons`}
        title="My Journey"
        aside={<p className="max-w-xs text-sm text-mist">Every stage of the resume, told as a season — select one to see its episodes.</p>}
      />

      {/* season selector */}
      <div className="rail gutter mb-8 flex gap-2 overflow-x-auto" role="tablist" aria-label="Seasons">
        {seasons.map((s, i) => (
          <button
            key={s.number}
            role="tab"
            aria-selected={i === active}
            type="button"
            onClick={() => {
              setActive(i);
              rail.current?.scrollTo({ left: 0, behavior: 'smooth' });
            }}
            className={`relative shrink-0 rounded-full px-4 py-2.5 text-left transition ${i === active ? 'text-ink' : 'text-mist hover:text-bone'}`}
          >
            {i === active && <motion.span layoutId="season-pill" className="absolute inset-0 rounded-full bg-bone" transition={{ duration: 0.5, ease: EASE }} />}
            <span className="relative block text-[10px] font-bold tracking-[0.24em]">SEASON {String(s.number).padStart(2, '0')}</span>
            <span className="relative block whitespace-nowrap text-sm font-semibold">{s.title}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={season.number}
          initial={{ opacity: 0, x: 40, filter: 'blur(8px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, x: -40, filter: 'blur(8px)' }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <div className="gutter mb-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3 className="font-display text-4xl tracking-wide text-bone sm:text-5xl">
              <span className="text-outline mr-3">S{String(season.number).padStart(2, '0')}</span>
              {season.title}
            </h3>
            <span className="text-sm text-mist">
              {season.period} · {season.episodes.length} {season.episodes.length === 1 ? 'Episode' : 'Episodes'}
            </span>
          </div>
          <p className="gutter max-w-3xl text-[15px] leading-relaxed text-bone/75">{season.synopsis}</p>

          <div className="group/rail relative">
            <div ref={rail} className="rail gutter flex snap-x snap-mandatory gap-4 overflow-x-auto py-8 [perspective:1200px]">
              {season.episodes.map((e, i) => {
                const getEpisodeClickHandler = () => {
                  // Season 1: School Days
                  if (e.code === 'S01 E01') {
                    const msp = education.find((edu) => edu.id === 'msp');
                    if (msp && onOpenEducation) return () => onOpenEducation(msp);
                  }

                  // Season 2: College & DSA
                  if (e.code === 'S02 E01') {
                    const psna = education.find((edu) => edu.id === 'psna');
                    if (psna && onOpenEducation) return () => onOpenEducation(psna);
                  }
                  if (e.code === 'S02 E02') {
                    return () => window.open('https://leetcode.com/u/dhanuseyy_23', '_blank', 'noreferrer');
                  }

                  // Season 3: AI Internship at Tech Vedhu
                  if (e.code === 'S03 E01') {
                    const tvCert = certifications.find((c) => c.id === 'techvedhu-internship');
                    if (tvCert && onOpenCert) return () => onOpenCert(tvCert);
                  }

                  // Season 4: Originals + Hackathons & Workshops
                  if (e.code === 'S04 E01') {
                    const p = projects.find((p) => p.id === 'hybrid-team-productivity');
                    if (p?.github) return () => window.open(p.github, '_blank', 'noreferrer');
                    if (p && onOpenProject) return () => onOpenProject(p);
                  }
                  if (e.code === 'S04 E02') {
                    const p = projects.find((p) => p.id === 'navigation-safety-alert');
                    if (p && onOpenProject) return () => onOpenProject(p);
                  }
                  if (e.code === 'S04 E03') {
                    const p = projects.find((p) => p.id === 'auditorium-booking-system');
                    if (p?.github) return () => window.open(p.github, '_blank', 'noreferrer');
                    if (p && onOpenProject) return () => onOpenProject(p);
                  }
                  if (e.code === 'S04 E04') {
                    const p = projects.find((p) => p.id === 'civic-issue-complaint');
                    if (p?.github) return () => window.open(p.github, '_blank', 'noreferrer');
                    if (p && onOpenProject) return () => onOpenProject(p);
                  }
                  if (e.code === 'S04 E05') {
                    const vitCert = certifications.find((c) => c.id === 'vit-hackovation-ws');
                    if (vitCert && onOpenCert) return () => onOpenCert(vitCert);
                  }
                  if (e.code === 'S04 E06') {
                    const nitCert = certifications.find((c) => c.id === 'nit-trichy-juniper-ws');
                    if (nitCert && onOpenCert) return () => onOpenCert(nitCert);
                  }
                  if (e.code === 'S04 E07') {
                    const psgCert = certifications.find((c) => c.id === 'psg-itech-ws');
                    if (psgCert && onOpenCert) return () => onOpenCert(psgCert);
                  }

                  // Season 5: What's Next
                  if (e.code === 'S05 E01') {
                    const p = projects.find((p) => p.id === 'hybrid-team-productivity');
                    if (p && onOpenProject) return () => onOpenProject(p);
                  }

                  return undefined;
                };

                return <EpisodeCard key={e.code} episode={e} index={i} onClick={getEpisodeClickHandler()} />;
              })}
            </div>
            <RailButtons rail={rail} />
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  );
}
