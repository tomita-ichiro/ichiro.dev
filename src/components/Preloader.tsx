import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onDone: () => void;
}

export function Preloader({ onDone }: PreloaderProps) {
  const [fontsReady, setFontsReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    let active = true;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(false);
      onDoneRef.current();
      return;
    }

    const fallback = setTimeout(() => {
      if (active) setFontsReady(true);
    }, 600);

    if (document.fonts && document.fonts.load) {
      Promise.all([
        document.fonts.load('800 48px "Syne"'),
        document.fonts.load('500 12px "JetBrains Mono"'),
        document.fonts.ready,
      ])
        .catch(() => {})
        .finally(() => {
          if (active) {
            clearTimeout(fallback);
            setFontsReady(true);
          }
        });
    } else {
      setFontsReady(true);
    }

    return () => {
      active = false;
      clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    if (!fontsReady || !visible) return;

    const start = performance.now();
    const duration = 950;
    let raf = 0;
    let closeTimer = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        closeTimer = window.setTimeout(() => {
          setVisible(false);
          onDoneRef.current();
        }, 180);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(closeTimer);
    };
  }, [fontsReady, visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--bg)] text-[var(--text)]"
        >
          <div className="pointer-events-none absolute inset-0 hero-top-arc opacity-75" />
          <div className="pointer-events-none absolute inset-0 hero-bottom-glow opacity-75" />
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: fontsReady ? 1 : 0, y: fontsReady ? 0 : 8 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 flex flex-col items-center gap-6 px-6"
          >
            <div className="text-center font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[var(--text-muted)] sm:text-[11px] sm:tracking-[0.35em]">
              ICHIRO.DEV // INITIALIZING PORTFOLIO
            </div>
            <div className="font-display text-4xl font-extrabold tracking-[0.14em] sm:text-6xl">
              ICHIRO<span className="text-[var(--accent-b-bright)]">.</span>
            </div>
            <div className="h-[2px] w-56 overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
              <div
                className="h-full transition-all duration-75"
                style={{ width: `${progress}%`, background: 'var(--accent-grad-h)' }}
              />
            </div>
            <div className="font-mono-tech text-xs text-[var(--text-muted)]">{String(progress).padStart(3, '0')}%</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
