import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE } from './fx';
import { LinkedInIcon, GitHubIcon, InstagramIcon, LeetCodeIcon, MailIcon, SnapchatIcon } from './SocialIcons';

export default function LetsBuildModal({ onClose }: { onClose: () => void }) {
  useScrollLock(true);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);

  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Full Stack Web App');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const projectTypes = [
    'Full Stack Web App',
    'AI & Machine Learning',
    'Internship / Full-time Role',
    'Freelance / Consultation',
  ];

  useEffect(() => {
    closeBtnRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  const constructEmailHref = () => {
    const subject = encodeURIComponent(`[${projectType}] Project Collaboration - ${name || 'Inquiry'}`);
    const body = encodeURIComponent(
      `Hello Dhanush,\n\nName: ${name || 'N/A'}\nEmail: ${email || 'N/A'}\nFocus: ${projectType}\n\nProject Scope:\n${message || "Let's connect and build an exciting project together."}\n\nBest regards.`
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const constructGmailHref = () => {
    const su = encodeURIComponent(`[${projectType}] Project Collaboration - ${name || 'Inquiry'}`);
    const body = encodeURIComponent(
      `Hello Dhanush,\n\nName: ${name || 'N/A'}\nEmail: ${email || 'N/A'}\nFocus: ${projectType}\n\nProject Scope:\n${message || "Let's connect and build an exciting project together."}\n\nBest regards.`
    );
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${su}&body=${body}`;
  };

  const handleSubmitPitch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      const targetId = !name.trim() ? 'composer-name' : !email.trim() ? 'composer-email' : 'composer-message';
      const input = document.getElementById(targetId) as HTMLElement | null;
      input?.focus();
      input?.classList.add('ring-2', 'ring-[#e50914]');
      setTimeout(() => input?.classList.remove('ring-2', 'ring-[#e50914]'), 1500);
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          projectCategory: projectType,
          message: message.trim(),
          _subject: `🚀 New Project Pitch from ${name.trim()} [${projectType}]`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      if (res.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const handleStartProjectClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim() && message.trim()) {
      handleSubmitPitch();
    } else {
      const el = document.getElementById('pitch-composer');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const targetId = !name.trim() ? 'composer-name' : !email.trim() ? 'composer-email' : 'composer-message';
        const input = document.getElementById(targetId) as HTMLElement | null;
        setTimeout(() => {
          input?.focus();
          input?.classList.add('ring-2', 'ring-[#e50914]');
          setTimeout(() => input?.classList.remove('ring-2', 'ring-[#e50914]'), 1500);
        }, 350);
      }
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[150] flex items-center justify-center overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="netflix-modal-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Dim Dark Backdrop */}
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
          {/* Close button (Netflix style top-right pill) */}
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-[#181818]/80 text-white backdrop-blur-md transition hover:bg-white hover:text-black focus:outline-none focus:ring-2 focus:ring-white sm:right-6 sm:top-6"
          >
            <span className="text-lg font-bold leading-none">✕</span>
          </button>

          {/* NETFLIX BILLBOARD / HERO BANNER */}
          <div className="relative h-[48vh] min-h-[360px] max-h-[480px] w-full overflow-hidden bg-black sm:h-[55vh]">
            {/* Background Poster Image */}
            <img
              src="/assets/lets-build-banner.webp"
              alt="Dhanush Ram - Let's Build"
              className="h-full w-full object-cover object-right filter brightness-[0.95]"
            />

            {/* Cinematic Gradient Overlays (Netflix Signature Black Vignette) */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#181818]/90 via-[#181818]/30 to-transparent" />

            {/* Billboard Content */}
            <div className="absolute bottom-6 left-6 right-6 z-10 sm:bottom-10 sm:left-10 sm:right-10">
              {/* Series Tag */}
              <div className="mb-2 flex items-center gap-2.5 sm:mb-3">
                <span className="text-[11px] font-black uppercase tracking-[0.35em] text-[#e50914] sm:text-xs">
                  A DHANUSH ORIGINAL SERIES
                </span>
              </div>

              {/* Series Title */}
              <h1 id="netflix-modal-title" className="font-display text-3xl font-black uppercase tracking-wider text-white drop-shadow-lg sm:text-5xl md:text-6xl">
                LET&apos;S BUILD
              </h1>
              <p className="mt-1 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-[#a3a3a3] sm:text-sm">
                SEASON 1 • EPISODE: COLLABORATION
              </p>

              {/* Billboard Action Buttons */}
              <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6 sm:gap-4">
                {/* Play Button */}
                <button
                  type="button"
                  onClick={handleStartProjectClick}
                  className="flex items-center gap-2.5 rounded bg-white px-6 py-2.5 text-xs font-black uppercase tracking-wider text-black transition hover:bg-white/85 sm:px-8 sm:py-3 sm:text-sm"
                >
                  <span className="text-sm sm:text-base">▶</span> START PROJECT
                </button>

                {/* LinkedIn Connect Button */}
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded bg-[rgba(109,109,110,0.7)] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm transition hover:bg-[rgba(109,109,110,0.4)] sm:px-6 sm:py-3 sm:text-sm"
                >
                  <LinkedInIcon className="h-4 w-4 fill-white" /> LINKEDIN
                </a>

                {/* GitHub Profile Button */}
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded bg-[rgba(109,109,110,0.7)] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm transition hover:bg-[rgba(109,109,110,0.4)] sm:px-6 sm:py-3 sm:text-sm"
                >
                  <GitHubIcon className="h-4 w-4 fill-white" /> GITHUB
                </a>

                {/* LeetCode Profile Button */}
                <a
                  href={profile.links.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded bg-[rgba(109,109,110,0.7)] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm transition hover:bg-[rgba(109,109,110,0.4)] sm:px-6 sm:py-3 sm:text-sm"
                >
                  <LeetCodeIcon className="h-4 w-4 fill-[#FFA116]" /> LEETCODE
                </a>

                {/* Instagram Profile Button */}
                <a
                  href={profile.links.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded border border-[#e1306c]/40 bg-[#e1306c]/20 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm transition hover:bg-[#e1306c]/50 sm:px-6 sm:py-3 sm:text-sm"
                >
                  <InstagramIcon className="h-4 w-4" /> INSTAGRAM
                </a>

                {/* Snapchat Profile Button */}
                <a
                  href={profile.links.snapchat}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded border border-[#FFFC00]/40 bg-[#FFFC00]/15 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFC00] backdrop-blur-sm transition hover:bg-[#FFFC00] hover:text-black sm:px-6 sm:py-3 sm:text-sm"
                >
                  <SnapchatIcon className="h-4 w-4" /> SNAPCHAT
                </a>

                {/* Copy Email Button */}
                <button
                  type="button"
                  onClick={copyEmailToClipboard}
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/40 bg-black/50 text-white transition hover:border-white hover:bg-white/20 sm:h-11 sm:w-11"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? <span className="text-sm font-bold text-[#46d369]">✓</span> : <MailIcon className="h-4 w-4 text-white" />}
                </button>
              </div>
            </div>
          </div>

          {/* DETAILS SECTION */}
          <div className="px-6 py-8 sm:px-10 sm:py-10">
            {/* Metadata Badges Row */}
            <div className="mb-6 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              <span className="font-bold text-[#46d369]">Available for Roles</span>
              <span className="text-[#a3a3a3]">2026</span>
              <span className="rounded border border-[#e5132b]/40 bg-[#e5132b]/10 px-2 py-0.5 text-[11px] font-bold text-bone">
                Full Stack &amp; ML
              </span>
              <span className="text-[#a3a3a3]">5 Seasons</span>
              <span className="rounded border border-white/20 bg-white/5 px-2 py-0.5 text-[11px] font-semibold text-mist">
                B.Tech IT · PSNACET
              </span>
            </div>

            {/* Two-Column Synopsis & Creator Details */}
            <div className="grid gap-10 md:grid-cols-12 md:gap-12">
              {/* Left Column: Synopsis & Message Composer (7 cols) */}
              <div className="md:col-span-7">
                <p className="font-sans text-sm leading-relaxed text-[#e5e5e5] sm:text-base">
                  When cutting-edge Full Stack development merges with Machine Learning intelligence: <span className="font-semibold text-white">{profile.fullName}</span> builds scalable web applications, predictive data systems, and seamless user experiences. Open for high-impact software roles, innovative startups, and collaborative builds.
                </p>

                {/* Quick Message Composer (Netflix Dark Style) */}
                <div id="pitch-composer" className="mt-8 rounded-lg border border-white/10 bg-[#121212] p-5 transition-colors focus-within:border-[#e50914]/60 sm:p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e50914]">
                      SEND A PROJECT PITCH
                    </p>
                    <span className="flex items-center gap-1.5 text-[11px] text-[#46d369]">
                      <span className="h-2 w-2 rounded-full bg-[#46d369] animate-pulse" />
                      Direct Inbox to Dhanush
                    </span>
                  </div>

                  {status === 'success' ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="rounded-lg border border-[#46d369]/30 bg-[#46d369]/10 p-6 text-center"
                    >
                      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#46d369]/20 text-2xl text-[#46d369]">
                        ✓
                      </div>
                      <h4 className="font-display text-lg font-bold tracking-wide text-white">
                        PITCH DISPATCHED TO DHANUSH RAM!
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-[#ddd]">
                        Thank you, <span className="font-semibold text-white">{name}</span>! Your project requirements have been successfully sent to Dhanush&apos;s personal inbox (<span className="text-[#46d369] font-medium">{profile.email}</span>). Dhanush will review your brief and reply directly to <span className="font-semibold text-white">{email}</span>.
                      </p>
                      <div className="mt-5 flex flex-wrap justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setStatus('idle');
                            setMessage('');
                          }}
                          className="rounded bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-white/85"
                        >
                          Send Another Message
                        </button>
                        <a
                          href={constructGmailHref()}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded border border-white/20 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white/10"
                        >
                          Open in Gmail ↗
                        </a>
                      </div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmitPitch}>
                      {/* Project Focus Category */}
                      <div className="mb-4">
                        <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#a3a3a3]">
                          Project Category
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {projectTypes.map((t) => {
                            const active = projectType === t;
                            return (
                              <button
                                key={t}
                                type="button"
                                onClick={() => setProjectType(t)}
                                className={`rounded px-3 py-1.5 text-xs font-bold transition ${
                                  active
                                    ? 'bg-[#e50914] text-white shadow-[0_0_12px_rgba(229,9,20,0.5)]'
                                    : 'bg-[#2b2b2b] text-[#b3b3b3] hover:bg-[#383838] hover:text-white'
                                }`}
                              >
                                {t}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Input Fields */}
                      <div className="space-y-3">
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label htmlFor="composer-name" className="mb-1 block text-[11px] font-semibold text-[#a3a3a3]">Your Name *</label>
                            <input
                              id="composer-name"
                              type="text"
                              required
                              placeholder="e.g. Rahul Sharma"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              className="w-full rounded bg-[#2b2b2b] px-3.5 py-2.5 text-xs text-white placeholder-[#737373] outline-none transition focus:ring-1 focus:ring-white"
                            />
                          </div>
                          <div>
                            <label htmlFor="composer-email" className="mb-1 block text-[11px] font-semibold text-[#a3a3a3]">Your Email *</label>
                            <input
                              id="composer-email"
                              type="email"
                              required
                              placeholder="e.g. rahul@company.com"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full rounded bg-[#2b2b2b] px-3.5 py-2.5 text-xs text-white placeholder-[#737373] outline-none transition focus:ring-1 focus:ring-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="composer-message" className="mb-1 block text-[11px] font-semibold text-[#a3a3a3]">Project Brief / Message *</label>
                          <textarea
                            id="composer-message"
                            required
                            rows={3}
                            placeholder="Tell Dhanush about the concept, tech stack, timeline, or requirements..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="w-full resize-none rounded bg-[#2b2b2b] px-3.5 py-2.5 text-xs text-white placeholder-[#737373] outline-none transition focus:ring-1 focus:ring-white"
                          />
                        </div>
                      </div>

                      {/* Error Fallback Notice */}
                      {status === 'error' && (
                        <div className="mt-3 rounded border border-amber-500/30 bg-amber-500/10 p-2.5 text-xs text-amber-200">
                          Direct network dispatch failed. Click &ldquo;Open in Gmail&rdquo; or &ldquo;Mail App&rdquo; below to send your pre-filled message instantly!
                        </div>
                      )}

                      {/* Primary Submit Button */}
                      <div className="mt-5 space-y-2.5">
                        <button
                          type="submit"
                          disabled={status === 'sending'}
                          className="flex w-full items-center justify-center gap-2 rounded bg-[#e50914] py-3 text-xs font-black uppercase tracking-wider text-white shadow-[0_0_20px_rgba(229,9,20,0.5)] transition hover:bg-[#b80710] disabled:opacity-60"
                        >
                          {status === 'sending' ? (
                            <>
                              <span className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                              <span>DISPATCHING PITCH TO DHANUSH...</span>
                            </>
                          ) : (
                            <>
                              <span>🚀</span>
                              <span>START PROJECT • SEND TO DHANUSH</span>
                            </>
                          )}
                        </button>

                        <div className="flex items-center gap-2 text-center text-[10px] text-[#737373]">
                          <span className="h-px flex-1 bg-white/10" />
                          <span>OR DISPATCH DIRECTLY VIA</span>
                          <span className="h-px flex-1 bg-white/10" />
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <a
                            href={constructGmailHref()}
                            target="_blank"
                            rel="noreferrer"
                            className="flex flex-1 items-center justify-center gap-1.5 rounded bg-[#252525] py-2 text-xs font-semibold text-[#ddd] transition hover:bg-[#333] hover:text-white"
                          >
                            <span>✉</span> Gmail
                          </a>
                          <a
                            href={constructEmailHref()}
                            className="flex flex-1 items-center justify-center gap-1.5 rounded bg-[#252525] py-2 text-xs font-semibold text-[#ddd] transition hover:bg-[#333] hover:text-white"
                          >
                            <span>💻</span> Mail App
                          </a>
                          <a
                            href={profile.links.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className="flex flex-1 items-center justify-center gap-1.5 rounded bg-[#0A66C2]/20 border border-[#0A66C2]/40 py-2 text-xs font-semibold text-[#70b5f9] transition hover:bg-[#0A66C2] hover:text-white"
                          >
                            <LinkedInIcon className="h-3 w-3 fill-current" /> LinkedIn
                          </a>
                        </div>
                      </div>
                    </form>
                  )}
                </div>
              </div>

              {/* Right Column: Cast & Series Details (5 cols) */}
              <div className="space-y-4 text-xs leading-relaxed sm:text-sm md:col-span-5">
                <div>
                  <span className="text-[#777]">Starring: </span>
                  <span className="font-semibold text-white">{profile.fullName}</span>
                </div>

                <div>
                  <span className="text-[#777]">Genres: </span>
                  <span className="text-[#ddd]">Full Stack Engineering, Machine Learning, Web Architecture, Cloud Systems</span>
                </div>

                <div>
                  <span className="text-[#777]">This Series is: </span>
                  <span className="text-[#ddd]">Innovative, Responsive, Data-Driven, High-Velocity, Problem-Solving</span>
                </div>

                <div>
                  <span className="text-[#777]">Primary Base: </span>
                  <span className="text-white">{profile.location}, India</span>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#a3a3a3]">
                    DIRECT CHANNELS
                  </p>
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={copyEmailToClipboard}
                      className="flex w-full items-center justify-between rounded bg-[#252525] px-3 py-2 text-left text-xs text-[#ddd] transition hover:bg-[#333] hover:text-white"
                    >
                      <span className="flex items-center gap-2 truncate">
                        <MailIcon className="h-3.5 w-3.5 shrink-0 text-[#a3a3a3]" />
                        {profile.email}
                      </span>
                      <span className="ml-2 shrink-0 font-bold text-[#46d369]">
                        {copiedEmail ? '✓ Copied' : 'Copy'}
                      </span>
                    </button>

                    <a
                      href={profile.links.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="flex w-full items-center justify-between rounded bg-[#252525] px-3 py-2 text-left text-xs text-[#ddd] transition hover:bg-[#333] hover:text-white"
                    >
                      <span className="flex items-center gap-2 truncate">
                        <LinkedInIcon className="h-3.5 w-3.5 shrink-0 fill-[#0A66C2]" />
                        LinkedIn Profile
                      </span>
                      <span className="ml-2 shrink-0 font-bold text-[#46d369]">
                        Visit ↗
                      </span>
                    </a>

                    <a
                      href={profile.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex w-full items-center justify-between rounded bg-[#252525] px-3 py-2 text-left text-xs text-[#ddd] transition hover:bg-[#333] hover:text-white"
                    >
                      <span className="flex items-center gap-2 truncate">
                        <GitHubIcon className="h-3.5 w-3.5 shrink-0 fill-white" />
                        GitHub Profile
                      </span>
                      <span className="ml-2 shrink-0 font-bold text-[#46d369]">
                        Visit ↗
                      </span>
                    </a>

                    <a
                      href={profile.links.leetcode}
                      target="_blank"
                      rel="noreferrer"
                      className="flex w-full items-center justify-between rounded bg-[#252525] px-3 py-2 text-left text-xs text-[#ddd] transition hover:bg-[#333] hover:text-white"
                    >
                      <span className="flex items-center gap-2 truncate">
                        <LeetCodeIcon className="h-3.5 w-3.5 shrink-0 fill-[#FFA116]" />
                        LeetCode Profile
                      </span>
                      <span className="ml-2 shrink-0 font-bold text-[#FFA116]">
                        Solve ↗
                      </span>
                    </a>

                    <a
                      href={profile.links.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="flex w-full items-center justify-between rounded bg-[#252525] px-3 py-2 text-left text-xs text-[#ddd] transition hover:bg-[#333] hover:text-white"
                    >
                      <span className="flex items-center gap-2 truncate">
                        <InstagramIcon className="h-3.5 w-3.5 shrink-0" />
                        Instagram (@dhanusey_)
                      </span>
                      <span className="ml-2 shrink-0 font-bold text-[#e1306c]">
                        Follow ↗
                      </span>
                    </a>

                    <a
                      href={profile.links.snapchat}
                      target="_blank"
                      rel="noreferrer"
                      className="flex w-full items-center justify-between rounded bg-[#252525] px-3 py-2 text-left text-xs text-[#ddd] transition hover:bg-[#333] hover:text-white"
                    >
                      <span className="flex items-center gap-2 truncate">
                        <SnapchatIcon className="h-3.5 w-3.5 shrink-0 text-[#FFFC00]" />
                        Snapchat (@dhanuseyyy_23)
                      </span>
                      <span className="ml-2 shrink-0 font-bold text-[#FFFC00]">
                        Add ↗
                      </span>
                    </a>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#a3a3a3]">
                    OFFICIAL DOSSIER
                  </p>
                  <a
                    href={profile.resumePdf}
                    download="Dhanush_Ram_Resume.pdf"
                    className="flex w-full items-center justify-center gap-2 rounded border border-white/30 bg-transparent py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:border-white hover:bg-white/10"
                  >
                    <span>⤓</span> DOWNLOAD RESUME (PDF)
                  </a>
                </div>
              </div>
            </div>

            {/* NETFLIX EPISODES LIST (EPISODES: WAYS TO CONNECT) */}
            <div className="mt-12 border-t border-white/10 pt-8">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-display text-lg font-bold tracking-wide text-white sm:text-xl">
                  EPISODES: WAYS TO CONNECT
                </h3>
                <span className="text-xs text-[#a3a3a3]">Season 1 (6 Episodes)</span>
              </div>

              <div className="divide-y divide-white/10 rounded-lg border border-white/10 bg-[#141414]">
                {/* Episode 1 */}
                <div className="flex flex-col gap-4 p-4 transition hover:bg-white/[0.04] sm:flex-row sm:items-center sm:p-5">
                  <span className="font-display text-xl font-bold text-[#737373] sm:text-2xl">01</span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-white sm:text-base">Electronic Mail Dispatch</p>
                    <p className="mt-0.5 text-xs text-[#a3a3a3]">
                      Deliver project scopes, opportunities, or inquiries straight to Dhanush&apos;s personal inbox ({profile.email}).
                    </p>
                  </div>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-1.5 self-start rounded bg-white/10 px-4 py-1.5 text-xs font-bold text-white transition hover:bg-white hover:text-black sm:self-auto"
                  >
                    <MailIcon className="h-3 w-3" /> Compose
                  </a>
                </div>

                {/* Episode 2 */}
                <div className="flex flex-col gap-4 p-4 transition hover:bg-white/[0.04] sm:flex-row sm:items-center sm:p-5">
                  <span className="font-display text-xl font-bold text-[#737373] sm:text-2xl">02</span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-white sm:text-base">LinkedIn Professional Network</p>
                    <p className="mt-0.5 text-xs text-[#a3a3a3]">
                      Connect professionally, explore background credentials, and review endorsement networks.
                    </p>
                  </div>
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 self-start rounded bg-white/10 px-4 py-1.5 text-xs font-bold text-white transition hover:bg-white hover:text-black sm:self-auto"
                  >
                    <LinkedInIcon className="h-3 w-3 fill-current" /> Connect
                  </a>
                </div>

                {/* Episode 3 */}
                <div className="flex flex-col gap-4 p-4 transition hover:bg-white/[0.04] sm:flex-row sm:items-center sm:p-5">
                  <span className="font-display text-xl font-bold text-[#737373] sm:text-2xl">03</span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-white sm:text-base">GitHub Code Repositories</p>
                    <p className="mt-0.5 text-xs text-[#a3a3a3]">
                      Verify the open-source commits, clean architectures, and live repositories created by Dhanush.
                    </p>
                  </div>
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 self-start rounded bg-white/10 px-4 py-1.5 text-xs font-bold text-white transition hover:bg-white hover:text-black sm:self-auto"
                  >
                    <GitHubIcon className="h-3 w-3 fill-current" /> Explore
                  </a>
                </div>

                {/* Episode 4 */}
                <div className="flex flex-col gap-4 p-4 transition hover:bg-white/[0.04] sm:flex-row sm:items-center sm:p-5">
                  <span className="font-display text-xl font-bold text-[#737373] sm:text-2xl">04</span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-white sm:text-base">LeetCode DSA &amp; Algorithms</p>
                    <p className="mt-0.5 text-xs text-[#a3a3a3]">
                      Inspect competitive programming challenges, algorithmic problem-solving ratings, and badges.
                    </p>
                  </div>
                  <a
                    href={profile.links.leetcode}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 self-start rounded bg-white/10 px-4 py-1.5 text-xs font-bold text-white transition hover:bg-white hover:text-black sm:self-auto"
                  >
                    <LeetCodeIcon className="h-3 w-3 fill-current" /> Solve
                  </a>
                </div>

                {/* Episode 5 */}
                <div className="flex flex-col gap-4 p-4 transition hover:bg-white/[0.04] sm:flex-row sm:items-center sm:p-5">
                  <span className="font-display text-xl font-bold text-[#737373] sm:text-2xl">05</span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-white sm:text-base">Resume PDF Download</p>
                    <p className="mt-0.5 text-xs text-[#a3a3a3]">
                      Grab the verified single-page résumé detailing education, certifications, projects, and skills.
                    </p>
                  </div>
                  <a
                    href={profile.resumePdf}
                    download="Dhanush_Ram_Resume.pdf"
                    className="self-start rounded bg-white/10 px-4 py-1.5 text-xs font-bold text-white transition hover:bg-white hover:text-black sm:self-auto"
                  >
                    Download ⤓
                  </a>
                </div>

                {/* Episode 6 */}
                <div className="flex flex-col gap-4 p-4 transition hover:bg-white/[0.04] sm:flex-row sm:items-center sm:p-5">
                  <span className="font-display text-xl font-bold text-[#737373] sm:text-2xl">06</span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-white sm:text-base">Instagram Direct Dispatch</p>
                    <p className="mt-0.5 text-xs text-[#a3a3a3]">
                      Connect directly on Instagram (@dhanusey_) for casual chats, tech updates, and creative collaboration.
                    </p>
                  </div>
                  <a
                    href={profile.links.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 self-start rounded border border-[#e1306c]/40 bg-[#e1306c]/20 px-4 py-1.5 text-xs font-bold text-[#ff7597] transition hover:bg-[#e1306c] hover:text-white sm:self-auto"
                  >
                    <InstagramIcon className="h-3 w-3" /> Follow
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
