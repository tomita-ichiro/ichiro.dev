import { useState, type FormEvent } from 'react';
import { Copy, Check, Download, Send, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubSolidIcon, LinkedInSolidIcon, MailSolidIcon } from './BrandIcons';

export async function submitContactMessage(payload: {
  name: string;
  email: string;
  message: string;
}): Promise<{ mode: 'web3forms' | 'mailto'; ok: boolean; note: string }> {
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

  if (!accessKey || !accessKey.trim()) {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${payload.name}`);
    const body = encodeURIComponent(
      `Name: ${payload.name}\nEmail: ${payload.email}\n\nMessage:\n${payload.message}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    return {
      mode: 'mailto',
      ok: true,
      note: 'Opened your email app with a pre-filled draft. Add VITE_WEB3FORMS_KEY in .env.local to send directly without leaving the page.',
    };
  }

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: accessKey.trim(),
      subject: `Portfolio Inquiry from ${payload.name} (ichiro.dev)`,
      from_name: payload.name,
      replyto: payload.email,
      email: payload.email,
      message: payload.message,
      botcheck: '',
    }),
  });

  const data = (await res.json()) as { success?: boolean; message?: string };
  if (res.ok && data.success) {
    return { mode: 'web3forms', ok: true, note: 'Message sent! Ichiro will reply to your email soon.' };
  }
  return {
    mode: 'web3forms',
    ok: false,
    note: data.message || `Could not send message right now. You can email ${PROFILE.email} directly.`,
  };
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ state: 'idle' | 'sending' | 'ok' | 'err'; text: string }>({
    state: 'idle',
    text: '',
  });

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setStatus({ state: 'sending', text: 'Sending message...' });
    try {
      const res = await submitContactMessage({ name: name.trim(), email: email.trim(), message: message.trim() });
      setStatus({ state: res.ok ? 'ok' : 'err', text: res.note });
      if (res.ok && res.mode === 'web3forms') {
        setName('');
        setEmail('');
        setMessage('');
      }
    } catch {
      setStatus({
        state: 'err',
        text: `Network error. Please email ${PROFILE.email} directly.`,
      });
    }
  }

  return (
    <section id="contact" className="relative mx-auto max-w-[1320px] px-4 pb-10 pt-10 sm:px-6 sm:pt-12 lg:px-8">
      <div className="glass-panel relative overflow-hidden rounded-[1.75rem] p-5 sm:rounded-[2rem] sm:p-8 lg:p-10">
        <div
          className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full blur-[100px] opacity-25"
          style={{ backgroundColor: 'var(--accent-b)' }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full blur-[100px] opacity-25"
          style={{ backgroundColor: 'var(--accent-a)' }}
        />

        <div className="relative z-10 grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
          {/* LEFT — Editorial Heading + Direct Channels with Solid White Icons */}
          <div className="flex min-w-0 flex-col justify-between">
            <div>
              <div className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[var(--accent-b-soft)]">
                07 // Get In Touch
              </div>
              <h2 className="mt-2 font-display text-[25px] font-extrabold uppercase leading-[0.98] tracking-[-0.03em] sm:text-5xl xl:text-[52px]">
                LET&apos;S
                <br />
                WORK
                <br />
                <span className="text-[var(--accent-a)]">TOGETHER.</span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
                Open to full-time roles in{' '}
                <strong className="text-[var(--text)]">Backend / Full-Stack Engineering</strong>,{' '}
                <strong className="text-[var(--text)]">AI &amp; Workflow Automation</strong>, and{' '}
                <strong className="text-[var(--text)]">Cybersecurity / OT Security</strong>.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-6 sm:gap-3">
                <a
                  href={PROFILE.resumePath}
                  download="Ichiro-Tomita-Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--text)] px-5 py-2.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--bg)] transition hover:opacity-90 sm:px-6 sm:py-3 sm:text-xs sm:tracking-[0.14em]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Resume
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] px-4 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] transition hover:border-[var(--accent-a)] sm:px-5 sm:py-3 sm:text-xs sm:tracking-[0.14em]"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#22c55e]" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Email Copied!' : 'Copy Email'}
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-2.5 sm:mt-8 sm:space-y-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-center justify-between gap-2 rounded-2xl border border-[var(--line)] bg-white/[0.02] px-3.5 py-3 transition hover:border-[var(--accent-a)] sm:px-4 sm:py-3.5"
              >
                <div className="flex min-w-0 items-center gap-3 sm:gap-3.5">
                  <MailSolidIcon className="h-4 w-4 shrink-0 text-[var(--text)] transition group-hover:scale-110 sm:h-5 sm:w-5" />
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.16em] text-[var(--text-muted)] sm:text-[10px] sm:tracking-[0.18em]">
                      01 · Email
                    </div>
                    <div className="truncate font-mono-tech text-[11px] sm:text-sm">{PROFILE.email}</div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-2 rounded-2xl border border-[var(--line)] bg-white/[0.02] px-3.5 py-3 transition hover:border-[var(--accent-a)] sm:px-4 sm:py-3.5"
              >
                <div className="flex min-w-0 items-center gap-3 sm:gap-3.5">
                  <GitHubSolidIcon className="h-4 w-4 shrink-0 text-[var(--text)] transition group-hover:scale-110 sm:h-5 sm:w-5" />
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.16em] text-[var(--text-muted)] sm:text-[10px] sm:tracking-[0.18em]">
                      02 · GitHub
                    </div>
                    <div className="truncate font-mono-tech text-[11px] sm:text-sm">github.com/{PROFILE.githubHandle}</div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-2 rounded-2xl border border-[var(--line)] bg-white/[0.02] px-3.5 py-3 transition hover:border-[var(--accent-a)] sm:px-4 sm:py-3.5"
              >
                <div className="flex min-w-0 items-center gap-3 sm:gap-3.5">
                  <LinkedInSolidIcon className="h-4 w-4 shrink-0 text-[var(--text)] transition group-hover:scale-110 sm:h-5 sm:w-5" />
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.16em] text-[var(--text-muted)] sm:text-[10px] sm:tracking-[0.18em]">
                      03 · LinkedIn
                    </div>
                    <div className="truncate font-mono-tech text-[11px] sm:text-sm">linkedin.com/{PROFILE.linkedinHandle}</div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
              </a>
            </div>
          </div>

          {/* RIGHT — Built-in Web3Forms Email Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)]/85 p-4 sm:rounded-3xl sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent-a)]">
                  Direct Email Form
                </span>
              </div>
              <h3 className="mt-1.5 font-display text-xl font-bold sm:text-2xl">Send a Message</h3>

              <div className="mt-5 space-y-4 sm:mt-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name or company"
                    className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-white/[0.03] px-4 py-3 text-base text-[var(--text)] outline-none transition focus:border-[var(--accent-a)] sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-white/[0.03] px-4 py-3 text-base text-[var(--text)] outline-none transition focus:border-[var(--accent-a)] sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-msg"
                    className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, project, or collaboration..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-[var(--line)] bg-white/[0.03] px-4 py-3 text-base text-[var(--text)] outline-none transition focus:border-[var(--accent-b-bright)] sm:text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="submit"
                disabled={status.state === 'sending'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-lg transition hover:opacity-95 disabled:opacity-60"
                style={{ background: 'var(--accent-grad-h)' }}
              >
                <Send className="h-3.5 w-3.5" />
                {status.state === 'sending' ? 'Sending...' : 'Send Message'}
              </button>

              {status.text && (
                <p
                  role="status"
                  className="mt-3 text-xs"
                  style={{ color: status.state === 'err' ? 'var(--accent-b-soft)' : 'var(--accent-a)' }}
                >
                  {status.text}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Footer with Explicit All Rights Reserved */}
      <footer className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[var(--line)] pt-5 text-center font-mono-tech text-[11px] text-[var(--text-muted)] sm:mt-10 sm:flex-row sm:pt-6 sm:text-left">
        <span>© {new Date().getFullYear()} Ichiro Tomita · All Rights Reserved</span>
        <span className="hidden sm:inline">Press ⌘K / Ctrl+K for Interactive Terminal</span>
      </footer>
    </section>
  );
}
