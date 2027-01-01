import { useState, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Terminal, Menu, X, ArrowUpRight, VolumeX, Music2 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: (e: MouseEvent<HTMLButtonElement>) => void;
  onOpenTerminal: () => void;
  onOpenMessage: () => void;
  musicPlaying: boolean;
  musicHintVisible: boolean;
  musicAutoplayBlocked: boolean;
  onToggleMusic: () => void;
  onDismissMusicHint: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({
  theme,
  onToggleTheme,
  onOpenTerminal,
  onOpenMessage,
  musicPlaying,
  musicHintVisible,
  musicAutoplayBlocked,
  onToggleMusic,
  onDismissMusicHint,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] z-50 flex justify-center px-3 sm:top-4 sm:px-4">
        <div className="relative flex w-full max-w-5xl justify-center">
          <nav
            aria-label="Primary navigation"
            className="glass-panel flex w-full items-center justify-between gap-1.5 rounded-full px-2.5 py-2 shadow-[0_8px_28px_rgba(11,16,27,0.08)] dark:shadow-[0_14px_45px_rgba(0,0,0,0.42)] sm:gap-2 sm:px-3"
          >
            {/* Brand Monogram */}
            <a
              href="#top"
              className="group flex items-center gap-2 rounded-full pl-0.5 pr-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-a)] sm:gap-2.5 sm:pl-1 sm:pr-2"
            >
              <span
                className="flex h-8 w-8 items-center justify-center rounded-full font-display text-[11px] font-extrabold tracking-wider text-white shadow-[0_0_22px_rgba(37,99,235,0.42)] transition-transform duration-300 group-hover:scale-105 sm:h-9 sm:w-9 sm:text-xs"
                style={{ background: 'var(--accent-grad)' }}
              >
                {PROFILE.monogram}
              </span>
              <span className="font-display text-xs font-bold uppercase tracking-[0.14em] sm:text-sm">
                ICHIRO<span className="text-[var(--accent-b-bright)]">.</span>
              </span>
            </a>

            {/* Desktop Links */}
            <ul className="hidden items-center gap-1 md:flex">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="rounded-full px-3.5 py-1.5 font-mono-tech text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)] transition-colors duration-150 hover:bg-black/[0.045] hover:text-[var(--text)] dark:hover:bg-white/5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Action Controls */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onOpenTerminal}
                title="Open Command Palette & Terminal (Ctrl+K)"
                className="hidden items-center gap-1.5 rounded-full border border-[var(--line)] bg-white/[0.03] px-3 py-1.5 font-mono-tech text-[11px] text-[var(--text-muted)] transition hover:border-[var(--accent-a)] hover:text-[var(--text)] sm:inline-flex"
              >
                <Terminal className="h-3.5 w-3.5 text-[var(--accent-a)]" />
                <span>⌘K</span>
              </button>

              {/* Top-Right Music Toggle */}
              <div className="relative" data-music-control="true">
                <button
                  type="button"
                  onClick={onToggleMusic}
                  aria-label={musicPlaying ? 'Turn off background music' : 'Turn on background music'}
                  aria-pressed={musicPlaying}
                  title={musicPlaying ? 'Music ON · Click to mute' : 'Music OFF · Click to play'}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                    musicPlaying
                      ? 'border-[var(--accent-a)] bg-[var(--accent-a)]/12 text-[var(--accent-a)] shadow-[0_0_16px_rgba(37,99,235,0.34)]'
                      : 'border-[var(--line)] bg-white/[0.03] text-[var(--text-muted)] hover:border-[var(--accent-b-bright)] hover:text-[var(--text)]'
                  }`}
                >
                  {musicPlaying ? (
                    <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                      <span className="eq-bar-1 h-full w-[2.5px] origin-bottom rounded-full bg-current" />
                      <span className="eq-bar-2 h-full w-[2.5px] origin-bottom rounded-full bg-current" />
                      <span className="eq-bar-3 h-full w-[2.5px] origin-bottom rounded-full bg-current" />
                    </span>
                  ) : (
                    <VolumeX className="h-4 w-4" />
                  )}
                </button>

                {/* One-time initial floating music toast directly beneath top-right icon (Desktop sm+) */}
                <AnimatePresence>
                  {musicHintVisible && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.95 }}
                      transition={{ duration: 0.25 }}
                      className="glass-panel absolute right-0 top-12 z-50 hidden w-64 rounded-2xl p-3 shadow-2xl sm:block"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-a)]/15 text-[var(--accent-a)]">
                            <Music2 className="h-3.5 w-3.5" />
                          </span>
                          <div>
                            <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-a)]">
                              {musicPlaying ? 'Background Music On' : 'Audio Ready'}
                            </div>
                            <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)]">
                              {musicPlaying
                                ? 'Use the music icon in the top bar anytime to turn off the sound.'
                                : musicAutoplayBlocked
                                  ? 'Browser paused autoplay. Tap the music icon in the top bar to play.'
                                  : 'Tap the music icon in the top bar to toggle background music.'}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={onDismissMusicHint}
                          aria-label="Dismiss audio tip"
                          className="text-[var(--text-muted)] transition hover:text-[var(--text)]"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Theme Toggle */}
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-white/[0.03] text-[var(--text)] transition hover:border-[var(--accent-b-bright)]"
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4 text-[var(--accent-a)]" />
                ) : (
                  <Moon className="h-4 w-4 text-[var(--accent-a)]" />
                )}
              </button>

              <button
                type="button"
                onClick={onOpenMessage}
                className="pressable hidden items-center gap-1.5 rounded-full bg-[var(--text)] px-4 py-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--bg)] hover:opacity-90 sm:inline-flex"
              >
                <span>Hire Me</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle mobile menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] md:hidden"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Bottom Music Toast (Rendered Outside glass-panel Backdrop-Filter Containing Block!) */}
      <AnimatePresence>
        {musicHintVisible && !mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            data-music-control="true"
            className="glass-panel fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 rounded-2xl p-3 shadow-2xl sm:hidden"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-a)]/15 text-[var(--accent-a)]">
                  <Music2 className="h-3.5 w-3.5" />
                </span>
                <div>
                  <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-a)]">
                    {musicPlaying ? 'Background Music On' : 'Audio Ready'}
                  </div>
                  <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)]">
                    {musicPlaying
                      ? 'Use the music icon in the top bar anytime to turn off the sound.'
                      : musicAutoplayBlocked
                        ? 'Browser paused autoplay. Tap the music icon in the top bar to play.'
                        : 'Tap the music icon in the top bar to toggle background music.'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onDismissMusicHint}
                aria-label="Dismiss audio tip"
                className="text-[var(--text-muted)] transition hover:text-[var(--text)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="glass-panel fixed inset-x-4 top-20 z-40 rounded-3xl p-5 shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--text)] hover:bg-white/5"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[var(--line)] pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenTerminal();
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[var(--line)] px-3 py-2.5 font-mono-tech text-xs"
                >
                  <Terminal className="h-3.5 w-3.5 text-[var(--accent-a)]" />
                  Terminal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenMessage();
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-[var(--text)] px-3 py-2.5 font-mono-tech text-xs font-semibold text-[var(--bg)]"
                >
                  Hire Me
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
