import { useEffect, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send } from 'lucide-react';
import { submitContactMessage } from './ContactSection';

interface MessageDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function MessageDrawer({ open, onClose }: MessageDrawerProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSending(true);
    setStatus('Sending...');
    try {
      const res = await submitContactMessage({ name: name.trim(), email: email.trim(), message: message.trim() });
      setStatus(res.note);
      if (res.ok && res.mode === 'web3forms') {
        setName('');
        setEmail('');
        setMessage('');
      }
    } catch {
      setStatus('Could not send right now. Please try the Contact section or direct email.');
    } finally {
      setSending(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.96 }}
          data-lenis-prevent
          className="glass-panel fixed inset-x-3 bottom-3 z-[75] max-h-[85dvh] overflow-y-auto overscroll-contain rounded-3xl shadow-[0_25px_70px_rgba(0,0,0,0.65)] sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[390px]"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--bg-elevated)]/90 px-5 py-3.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-b-bright)]" />
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em]">
                Send Me a Message
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close message drawer"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--line)] text-[var(--text-muted)] hover:text-[var(--text)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5 p-5">
            <div>
              <label className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="mt-1 w-full rounded-xl border border-[var(--line)] bg-white/[0.03] px-3.5 py-2.5 text-base text-[var(--text)] outline-none focus:border-[var(--accent-a)] sm:text-xs"
              />
            </div>
            <div>
              <label className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-xl border border-[var(--line)] bg-white/[0.03] px-3.5 py-2.5 text-base text-[var(--text)] outline-none focus:border-[var(--accent-a)] sm:text-xs"
              />
            </div>
            <div>
              <label className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Message
              </label>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your role or project..."
                className="mt-1 w-full resize-none rounded-xl border border-[var(--line)] bg-white/[0.03] px-3.5 py-2.5 text-base text-[var(--text)] outline-none focus:border-[var(--accent-b-bright)] sm:text-xs"
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-white"
              style={{ background: 'var(--accent-grad-h)' }}
            >
              <Send className="h-3.5 w-3.5" />
              {sending ? 'Sending...' : 'Send Message'}
            </button>
            {status && <p className="text-[11px] leading-relaxed text-[var(--accent-a)]">{status}</p>}
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
