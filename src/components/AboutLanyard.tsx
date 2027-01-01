import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Languages, Sparkles, Move, RotateCw } from 'lucide-react';
import { PROFILE, TRAITS } from '../data/portfolioData';
import { Lanyard3D } from './Lanyard3D';

const HEADLINE_PHRASES = [
  'AI Workflow Automator.',
  'Systems Builder.',
  'Security-Minded Engineer.',
  'PETRONAS Scholar.',
];

export function AboutLanyard({ theme }: { theme: 'dark' | 'light' }) {
  const anchorSlotRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true,
  );
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [traitIdx, setTraitIdx] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const target = HEADLINE_PHRASES[phraseIdx];
    const timer = setTimeout(
      () => {
        if (!deleting && typed.length < target.length) {
          setTyped(target.slice(0, typed.length + 1));
        } else if (!deleting && typed.length === target.length) {
          setDeleting(true);
        } else if (deleting && typed.length > 0) {
          setTyped(target.slice(0, typed.length - 1));
        } else {
          setDeleting(false);
          setPhraseIdx((i) => (i + 1) % HEADLINE_PHRASES.length);
        }
      },
      deleting ? 42 : typed.length === target.length ? 1500 : 78,
    );
    return () => clearTimeout(timer);
  }, [typed, deleting, phraseIdx]);

  const cycleTrait = () => setTraitIdx((i) => (i + 1) % TRAITS.length);

  return (
    <section id="about" className="relative mx-auto max-w-[1320px] overflow-x-clip px-4 py-10 sm:px-6 lg:overflow-x-visible lg:px-8 lg:py-12">
      {/* Unclipped Glass Card (Background Glows Stay Clipped Inside Rounded Border, 3D Badge Moves Freely Above & Across!) */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="glass-panel relative rounded-[1.75rem] p-5 sm:rounded-[2rem] sm:p-8 lg:p-9"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[1.75rem] sm:rounded-[2rem]">
          <div
            className="absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full opacity-25 blur-[95px]"
            style={{ backgroundColor: 'var(--accent-a)' }}
          />
          <div
            className="absolute -right-20 top-0 h-80 w-80 rounded-full opacity-25 blur-[95px]"
            style={{ backgroundColor: 'var(--accent-b)' }}
          />
        </div>

        <div className="relative z-10 grid grid-cols-1 items-center gap-6 sm:gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.9fr)]">
          {/* LEFT — Editorial About Bio + Fixed-Height Typewriter + Trait Card Deck */}
          <div className="min-w-0">
            <div className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[var(--accent-b-soft)]">
              04 // About Me
            </div>

            {/* Strictly Fixed-Height Box sized cleanly for max 2 lines so Container NEVER Resizes or Clips */}
            <div className="mt-1.5 flex h-[56px] items-center overflow-hidden sm:h-[96px]">
              <h2 className="font-display text-[19px] font-extrabold uppercase leading-[1.14] tracking-[-0.025em] sm:text-[34px] sm:leading-[1.08] sm:tracking-[-0.03em] xl:text-[38px]">
                {typed}
                <span className="ml-1 inline-block h-[0.88em] w-[3px] animate-pulse bg-[var(--accent-a)] align-middle" />
              </h2>
            </div>

            <div className="mt-3 space-y-3 text-sm leading-relaxed text-[var(--text-muted)]">
              <p>
                I&apos;m <strong className="text-[var(--text)]">Ichiro Tomita</strong>, a Computer Science graduate from{' '}
                <strong className="text-[var(--text)]">Universiti Teknologi MARA (UiTM)</strong> (BSc Hons. CGPA{' '}
                <strong className="text-[var(--text)]">3.79</strong> &amp; Diploma CGPA{' '}
                <strong className="text-[var(--text)]">3.80</strong>, both Anugerah Naib Canselor) and a{' '}
                <strong className="text-[var(--text)]">PETRONAS PESP Scholar</strong>.
              </p>
              <p>
                During my Software Development internship at{' '}
                <strong className="text-[var(--text)]">Bank Islam Malaysia Berhad</strong>, I developed internal Flutter
                screens, integrated REST APIs, refactored BLoC components, and built Microsoft Power Automate workflows
                for task alerts, attachment archiving, and Teams updates. More recently, through MARA-funded hands-on
                training at{' '}
                <strong className="text-[var(--text)]">SHRDC</strong>, I expanded into{' '}
                <strong className="text-[var(--text)]">
                  n8n &amp; Hermes AI Agents, PGVector RAG, Node-RED, Siemens S7-1200 OT telemetry, mTLS MQTT hardening,
                  OPNsense, and Wazuh SIEM
                </strong>
                .
              </p>
            </div>

            {/* Languages & Resume Strip */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3">
              <div className="inline-flex items-center gap-2 rounded-2xl border border-[var(--line)] bg-white/[0.03] px-3.5 py-2 font-mono-tech text-[10.5px] leading-snug text-[var(--text-muted)] sm:rounded-full sm:px-4 sm:text-[11px]">
                <Languages className="h-3.5 w-3.5 shrink-0 text-[var(--accent-a)]" />
                <span>{PROFILE.languages.join(' · ')}</span>
              </div>
              <a
                href={PROFILE.resumePath}
                download="Ichiro-Tomita-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--text)] px-4 py-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--bg)] transition hover:opacity-90"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </a>
            </div>

            {/* Clickable Stacked Trait Cards */}
            <div className="mt-6 grid grid-cols-1 items-center gap-5 pb-4 sm:grid-cols-[minmax(0,1fr)_260px] sm:gap-4 sm:pb-0">
              <div className="space-y-2">
                <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--accent-a)]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Currently
                </div>
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-2xl border border-[var(--line)] bg-white/[0.02] p-3">
                    <div className="font-mono-tech text-[10px] text-[var(--accent-b-soft)]">BUILDING</div>
                    <div className="mt-1 font-semibold">AI &amp; OT Automation</div>
                  </div>
                  <div className="rounded-2xl border border-[var(--line)] bg-white/[0.02] p-3">
                    <div className="font-mono-tech text-[10px] text-[var(--accent-a)]">SEEKING</div>
                    <div className="mt-1 font-semibold">Full-Time Tech Roles</div>
                  </div>
                </div>
              </div>

              <div className="relative h-44 w-full sm:h-40">
                {TRAITS.map((trait, idx) => {
                  const pos = (idx - traitIdx + TRAITS.length) % TRAITS.length;
                  const isFront = pos === 0;
                  return (
                    <motion.button
                      key={trait.title}
                      type="button"
                      onClick={cycleTrait}
                      animate={{
                        y: pos * 8,
                        scale: 1 - pos * 0.05,
                        rotate: pos === 0 ? 0 : pos % 2 === 1 ? 3 : -3,
                        opacity: pos > 2 ? 0 : 1 - pos * 0.22,
                        zIndex: TRAITS.length - pos,
                      }}
                      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                      className={`absolute inset-0 flex flex-col justify-between rounded-2xl border p-4 text-left shadow-xl ${
                        isFront
                          ? 'border-[var(--accent-a)]/55 bg-gradient-to-br from-[#121933] to-[#090c18] text-white'
                          : 'border-[var(--line)] bg-[#090d1a]/90 text-white/70'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent-b-soft)]">
                        <span>{trait.code}</span>
                        <span className="inline-flex items-center gap-1 text-white/50">
                          <RotateCw className="h-3 w-3" /> Tap
                        </span>
                      </div>
                      <div>
                        <div className="font-display text-lg font-bold text-white">{trait.title}</div>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#b2c2d8]">{trait.desc}</p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT — Layout Anchor Slot for Unclipped 3D Lanyard (Dedicated Compact Stage on Mobile, Full-Section Overlay on Desktop) */}
          <div
            ref={anchorSlotRef}
            className="relative mt-2 flex h-[340px] w-full flex-col items-center justify-end sm:h-[420px] lg:mt-0 lg:h-[465px]"
          >
            {!isDesktop && (
              <div className="pointer-events-none absolute inset-x-0 bottom-5 top-0 z-20">
                <Lanyard3D isDark={theme === 'dark'} anchorSlotRef={anchorSlotRef} compact />
              </div>
            )}
            <div className="relative z-10 inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)] sm:tracking-[0.18em]">
              <Move className="h-3 w-3 shrink-0 text-[var(--accent-a)]" />
              <span>Grab, swing, lift &amp; spin 3D badge</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Desktop Oversized Full-Section Unclipped 3D Lanyard Overlay (Extends Above & Across Card!) */}
      {isDesktop && (
        <div className="pointer-events-none absolute -inset-x-4 -top-44 -bottom-20 z-30">
          <Lanyard3D isDark={theme === 'dark'} anchorSlotRef={anchorSlotRef} />
        </div>
      )}
    </section>
  );
}
