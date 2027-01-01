// Copyright (c) 2026 Ichiro Tomita (https://ichiro.dev). All Rights Reserved.
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, Download, Terminal } from 'lucide-react';
import { HERO_STATS, PROFILE } from '../data/portfolioData';
import { GitHubSolidIcon, LinkedInSolidIcon } from './BrandIcons';

interface HeroProps {
  onOpenTerminal: () => void;
}

const HERO_POSES = [
  { id: 'pose4', src: PROFILE.portraits.heroFirst, alt: 'Ichiro Tomita editorial portrait — pose 4' },
  { id: 'pose3', src: PROFILE.portraits.heroSecond, alt: 'Ichiro Tomita editorial portrait — pose 3' },
];

export function Hero({ onOpenTerminal }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [poseIdx, setPoseIdx] = useState(0);

  // Smooth, unhurried auto-swap between pose 4 (first) and pose 3 (second)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const interval = setInterval(() => {
      setPoseIdx((prev) => (prev + 1) % HERO_POSES.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  // Mouse parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 65, damping: 22 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 65, damping: 22 });

  // Hermes-style delayed scroll parallax inertia
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const delayedScroll = useSpring(scrollYProgress, { stiffness: 55, damping: 18, mass: 0.7 });
  const portraitScrollY = useTransform(delayedScroll, [0, 1], [0, 95]);
  const backdropScrollY = useTransform(delayedScroll, [0, 1], [0, -70]);
  const ringScale = useTransform(delayedScroll, [0, 1], [1, 1.12]);

  const portraitX = useTransform(smoothMouseX, [-0.5, 0.5], [-16, 16]);
  const portraitMouseY = useTransform(smoothMouseY, [-0.5, 0.5], [-10, 10]);
  const backdropX = useTransform(smoothMouseX, [-0.5, 0.5], [22, -22]);

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-arch-grid pt-24 sm:pt-24 lg:h-[100svh] lg:min-h-[640px] lg:max-h-[860px] lg:pt-20"
    >
      {/* Dual-Tone Atmospheric Rim Lighting (Dark: Rose Pink + Soft Blue | Light: Ember + Cobalt) */}
      <div className="pointer-events-none absolute inset-0 hero-top-arc" />
      <div className="pointer-events-none absolute inset-0 hero-bottom-glow" />

      {/* Circular Orbital Horizon Rings Locked Directly Behind Portrait on Mobile & Desktop */}
      <motion.div
        style={{ scale: ringScale }}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[255px] h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--accent-a)]/18 shadow-[0_0_90px_rgba(37,99,235,0.12),inset_0_0_64px_rgba(255,90,31,0.09)] dark:border-[var(--accent-a)]/30 dark:shadow-[0_0_130px_rgba(37,99,235,0.28),inset_0_0_90px_rgba(244,114,182,0.22)] sm:top-[320px] sm:h-[520px] sm:w-[520px] lg:top-[54%] lg:h-[740px] lg:w-[740px]"
      />
      <motion.div
        style={{ scale: ringScale }}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[255px] h-[230px] w-[230px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--accent-b-bright)]/18 dark:border-[var(--accent-b-bright)]/30 sm:top-[320px] sm:h-[420px] sm:w-[420px] lg:top-[54%] lg:h-[580px] lg:w-[580px]"
      />

      {/* Giant Layered Background Editorial Typography (Whisper-quiet in Light Mode so foreground text reads effortlessly) */}
      <motion.div
        style={{ x: backdropX, y: backdropScrollY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[240px] z-0 flex -translate-y-1/2 select-none flex-col items-center overflow-hidden sm:top-[305px] lg:top-[53%]"
      >
        <div
          className="whitespace-nowrap text-center font-display text-[13vw] font-extrabold leading-[0.84] tracking-[-0.02em] opacity-[0.065] dark:opacity-24 sm:text-[13.4vw] lg:text-[12.6vw]"
          style={{ color: 'var(--accent-b)' }}
        >
          PORTFOLIO
        </div>
        <div className="mt-2.5 w-full overflow-hidden opacity-45 dark:opacity-100 sm:mt-3">
          <div className="animate-marquee whitespace-nowrap font-display text-[9.5vw] font-extrabold uppercase tracking-[0.04em] text-editorial-stroke lg:text-[7.4vw]">
            <span className="mx-6">ICHIRO TOMITA</span>
            <span className="mx-6 opacity-40" style={{ color: 'var(--accent-a)' }}>·</span>
            <span className="mx-6">AI AUTOMATION</span>
            <span className="mx-6 opacity-45" style={{ color: 'var(--accent-b-bright)' }}>·</span>
            <span className="mx-6">OT SECURITY</span>
            <span className="mx-6 opacity-40" style={{ color: 'var(--accent-a)' }}>·</span>
            <span className="mx-6">ICHIRO TOMITA</span>
            <span className="mx-6 opacity-45" style={{ color: 'var(--accent-b-bright)' }}>·</span>
            <span className="mx-6">AI AUTOMATION</span>
            <span className="mx-6 opacity-40" style={{ color: 'var(--accent-a)' }}>·</span>
            <span className="mx-6">OT SECURITY</span>
            <span className="mx-6 opacity-45" style={{ color: 'var(--accent-b-bright)' }}>·</span>
          </div>
        </div>
      </motion.div>

      {/* Main 3-Column Editorial Hero Stage (Fits 100% Cleanly on Standard Laptop Screens at 100% Zoom) */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1320px] flex-1 grid-cols-1 items-end gap-4 px-4 pb-0 pt-2 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(380px,540px)_minmax(0,0.85fr)] lg:px-8">
        {/* LEFT COLUMN — Editorial Intro & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="order-2 flex flex-col items-start gap-3.5 pb-4 sm:gap-4 sm:pb-6 lg:order-1 lg:self-center lg:pb-8"
        >
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--bg-card)] px-3 py-1.5 font-mono-tech text-[9.5px] font-semibold uppercase tracking-[0.12em] backdrop-blur-md sm:px-3.5 sm:text-[10px] sm:tracking-[0.2em]">
            <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#22c55e] shadow-[0_0_10px_#22c55e]" />
            <span className="truncate">{PROFILE.status}</span>
          </div>

          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent-b-soft)] sm:text-xs sm:tracking-[0.26em]">
              Hello, I&apos;m
            </p>
            <h1 className="mt-1.5 font-display text-[34px] font-extrabold uppercase leading-[0.94] tracking-[-0.03em] sm:text-5xl xl:text-[58px]">
              ICHIRO
              <br />
              <span className="bg-gradient-to-r from-[#0b101b] via-[#2563eb] to-[#ea580c] bg-clip-text text-transparent dark:from-white dark:via-[#3b82f6] dark:to-[#f472b6]">
                TOMITA
              </span>
            </h1>
          </div>

          <p className="max-w-md text-[13.5px] leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
            Computer Science graduate (<strong className="text-[var(--text)]">UiTM · CGPA 3.79 · ANC</strong>) and{' '}
            <strong className="text-[var(--text)]">PETRONAS Scholar</strong>. Building practical{' '}
            <span className="text-[var(--accent-a)]">AI workflow automation (n8n, Hermes Agent, Node-RED, Python)</span>,{' '}
            <span className="text-[var(--text)]">backend &amp; systems integrations</span>, and{' '}
            <span className="text-[var(--accent-b-soft)]">hardened OT/cybersecurity labs</span>.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1 sm:gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--text)] px-5 py-2.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--bg)] shadow-[0_10px_30px_rgba(37,99,235,0.28)] transition hover:scale-[1.03] sm:px-6 sm:py-3 sm:text-xs sm:tracking-[0.14em]"
            >
              <span>Explore Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={PROFILE.resumePath}
              download="Ichiro-Tomita-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--bg-card)] px-4 py-2.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text)] backdrop-blur-md transition hover:border-[var(--accent-b-bright)] hover:text-[var(--accent-b-soft)] sm:px-5 sm:py-3 sm:text-xs sm:tracking-[0.14em]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume PDF</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1.5 font-mono-tech text-[11px] text-[var(--text-muted)] sm:pt-2 sm:text-xs">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[var(--text)] transition hover:text-[var(--accent-a)]"
            >
              <GitHubSolidIcon className="h-4 w-4" />
              <span>{PROFILE.githubHandle}</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[var(--text)] transition hover:text-[var(--accent-a)]"
            >
              <LinkedInSolidIcon className="h-4 w-4" />
              <span>{PROFILE.linkedinHandle}</span>
            </a>
            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-1.5 text-[var(--accent-a)] transition hover:text-[var(--accent-b-soft)]"
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>
                Terminal <span className="hidden sm:inline">(⌘K)</span>
              </span>
            </button>
          </div>
        </motion.div>

        {/* CENTER COLUMN — Large Main-Character 2-Pose Smoothly Crossfading Cutout Portrait */}
        <motion.div
          style={{ x: portraitX, y: portraitScrollY }}
          initial={{ opacity: 0, y: 36, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 mx-auto flex w-full max-w-[650px] flex-col items-center justify-end lg:order-2"
        >
          {/* Backlight Aura directly behind cutout silhouette (NO rectangular box shadow on image!) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-1/2 h-[320px] w-[300px] -translate-x-1/2 rounded-full blur-[68px] sm:bottom-10 sm:h-[480px] sm:w-[430px] sm:blur-[78px]"
            style={{
              background:
                'radial-gradient(circle at 50% 30%, var(--accent-b) 0%, transparent 62%), radial-gradient(circle at 50% 80%, var(--accent-a-deep) 0%, transparent 65%)',
              opacity: 0.54,
            }}
          />

          <motion.div
            style={{ y: portraitMouseY }}
            className="relative flex h-[320px] w-full items-end justify-center sm:h-[460px] lg:h-[clamp(500px,76svh,710px)]"
          >
            {HERO_POSES.map((pose, idx) => {
              const isActive = poseIdx === idx;
              return (
                <motion.img
                  key={pose.id}
                  src={pose.src}
                  alt={pose.alt}
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    scale: isActive ? 1.02 : 0.995,
                  }}
                  transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden={!isActive}
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-10 mx-auto h-full w-auto max-w-full select-none object-contain object-bottom lg:max-w-none"
                  style={{
                    maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
                  }}
                />
              );
            })}
          </motion.div>

          {/* Subtle 2-dot pose indicator */}
          <div className="relative z-20 -mt-4 mb-2 flex items-center gap-2 sm:-mt-5 sm:mb-3">
            {HERO_POSES.map((pose, idx) => (
              <button
                key={pose.id}
                type="button"
                onClick={() => setPoseIdx(idx)}
                aria-label={`Show portrait pose ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-700 ${
                  poseIdx === idx
                    ? 'w-8 bg-gradient-to-r from-[var(--accent-a)] to-[var(--accent-b-bright)]'
                    : 'w-2 bg-black/20 hover:bg-black/40 dark:bg-white/25 dark:hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* RIGHT COLUMN — Editorial KPI Stack + Active Focus Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="order-3 flex flex-col justify-center gap-3 pb-6 lg:items-end lg:self-center lg:pb-8"
        >
          <div className="grid w-full grid-cols-2 gap-2.5 lg:max-w-[275px] lg:grid-cols-1">
            {HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="glass-panel group flex min-w-0 flex-col justify-between gap-1 rounded-2xl px-3.5 py-3 transition hover:border-[var(--line-strong)] lg:flex-row lg:items-baseline lg:gap-3 lg:px-4 lg:py-2.5"
              >
                <span className="font-mono-tech text-[9.5px] uppercase leading-snug tracking-[0.1em] text-[var(--text-muted)] lg:text-[10px] lg:tracking-[0.16em]">
                  {stat.label}
                </span>
                <span
                  className="font-display text-lg font-extrabold tracking-tight sm:text-xl lg:shrink-0 lg:text-2xl"
                  style={{
                    color: stat.accent === 'ember' ? 'var(--accent-b-soft)' : 'var(--accent-a)',
                  }}
                >
                  {stat.value}
                </span>
              </div>
            ))}
          </div>

          <div className="glass-panel hidden w-full max-w-[275px] rounded-2xl p-3.5 lg:block">
            <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              <span>Current Focus</span>
              <span className="text-[var(--accent-b-soft)]">AI &amp; OT · 2027</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
              Connecting <strong className="text-[var(--text)]">n8n &amp; Hermes AI Agents</strong>,{' '}
              <strong className="text-[var(--text)]">Node-RED / Siemens S7-1200</strong>, and{' '}
              <strong className="text-[var(--text)]">Wazuh SIEM &amp; mTLS</strong> into secure, automated systems.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Bottom Editorial Ticker Bar */}
      <div className="relative z-20 border-t border-[var(--line)] bg-[var(--bg-elevated)]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-2 px-4 py-2.5 font-mono-tech text-[9px] uppercase tracking-[0.12em] text-[var(--text-muted)] sm:px-6 sm:text-[10px] sm:tracking-[0.2em] lg:px-8">
          <span className="truncate">ICHIRO.DEV · SELANGOR, MY</span>
          <span className="hidden sm:inline">AI &amp; WORKFLOW AUTOMATION · BACKEND · OT &amp; CYBERSECURITY</span>
          <a href="#work" className="shrink-0 text-[var(--text)] transition hover:text-[var(--accent-a)]">
            <span className="sm:hidden">EXPLORE ↓</span>
            <span className="hidden sm:inline">SCROLL TO EXPLORE ↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
