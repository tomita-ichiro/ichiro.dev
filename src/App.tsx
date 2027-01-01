// Copyright (c) 2026 Ichiro Tomita (https://ichiro.dev). All Rights Reserved.
import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import Lenis from 'lenis';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WorkGallery } from './components/WorkGallery';
import { ArchitectureExplorer } from './components/ArchitectureExplorer';
import { CapabilitiesSkills } from './components/CapabilitiesSkills';
import { AboutLanyard } from './components/AboutLanyard';
import { JourneyRecognition } from './components/JourneyRecognition';
import { ContactSection } from './components/ContactSection';
import { MessageDrawer } from './components/MessageDrawer';
import { CommandTerminal } from './components/CommandTerminal';
import { PROFILE } from './data/portfolioData';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [messageOpen, setMessageOpen] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);

  // Background music state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicHintVisible, setMusicHintVisible] = useState(false);
  const [musicAutoplayBlocked, setMusicAutoplayBlocked] = useState(false);
  const musicHintShownRef = useRef(false);
  const userManuallyMutedRef = useRef(false);

  // 1. Silky Hermes-style inertia scroll + smooth section navigation via Lenis
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.18,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    const scrollToHash = (hash: string) => {
      if (!hash || hash === '#') return;
      if (hash === '#top') {
        if (lenis) {
          lenis.scrollTo(0, {
            duration: 1.3,
            easing: (t: number) => 1 - Math.pow(1 - t, 4),
          });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        window.history.replaceState(null, '', '#top');
        return;
      }

      const target = document.querySelector(hash) as HTMLElement | null;
      if (target) {
        if (lenis) {
          lenis.scrollTo(target, {
            offset: -44,
            duration: 1.35,
            easing: (t: number) => 1 - Math.pow(1 - t, 4),
          });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
        window.history.replaceState(null, '', hash);
      }
    };

    const onAnchorClick = (ev: globalThis.MouseEvent) => {
      const link = (ev.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      ev.preventDefault();
      scrollToHash(hash);
    };

    const onCustomScroll = (ev: Event) => {
      const hash = (ev as CustomEvent<string>).detail;
      if (typeof hash === 'string') scrollToHash(hash);
    };

    let lockCount = 0;
    const onScrollLock = (ev: Event) => {
      const shouldLock = Boolean((ev as CustomEvent<boolean>).detail);
      lockCount = Math.max(0, lockCount + (shouldLock ? 1 : -1));
      if (lockCount > 0) {
        lenis?.stop();
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
      } else {
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        lenis?.start();
      }
    };

    document.addEventListener('click', onAnchorClick);
    window.addEventListener('portfolio:scroll', onCustomScroll);
    window.addEventListener('portfolio:scroll-lock', onScrollLock);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      window.removeEventListener('portfolio:scroll', onCustomScroll);
      window.removeEventListener('portfolio:scroll-lock', onScrollLock);
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      if (rafId) cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, []);

  // 2. Sync root theme class
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('light', theme === 'light');
    root.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  // 3. Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // 4. Background Music Setup — Start Immediately During Loading Screen + First-Gesture Fallback
  const showInitialMusicHint = useCallback(() => {
    if (musicHintShownRef.current) return;
    musicHintShownRef.current = true;
    setMusicHintVisible(true);
    setTimeout(() => {
      setMusicHintVisible(false);
    }, 5500);
  }, []);

  useEffect(() => {
    if (!PROFILE.audioPath) return;
    const audio = new Audio(PROFILE.audioPath);
    audio.loop = true;
    audio.volume = 0.22;
    audio.preload = 'auto';
    audioRef.current = audio;

    let interactionCleaned = false;
    const tryStartImmediate = async () => {
      if (userManuallyMutedRef.current || !audioRef.current) return;
      try {
        await audioRef.current.play();
        setMusicPlaying(true);
        setMusicAutoplayBlocked(false);
      } catch {
        setMusicPlaying(false);
        setMusicAutoplayBlocked(true);
      }
    };

    // Attempt playback right away during the loading screen
    tryStartImmediate();

    // If browser autoplay policy blocks cold-visit sound, unlock on first gesture anywhere (even during preloader)
    const onFirstGesture = (ev: Event) => {
      if (interactionCleaned) return;
      const target = ev.target as HTMLElement | null;
      if (target && target.closest('[data-music-control="true"]')) return;
      interactionCleaned = true;
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
      window.removeEventListener('touchstart', onFirstGesture);
      if (!userManuallyMutedRef.current && audioRef.current && audioRef.current.paused) {
        audioRef.current
          .play()
          .then(() => {
            setMusicPlaying(true);
            setMusicAutoplayBlocked(false);
          })
          .catch(() => {});
      }
    };

    window.addEventListener('pointerdown', onFirstGesture);
    window.addEventListener('keydown', onFirstGesture);
    window.addEventListener('touchstart', onFirstGesture, { passive: true });

    return () => {
      interactionCleaned = true;
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
      window.removeEventListener('touchstart', onFirstGesture);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Show the sleek icon-only tip once right as the preloader exits
  useEffect(() => {
    if (!preloaderDone) return;
    showInitialMusicHint();
  }, [preloaderDone, showInitialMusicHint]);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      userManuallyMutedRef.current = true;
      audio.pause();
      setMusicPlaying(false);
      setMusicHintVisible(false);
    } else {
      userManuallyMutedRef.current = false;
      audio
        .play()
        .then(() => {
          setMusicPlaying(true);
          setMusicAutoplayBlocked(false);
          setMusicHintVisible(false);
        })
        .catch(() => {
          setMusicPlaying(false);
        });
    }
  }, []);

  // 5. Consistent Button-Center Circular-Wipe Dark <-> Light Transition (Identical in Chrome & Antigravity!)
  const toggleTheme = useCallback(
    (e?: MouseEvent<HTMLButtonElement>) => {
      const next: 'dark' | 'light' = theme === 'dark' ? 'light' : 'dark';
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };

      // Always anchor the radial origin to the exact geometric center of the toggle button
      let x = window.innerWidth - 130;
      let y = 36;
      if (e && e.currentTarget) {
        const rect = e.currentTarget.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      }

      if (!doc.startViewTransition || prefersReduced) {
        setTheme(next);
        return;
      }

      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      const transition = doc.startViewTransition(() => {
        // Synchronous DOM class + React commit so snapshot matches 100% cleanly before animating
        const root = document.documentElement;
        root.classList.toggle('light', next === 'light');
        root.classList.toggle('dark', next === 'dark');
        flushSync(() => {
          setTheme(next);
        });
      });

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 860,
            delay: 55,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            fill: 'both',
            pseudoElement: '::view-transition-new(root)',
          },
        );
      });
    },
    [theme],
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--text)]">
      <Preloader onDone={() => setPreloaderDone(true)} />
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenMessage={() => setMessageOpen(true)}
        musicPlaying={musicPlaying}
        musicHintVisible={musicHintVisible}
        musicAutoplayBlocked={musicAutoplayBlocked}
        onToggleMusic={toggleMusic}
        onDismissMusicHint={() => setMusicHintVisible(false)}
      />

      <main>
        <Hero onOpenTerminal={() => setTerminalOpen(true)} />
        <WorkGallery />
        <ArchitectureExplorer />
        <CapabilitiesSkills />
        <AboutLanyard theme={theme} />
        <JourneyRecognition />
        <ContactSection />
      </main>

      <MessageDrawer open={messageOpen} onClose={() => setMessageOpen(false)} />
      <CommandTerminal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onToggleTheme={() => toggleTheme()}
        onToggleMusic={toggleMusic}
        onOpenMessage={() => setMessageOpen(true)}
      />
    </div>
  );
}

export default App;
