import { motion } from 'framer-motion';
import { Award, Briefcase, GraduationCap, ShieldCheck } from 'lucide-react';
import { RECOGNITIONS, TIMELINE } from '../data/portfolioData';

export function JourneyRecognition() {
  return (
    <section id="journey" className="relative mx-auto max-w-[1320px] px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      {/* PART A — Glowing Vertical Journey Timeline */}
      <div>
        <div className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[var(--accent-a)]">
          05 // Path So Far
        </div>
        <h2 className="mt-1.5 font-display text-[25px] font-extrabold uppercase tracking-[-0.03em] sm:text-5xl">
          Journey <span className="text-[var(--accent-b-soft)]">Timeline.</span>
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
          Industry software internships, honours Computer Science studies, and intensive hands-on cybersecurity &amp; AI
          automation training.
        </p>

        <div
          className="relative mt-10 space-y-5 before:absolute before:bottom-4 before:left-3.5 before:top-4 before:w-[2px] sm:mt-12 sm:space-y-6 sm:before:left-5 md:before:left-8"
          style={{
            // Vertical gradient stem using theme accents
            ['--tw-content' as string]: '""',
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-3.5 top-4 w-[2px] sm:left-5 md:left-8"
            style={{ background: 'linear-gradient(to bottom, var(--accent-a), var(--accent-b-bright), transparent)' }}
          />
          {TIMELINE.map((entry, idx) => {
            const Icon =
              entry.type === 'Training'
                ? ShieldCheck
                : entry.type === 'Industry'
                  ? Briefcase
                  : GraduationCap;
            const isMaroon = entry.type === 'Training';

            return (
              <motion.article
                key={`${entry.org}-${entry.period}`}
                initial={{ opacity: 0.85, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.26, delay: idx * 0.03, ease: [0.23, 1, 0.32, 1] }}
                className="relative pl-10 sm:pl-14 md:pl-20"
              >
                <div
                  className="absolute left-0 top-5 flex h-7 w-7 items-center justify-center rounded-full border bg-[var(--bg-elevated)] sm:left-1.5 sm:top-6 sm:h-8 sm:w-8 md:left-4"
                  style={{
                    borderColor: isMaroon ? 'var(--accent-b-bright)' : 'var(--accent-a)',
                    color: isMaroon ? 'var(--accent-b-soft)' : 'var(--accent-a)',
                    boxShadow: isMaroon
                      ? '0 0 20px rgba(244,114,182,0.4)'
                      : '0 0 20px rgba(37,99,235,0.42)',
                  }}
                >
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </div>

                <div className="glass-panel rounded-2xl p-4 transition hover:border-[var(--line-strong)] sm:rounded-3xl sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="whitespace-nowrap rounded-full px-2.5 py-1 font-mono-tech text-[9.5px] font-semibold uppercase tracking-[0.08em] sm:px-3 sm:text-[10px] sm:tracking-[0.16em]"
                      style={
                        entry.type === 'Training'
                          ? { backgroundColor: 'color-mix(in srgb, var(--accent-b) 25%, transparent)', color: 'var(--accent-b-soft)' }
                          : entry.type === 'Industry'
                            ? { backgroundColor: 'color-mix(in srgb, var(--accent-a) 18%, transparent)', color: 'var(--accent-a)' }
                            : { backgroundColor: 'rgba(148,163,184,0.14)', color: 'var(--text)' }
                      }
                    >
                      {entry.type} · {entry.period}
                    </span>
                    <span className="font-mono-tech text-[10.5px] text-[var(--text-muted)] sm:text-[11px]">
                      {entry.location}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-lg font-bold leading-snug sm:mt-3 sm:text-2xl">
                    {entry.role}
                  </h3>
                  <div className="font-mono-tech text-xs text-[var(--accent-a)]">{entry.org}</div>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">{entry.summary}</p>

                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[var(--text)] sm:text-sm">
                    {entry.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: 'var(--accent-b-soft)' }}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {entry.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[var(--line)] bg-white/[0.02] px-3 py-1 font-mono-tech text-[10px] text-[var(--text-muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* PART B — Editorial "THE WORK. RECOGNITION." Block */}
      <div className="mt-16 grid grid-cols-1 gap-8 sm:mt-24 sm:gap-10 lg:mt-28 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.25fr)] lg:gap-12">
        <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <div className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[var(--accent-b-soft)]">
            06 // Honors &amp; Leadership
          </div>
          <h2 className="mt-2 font-display text-[23px] font-extrabold uppercase leading-[1.02] tracking-[-0.03em] sm:text-4xl xl:text-[46px]">
            THE WORK.
            <br />
            <span className="text-[var(--accent-a)]">RECOGNITION.</span>
          </h2>
          <div className="mt-5 flex items-baseline gap-4 sm:mt-6">
            <span className="font-display text-5xl font-extrabold text-[var(--accent-b-bright)] sm:text-6xl">4×</span>
            <p className="max-w-xs text-sm text-[var(--text-muted)]">
              Consecutive Dean&apos;s List semesters earning{' '}
              <strong className="text-[var(--text)]">Anugerah Naib Canselor</strong> across both Diploma and
              Bachelor&apos;s degrees, backed by PETRONAS PESP sponsorship.
            </p>
          </div>
        </div>

        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {RECOGNITIONS.map((item) => (
            <div
              key={item.title}
              className="group grid grid-cols-1 items-start gap-3 py-6 transition hover:bg-black/[0.025] dark:hover:bg-white/[0.02] sm:grid-cols-[1fr_auto] sm:px-4"
            >
              <div>
                <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent-a)]">
                  <Award className="h-3.5 w-3.5 text-[var(--accent-b-soft)]" />
                  <span>
                    {item.category} · {item.issuer}
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-lg font-bold transition group-hover:text-[var(--accent-a)] sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">{item.detail}</p>
              </div>
              <div className="font-mono-tech text-xs font-bold tracking-[0.14em] text-[var(--accent-b-soft)] sm:pt-1">
                {item.year}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
