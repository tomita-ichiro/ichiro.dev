import { useState } from 'react';
import { motion } from 'framer-motion';
import { CAPABILITIES, SKILLS, type SkillGroup } from '../data/portfolioData';

const SKILL_GROUPS: SkillGroup[] = ['All', 'Languages', 'AI & Automation', 'Cybersecurity & OT', 'Data & Cloud'];

export function CapabilitiesSkills() {
  const [group, setGroup] = useState<SkillGroup>('All');
  const visibleSkills = group === 'All' ? SKILLS : SKILLS.filter((s) => s.group === group);

  return (
    <section id="skills" className="relative mx-auto max-w-[1320px] px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)]">
        {/* LEFT — Editorial Title + Filterable Tech Tile Grid */}
        <motion.div
          initial={{ opacity: 0.85, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[var(--accent-b-soft)]">
            03 // Capabilities &amp; Stack
          </div>
          <h2 className="mt-2 font-display text-[26px] font-extrabold uppercase tracking-[-0.03em] sm:text-5xl">
            What I <span className="text-[var(--accent-a)]">Build.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Combining full-stack software engineering, practical AI &amp; workflow automation, and hands-on
            cybersecurity / OT telemetry hardening.
          </p>

          <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1 sm:mt-6 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {SKILL_GROUPS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setGroup(item)}
                className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] transition ${
                  group === item
                    ? 'bg-[var(--text)] font-semibold text-[var(--bg)]'
                    : 'glass-panel text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <motion.div layout className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:grid-cols-3 sm:gap-3">
            {visibleSkills.map((skill) => (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="glass-panel group flex h-full flex-col justify-between rounded-2xl p-3 transition hover:-translate-y-0.5 hover:border-[var(--accent-a)]/65 sm:p-3.5"
              >
                <div className="font-mono-tech text-[8.5px] uppercase tracking-[0.14em] text-[var(--accent-b-soft)] sm:text-[9px] sm:tracking-[0.16em]">
                  {skill.tag}
                </div>
                <div className="mt-1 font-display text-[12.5px] font-bold leading-snug sm:text-sm">{skill.name}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT — Numbered Editorial Capability Pillars */}
        <div className="flex flex-col gap-4 sm:gap-5">
          {CAPABILITIES.map((cap, i) => (
            <motion.article
              key={cap.num}
              initial={{ opacity: 0.85, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.26, delay: i * 0.04, ease: [0.23, 1, 0.32, 1] }}
              className="glass-panel group relative overflow-hidden rounded-3xl p-5 transition duration-200 hover:border-[var(--line-strong)] sm:p-8"
            >
              <div className="pointer-events-none absolute right-4 top-3 font-display text-[64px] font-extrabold leading-none text-editorial-stroke opacity-45 transition duration-500 group-hover:opacity-80 sm:-right-4 sm:-top-6 sm:text-[110px]">
                {cap.num}
              </div>

              <div className="relative z-10">
                <div className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-a)]">
                  PILLAR {cap.num}
                </div>
                <h3 className="mt-2 pr-14 font-display text-lg font-bold leading-snug sm:pr-0 sm:text-2xl">
                  {cap.title}
                </h3>
                <p className="mt-2.5 max-w-xl text-xs leading-relaxed text-[var(--text-muted)] sm:mt-3 sm:text-sm">
                  {cap.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                  {cap.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[var(--line)] bg-white/[0.03] px-2.5 py-1 font-mono-tech text-[10px] text-[var(--text)] sm:px-3 sm:text-[11px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
