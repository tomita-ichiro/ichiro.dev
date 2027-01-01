import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TermIcon, Search, X, ArrowRight } from 'lucide-react';
import { PROFILE, PROJECTS, RECOGNITIONS } from '../data/portfolioData';

interface CommandTerminalProps {
  open: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onToggleMusic: () => void;
  onOpenMessage: () => void;
}

interface TermLine {
  kind: 'cmd' | 'out' | 'accent';
  text: string;
}

const QUICK_ACTIONS = [
  { label: 'Jump to Selected Work (15 Repos)', href: '#work', tag: 'Section' },
  { label: 'Jump to Interactive Architecture Explorer', href: '#architecture', tag: 'Section' },
  { label: 'Jump to Skills & Capabilities', href: '#skills', tag: 'Section' },
  { label: 'Jump to About & 3D Swinging Lanyard', href: '#about', tag: 'Section' },
  { label: 'Jump to Journey Timeline & Awards', href: '#journey', tag: 'Section' },
  { label: 'Jump to Contact & Web3Forms', href: '#contact', tag: 'Section' },
  { label: 'Download Resume PDF', action: 'resume', tag: 'Action' },
  { label: 'Copy Email (ichiro051202@gmail.com)', action: 'copy', tag: 'Action' },
  { label: 'Toggle Background Music', action: 'music', tag: 'Action' },
  { label: 'Toggle Dark / Light Theme', action: 'theme', tag: 'Action' },
  { label: 'Open Quick Message Drawer', action: 'message', tag: 'Action' },
];

export function CommandTerminal({
  open,
  onClose,
  onToggleTheme,
  onToggleMusic,
  onOpenMessage,
}: CommandTerminalProps) {
  const [mode, setMode] = useState<'palette' | 'terminal'>('terminal');
  const [query, setQuery] = useState('');
  const [cmdInput, setCmdInput] = useState('');
  const [history, setHistory] = useState<TermLine[]>([
    { kind: 'accent', text: 'ICHIRO.DEV // INTERACTIVE PORTFOLIO SHELL v2.1' },
    { kind: 'out', text: 'Type "help" to list commands (whoami, projects, skills, shrdc, awards, music, neofetch).' },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, open]);

  useEffect(() => {
    if (!open) return;
    window.dispatchEvent(new CustomEvent('portfolio:scroll-lock', { detail: true }));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.dispatchEvent(new CustomEvent('portfolio:scroll-lock', { detail: false }));
    };
  }, [open, onClose]);

  function runAction(action?: string, href?: string) {
    if (href) {
      window.dispatchEvent(new CustomEvent('portfolio:scroll', { detail: href }));
      onClose();
      return;
    }
    if (action === 'resume') {
      const a = document.createElement('a');
      a.href = PROFILE.resumePath;
      a.download = 'Ichiro-Tomita-Resume.pdf';
      a.click();
      onClose();
    } else if (action === 'copy') {
      navigator.clipboard?.writeText(PROFILE.email);
      onClose();
    } else if (action === 'theme') {
      onToggleTheme();
    } else if (action === 'music') {
      onToggleMusic();
    } else if (action === 'message') {
      onClose();
      onOpenMessage();
    }
  }

  function handleCommand(e: FormEvent) {
    e.preventDefault();
    const raw = cmdInput.trim();
    if (!raw) return;
    const cmd = raw.toLowerCase();
    const next: TermLine[] = [...history, { kind: 'cmd', text: `ichiro@ichiro.dev:~$ ${raw}` }];

    if (cmd === 'clear') {
      setHistory([]);
      setCmdInput('');
      return;
    }

    if (cmd === 'help') {
      next.push({
        kind: 'out',
        text: 'Commands: whoami | projects | skills | shrdc | awards | contact | resume | music | theme | neofetch | sudo hire ichiro | clear',
      });
    } else if (cmd === 'whoami') {
      next.push({
        kind: 'accent',
        text: `${PROFILE.name} (${PROFILE.domain}) — UiTM BSc CS (Hons.) CGPA 3.79 (ANC) | PETRONAS PESP Scholar`,
      });
      next.push({
        kind: 'out',
        text: 'Former Bank Islam Software Dev Intern · Completed SHRDC OT Cybersecurity & AI Automation Programme · Selangor, Malaysia.',
      });
    } else if (cmd === 'projects') {
      PROJECTS.forEach((p) =>
        next.push({ kind: 'out', text: `[${p.index}] ${p.shortTitle} (${p.category}) -> ${p.githubUrl}` }),
      );
    } else if (cmd === 'skills') {
      next.push({
        kind: 'out',
        text: 'Core: Python, TypeScript/JS, Dart/Flutter, Java, PHP, SQL | AI & Automation: n8n, Hermes Agent, PGVector RAG, Node-RED, Power Automate, Azure AI | Security/OT: Wazuh, OPNsense, mTLS MQTT, Siemens S7-1200.',
      });
    } else if (cmd === 'shrdc') {
      next.push({
        kind: 'accent',
        text: 'SHRDC MARA EEP — Cybersecurity & Network Analytics for Industry 4.0 (Oct–Dec 2026)',
      });
      next.push({
        kind: 'out',
        text: 'Hands-on training & Operation Sentinel Cell+ capstone covering 6-workflow n8n HITL AI SOC, Smart Factory PGVector RAG, Hermes Agent skills & cron, Wazuh SIEM/FIM rules, OPNsense VLANs, Siemens S7-1214C hardening, Aedes mTLS MQTT, and an authenticated Three.js 3D Digital Twin.',
      });
    } else if (cmd === 'awards') {
      RECOGNITIONS.slice(0, 4).forEach((r) =>
        next.push({ kind: 'out', text: `• [${r.year}] ${r.title} (${r.issuer})` }),
      );
    } else if (cmd === 'contact') {
      next.push({
        kind: 'out',
        text: `Domain: https://ichiro.dev | Email: ${PROFILE.email} | GitHub: ${PROFILE.github} | LinkedIn: ${PROFILE.linkedin}`,
      });
    } else if (cmd === 'resume') {
      next.push({ kind: 'accent', text: 'Downloading Ichiro-Tomita-Resume.pdf...' });
      runAction('resume');
    } else if (cmd === 'music') {
      onToggleMusic();
      next.push({ kind: 'accent', text: 'Toggled background music.' });
    } else if (cmd === 'theme') {
      onToggleTheme();
      next.push({ kind: 'accent', text: 'Toggled portfolio theme.' });
    } else if (cmd === 'neofetch') {
      next.push({ kind: 'accent', text: '  ___ _____   Host: https://ichiro.dev' });
      next.push({ kind: 'out', text: ' |_ _|_   _|  Focus: AI & Workflow Automation · Backend · OT Security' });
      next.push({ kind: 'out', text: '  | |  | |    Stack: React + Three.js R3F + Lenis + Cloudflare' });
      next.push({ kind: 'out', text: ' |___| |_|    Status: Open to Full-Time Roles (Malaysia)' });
    } else if (cmd === 'sudo hire ichiro') {
      next.push({ kind: 'accent', text: '[ACCESS GRANTED] Opening quick message drawer to start the conversation!' });
      setTimeout(() => {
        onClose();
        onOpenMessage();
      }, 650);
    } else {
      next.push({ kind: 'out', text: `Command not found: "${raw}". Type "help" for available commands.` });
    }

    setHistory(next);
    setCmdInput('');
  }

  const filteredActions = QUICK_ACTIONS.filter((a) => a.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-lenis-prevent
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="glass-panel max-h-[88dvh] w-full max-w-2xl overflow-hidden rounded-3xl shadow-2xl"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--bg-elevated)]/90 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMode('terminal')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] transition ${
                    mode === 'terminal' ? 'font-semibold text-white' : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                  style={mode === 'terminal' ? { background: 'var(--accent-grad-h)' } : undefined}
                >
                  <TermIcon className="h-3.5 w-3.5" />
                  Terminal
                </button>
                <button
                  type="button"
                  onClick={() => setMode('palette')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] transition ${
                    mode === 'palette' ? 'font-semibold text-white' : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                  style={mode === 'palette' ? { background: 'var(--accent-grad-h)' } : undefined}
                >
                  <Search className="h-3.5 w-3.5" />
                  Quick Jump
                </button>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command modal"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] text-[var(--text-muted)] hover:text-[var(--text)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {mode === 'terminal' ? (
              <div className="bg-[#050711] p-4 font-mono-tech text-xs text-[#e2ecf8] sm:p-5">
                <div
                  data-lenis-prevent
                  className="h-64 space-y-2 overflow-y-auto overscroll-contain pr-2 sm:h-72"
                  style={{ WebkitOverflowScrolling: 'touch' }}
                >
                  {history.map((line, i) => (
                    <div
                      key={i}
                      className={`whitespace-pre-wrap break-words leading-relaxed ${
                        line.kind === 'cmd'
                          ? 'font-semibold text-[#3b82f6]'
                          : line.kind === 'accent'
                            ? 'font-semibold text-[#f472b6]'
                            : 'text-[#b5c5da]'
                      }`}
                    >
                      {line.text}
                    </div>
                  ))}
                  <div ref={endRef} />
                </div>

                <form onSubmit={handleCommand} className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3">
                  <span className="shrink-0 text-[#f472b6]">ichiro:~$</span>
                  <input
                    autoFocus
                    type="text"
                    value={cmdInput}
                    onChange={(e) => setCmdInput(e.target.value)}
                    placeholder="help, whoami, projects, music, neofetch..."
                    className="w-full bg-transparent text-base text-white outline-none placeholder:text-white/30 sm:text-xs"
                  />
                </form>
              </div>
            ) : (
              <div className="p-4">
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search sections, resume, music, email, theme..."
                  className="w-full rounded-xl border border-[var(--line)] bg-white/[0.03] px-4 py-3 text-base text-[var(--text)] outline-none focus:border-[var(--accent-a)] sm:text-sm"
                />
                <div
                  data-lenis-prevent
                  className="mt-3 max-h-64 space-y-1.5 overflow-y-auto overscroll-contain sm:max-h-72"
                  style={{ WebkitOverflowScrolling: 'touch' }}
                >
                  {filteredActions.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => runAction(item.action, item.href)}
                      className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm transition hover:bg-white/5"
                    >
                      <span>{item.label}</span>
                      <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-a)]">
                        {item.tag}
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
