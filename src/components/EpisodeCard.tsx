import { motion } from 'framer-motion';
import type { Episode } from '../data/portfolio';
import { EASE, Tilt } from './fx';
import { PosterBackdrop } from './Poster';

export default function EpisodeCard({
  episode,
  index,
  onClick,
}: {
  episode: Episode;
  index: number;
  onClick?: () => void;
}) {
  const [season, ep] = episode.code.split(' ');
  return (
    <motion.article
      onClick={onClick}
      className={`w-[80vw] shrink-0 snap-start sm:w-[52vw] md:w-[38vw] lg:w-[30vw] xl:w-[26vw] ${onClick ? 'cursor-pointer' : ''}`}
      initial={{ opacity: 0, y: 30, rotateY: -8 }}
      animate={{ opacity: 1, y: 0, rotateY: 0 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: EASE }}
    >
      <Tilt max={7} className="group h-full rounded-xl">
        <div className="flex h-full flex-col overflow-hidden rounded-xl bg-ink-2 ring-1 ring-white/10 transition duration-500 group-hover:ring-crimson-2/60">
          <div className="relative aspect-video overflow-hidden">
            <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-cine)] group-hover:scale-110">
              {episode.image ? (
                <>
                  <img
                    src={episode.image}
                    alt={episode.title}
                    className="h-full w-full object-cover object-center filter brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-black/30" />
                  <span className="absolute -bottom-6 right-2 font-display text-[7.5rem] leading-none text-white/[0.12]">{ep}</span>
                </>
              ) : (
                <PosterBackdrop palette={episode.palette}>
                  <span className="absolute -bottom-6 right-2 font-display text-[7.5rem] leading-none text-white/[0.09]">{ep}</span>
                </PosterBackdrop>
              )}
            </div>
            <div className="absolute left-4 top-4 flex items-center gap-2">
              <span className="rounded bg-black/50 px-2 py-0.5 text-[10px] font-bold tracking-[0.2em] text-bone backdrop-blur">{season}</span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-bone/80">EPISODE {ep.replace('E', '')}</span>
            </div>
            {/* Play hover badge */}
            {onClick && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e50914] text-xl font-bold text-white shadow-[0_0_35px_rgba(229,9,20,0.8)] backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                  ▶
                </span>
              </div>
            )}
            <h4 className="absolute bottom-4 left-4 right-4 font-display text-3xl leading-none tracking-wide text-bone [transform:translateZ(30px)] sm:text-4xl">{episode.title}</h4>
          </div>
          <div className="flex flex-1 flex-col p-4">
            <div className="mb-2 flex items-center justify-between text-[11px] text-smoke">
              <span className="font-semibold text-mist">{episode.runtime}</span>
              {onClick ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onClick();
                  }}
                  aria-label={`Play ${episode.title}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-black/60 text-[11px] text-bone transition hover:scale-115 hover:border-white hover:bg-white hover:text-ink shadow-sm"
                >
                  ▶
                </button>
              ) : (
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-[10px] text-bone">
                  ▶
                </span>
              )}
            </div>
            <p className="text-sm leading-relaxed text-bone/80">{episode.description}</p>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
              {episode.tags.map((t) => (
                <span key={t} className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] text-mist">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Tilt>
    </motion.article>
  );
}
