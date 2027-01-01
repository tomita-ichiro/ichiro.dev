import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, Layers, CheckCircle2, X } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { GitHubSolidIcon } from './BrandIcons';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & Automation',
  'Cybersecurity & OT',
  'Full-Stack & Mobile',
  'Frontend & Tools',
];

function BespokeProjectArtwork({ project }: { project: ProjectItem }) {
  if (project.id === 'smart-factory-ai-assistant') {
    // Rich n8n dot-grid workflow canvas preview
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#060b12] p-4 sm:p-5">
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage: 'radial-gradient(rgba(59,130,246,0.32) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#ec4899]/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 rounded-full bg-[#2563eb]/35 blur-3xl" />

        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="truncate rounded-md border border-[#3b82f6]/40 bg-[#0d1526]/90 px-2 py-1 font-mono-tech text-[8.5px] uppercase tracking-[0.12em] text-[#60a5fa] sm:px-2.5 sm:text-[9px] sm:tracking-[0.16em]">
            n8n · 34 NODES · 4 PIPELINES
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-[#22c55e]/15 px-2.5 py-0.5 font-mono-tech text-[9px] font-semibold text-[#86efac]">
            CI PASSING
          </span>
        </div>

        {/* Mini Workflow Graph Graphic */}
        <div className="relative z-10 my-auto py-2">
          <svg viewBox="0 0 460 155" className="h-auto w-full" aria-hidden="true">
            <defs>
              <linearGradient id="n8nEdge" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#f472b6" />
              </linearGradient>
            </defs>
            {/* Connectors */}
            <path d="M 105 45 C 138 45, 138 75, 170 75" fill="none" stroke="url(#n8nEdge)" strokeWidth="2.2" />
            <path d="M 105 110 C 138 110, 138 75, 170 75" fill="none" stroke="url(#n8nEdge)" strokeWidth="2.2" />
            <path d="M 278 75 C 310 75, 310 38, 342 38" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 3" />
            <path d="M 278 75 C 310 75, 310 86, 342 86" fill="none" stroke="#f472b6" strokeWidth="2" strokeDasharray="4 3" />
            <path d="M 278 75 C 310 75, 310 132, 342 132" fill="none" stroke="url(#n8nEdge)" strokeWidth="2" />

            {/* Left Trigger Nodes */}
            <rect x="8" y="24" width="98" height="40" rx="10" fill="#0d1726" stroke="#3b82f6" strokeOpacity="0.7" />
            <text x="57" y="42" textAnchor="middle" fill="#e2f1f8" fontSize="9.5" fontWeight="700" fontFamily="Inter,sans-serif">Telegram Bot</text>
            <text x="57" y="55" textAnchor="middle" fill="#60a5fa" fontSize="7.5" fontFamily="JetBrains Mono,monospace">TRIGGER</text>

            <rect x="8" y="90" width="98" height="40" rx="10" fill="#0d1726" stroke="#94a9bc" strokeOpacity="0.45" />
            <text x="57" y="108" textAnchor="middle" fill="#e2f1f8" fontSize="9.5" fontWeight="700" fontFamily="Inter,sans-serif">n8n Web Chat</text>
            <text x="57" y="121" textAnchor="middle" fill="#94a9bc" fontSize="7.5" fontFamily="JetBrains Mono,monospace">CSV + SOP FORM</text>

            {/* Center AI Agent Hub */}
            <rect x="170" y="46" width="110" height="58" rx="12" fill="#180d1d" stroke="#f472b6" strokeWidth="1.8" />
            <text x="225" y="70" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800" fontFamily="Syne,sans-serif">AI AGENT</text>
            <text x="225" y="84" textAnchor="middle" fill="#f9a8d4" fontSize="7.5" fontFamily="JetBrains Mono,monospace">LLM + 8-TURN MEM</text>

            {/* Right Tool / Output Nodes */}
            <rect x="342" y="18" width="110" height="36" rx="9" fill="#0d1726" stroke="#3b82f6" strokeOpacity="0.7" />
            <text x="397" y="34" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700" fontFamily="Inter,sans-serif">PostgreSQL SQL</text>
            <text x="397" y="46" textAnchor="middle" fill="#60a5fa" fontSize="7" fontFamily="JetBrains Mono,monospace">READ-ONLY TOOL</text>

            <rect x="342" y="66" width="110" height="36" rx="9" fill="#0d1726" stroke="#f472b6" strokeOpacity="0.65" />
            <text x="397" y="82" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700" fontFamily="Inter,sans-serif">PGVector SOPs</text>
            <text x="397" y="94" textAnchor="middle" fill="#f9a8d4" fontSize="7" fontFamily="JetBrains Mono,monospace">1536D · TOPK=6</text>

            <rect x="342" y="114" width="110" height="36" rx="9" fill="#0d1726" stroke="#94a9bc" strokeOpacity="0.45" />
            <text x="397" y="130" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700" fontFamily="Inter,sans-serif">Google Docs</text>
            <text x="397" y="142" textAnchor="middle" fill="#94a9bc" fontSize="7" fontFamily="JetBrains Mono,monospace">EXEC REPORT</text>
          </svg>
        </div>

        <div className="relative z-10 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5 font-mono-tech text-[9.5px] text-[#9aa7c4] sm:text-[10px]">
          <span className="truncate">SMART FACTORY AI ASSISTANT</span>
          <span className="shrink-0 whitespace-nowrap text-[#60a5fa]">RAG + SQL</span>
        </div>
      </div>
    );
  }

  if (project.id === 'ot-mqtt-tls-security-lab') {
    // Hardened mTLS Broker Security Audit Console preview
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#060914] p-4 sm:p-5">
        <div className="pointer-events-none absolute -left-10 -top-10 h-44 w-44 rounded-full bg-[#2563eb]/35 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 -right-10 h-44 w-44 rounded-full bg-[#ec4899]/30 blur-3xl" />

        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#f472b6]" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#f59e0b]" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#22c55e]" />
            <span className="ml-1.5 truncate font-mono-tech text-[9px] uppercase tracking-[0.12em] text-[#9aa7c4] sm:ml-2 sm:tracking-[0.14em]">
              broker.js · mqtts://8883
            </span>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-[#3b82f6]/18 px-2.5 py-0.5 font-mono-tech text-[9px] font-semibold text-[#60a5fa]">
            8/8 TESTS PASS
          </span>
        </div>

        <div className="relative z-10 my-auto space-y-1.5 overflow-hidden rounded-xl border border-white/10 bg-black/55 p-2.5 font-mono-tech text-[9px] leading-relaxed sm:p-3 sm:text-[10px]">
          <div className="truncate text-[#60a5fa]">[INFO] broker.start {`{"protocol":"mqtts","port":8883}`}</div>
          <div className="truncate text-[#9aa7c4]">[INFO] plaintext.1883 intentionally_disabled</div>
          <div className="truncate text-[#86efac]">[AUDIT] tls.cert.presented {`{"cn":"operator1","tls":"v1.3"}`}</div>
          <div className="truncate text-[#86efac]">[AUDIT] auth.success {`{"cnMatch":true,"bcrypt":true}`}</div>
          <div className="truncate text-[#f472b6]">[AUDIT] acl.publish.deny {`{"topic":"otsecurity/other/#"}`}</div>
          <div className="truncate text-[#e2f1f8]">[SQL] INSERT traffic_light_log VALUES (?, ?, ?, ?)</div>
        </div>

        <div className="relative z-10 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5 font-mono-tech text-[9.5px] text-[#9aa7c4] sm:text-[10px]">
          <span className="truncate">AEDES mTLS · CN + BCRYPT + ACL</span>
          <span className="shrink-0 whitespace-nowrap text-[#f472b6]">0 VULNS</span>
        </div>
      </div>
    );
  }

  if (project.id === 'real-time-hand-gesture') {
    // Computer Vision 21-point MediaPipe Hand Landmark HUD preview
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#060914] p-4 sm:p-5">
        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#2563eb]/35 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#ec4899]/28 blur-3xl" />

        <div className="relative z-10 flex items-center justify-between font-mono-tech text-[9px] uppercase tracking-[0.16em]">
          <span className="rounded border border-[#3b82f6]/45 bg-[#0d172a] px-2 py-0.5 text-[#60a5fa]">
            CAM 0 · 640×480
          </span>
          <span className="text-[#f472b6]">MEDIAPIPE · 21 LANDMARKS</span>
        </div>

        <div className="relative z-10 my-auto flex items-center justify-center gap-3 py-1 sm:gap-5">
          <svg viewBox="0 0 180 150" className="h-24 w-auto shrink-0 sm:h-28" aria-hidden="true">
            <rect x="26" y="10" width="128" height="130" rx="10" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5 4" />
            {/* Stylized 21-point hand skeleton */}
            <g stroke="#60a5fa" strokeWidth="2" fill="none" strokeLinecap="round">
              <path d="M 88 128 L 88 86 L 56 64 L 44 46" />
              <path d="M 88 86 L 74 44 L 70 24" />
              <path d="M 88 86 L 92 38 L 92 20" />
              <path d="M 88 86 L 110 44 L 114 26" />
              <path d="M 88 86 L 126 60 L 134 45" />
            </g>
            {[
              [88, 128], [88, 86], [56, 64], [44, 46], [74, 44], [70, 24],
              [92, 38], [92, 20], [110, 44], [114, 26], [126, 60], [134, 45],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="3.4" fill={idx < 2 ? '#f472b6' : '#60a5fa'} />
            ))}
          </svg>
          <div className="space-y-1.5 font-mono-tech text-[10px]">
            <div className="text-[#9aa7c4]">FEATURES</div>
            <div className="text-sm font-bold text-white">42 coords</div>
            <div className="pt-1 text-[#9aa7c4]">CLASSIFIER</div>
            <div className="text-xs font-semibold text-[#60a5fa]">RandomForest</div>
            <div className="text-[10px] text-[#f472b6]">5 Gesture Classes</div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono-tech text-[10px] text-[#9aa7c4]">
          <span>OPENCV + MEDIAPIPE + SKLEARN</span>
          <span className="text-[#60a5fa]">REAL-TIME</span>
        </div>
      </div>
    );
  }

  if (project.id === 'ai-sams-face-recognition') {
    // Biometric 128-D Face Recognition Attendance HUD preview
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#060914] p-4 sm:p-5">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'radial-gradient(rgba(59,130,246,0.3) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#2563eb]/35 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#ec4899]/28 blur-3xl" />

        <div className="relative z-10 flex items-center justify-between gap-2 font-mono-tech text-[9px] uppercase tracking-[0.14em]">
          <span className="truncate rounded border border-[#3b82f6]/45 bg-[#0d172a] px-2 py-0.5 text-[#60a5fa]">
            128-D FACEID · YUNET + SFACE
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-[#22c55e]/15 px-2.5 py-0.5 font-semibold text-[#86efac]">
            15/15 E2E PASS
          </span>
        </div>

        <div className="relative z-10 my-auto flex items-center justify-center gap-3 py-1 sm:gap-5">
          <svg viewBox="0 0 156 140" className="h-24 w-auto shrink-0 sm:h-28" aria-hidden="true">
            {/* Scanner corner brackets */}
            <path d="M 24 34 L 24 14 L 46 14" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 110 14 L 132 14 L 132 34" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 24 106 L 24 126 L 46 126" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 110 126 L 132 126 L 132 106" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" />
            {/* Face silhouette & 68-landmark mesh hint */}
            <ellipse cx="78" cy="70" rx="34" ry="42" fill="#0d172a" fillOpacity="0.85" stroke="#60a5fa" strokeWidth="1.4" strokeDasharray="4 3" />
            <line x1="34" y1="68" x2="122" y2="68" stroke="#f472b6" strokeWidth="1.2" strokeOpacity="0.7" />
            {[
              [64, 58], [92, 58], [78, 72], [67, 87], [78, 90], [89, 87], [56, 70], [100, 70],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="2.7" fill={idx < 3 ? '#22c55e' : '#60a5fa'} />
            ))}
          </svg>
          <div className="min-w-0 space-y-1 font-mono-tech text-[9.5px]">
            <div className="text-[#9aa7c4]">MATCH STATUS</div>
            <div className="text-xs font-bold text-[#86efac]">VERIFIED · 96.4%</div>
            <div className="pt-1 text-[#9aa7c4]">ENDPOINT</div>
            <div className="truncate text-[10px] font-semibold text-[#60a5fa]">/api/face-attendance</div>
            <div className="text-[9.5px] text-[#f472b6]">DUPE GUARD · AUDIT LOG</div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5 font-mono-tech text-[9.5px] text-[#9aa7c4] sm:text-[10px]">
          <span className="truncate">PHP 8 PDO · WEB + PYTHON CV</span>
          <span className="shrink-0 whitespace-nowrap text-[#60a5fa]">SQLITE + MYSQL</span>
        </div>
      </div>
    );
  }

  if (project.id === 'friend-birthday-whatsapp-android') {
    // Android MPAndroidChart Analytics & WhatsApp Birthday Greeting preview
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#060a14] p-4 sm:p-5">
        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#22c55e]/22 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#2563eb]/32 blur-3xl" />

        <div className="relative z-10 flex items-center justify-between gap-2 font-mono-tech text-[9px] uppercase tracking-[0.14em]">
          <span className="truncate rounded border border-[#3b82f6]/45 bg-[#0d172a] px-2 py-0.5 text-[#60a5fa]">
            ANDROID SDK 35 · SQLITE
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-[#22c55e]/15 px-2.5 py-0.5 font-semibold text-[#86efac]">
            APK CI PASS
          </span>
        </div>

        <div className="relative z-10 my-auto grid grid-cols-2 gap-2.5 py-2">
          {/* Mini MPAndroidChart card */}
          <div className="rounded-xl border border-white/10 bg-[#0d1628]/90 p-2.5">
            <div className="font-mono-tech text-[8px] uppercase tracking-[0.12em] text-[#60a5fa]">
              MPAndroidChart
            </div>
            <svg viewBox="0 0 130 68" className="mt-1.5 h-14 w-full" aria-hidden="true">
              {/* Donut ring */}
              <circle cx="28" cy="34" r="18" fill="none" stroke="#1e293b" strokeWidth="7" />
              <circle cx="28" cy="34" r="18" fill="none" stroke="#60a5fa" strokeWidth="7" strokeDasharray="68 45" />
              <circle cx="28" cy="34" r="18" fill="none" stroke="#f472b6" strokeWidth="7" strokeDasharray="34 80" strokeDashoffset="-72" />
              {/* Mini age bars */}
              <rect x="64" y="34" width="11" height="24" rx="3" fill="#3b82f6" />
              <rect x="80" y="16" width="11" height="42" rx="3" fill="#60a5fa" />
              <rect x="96" y="24" width="11" height="34" rx="3" fill="#f472b6" />
              <rect x="112" y="40" width="11" height="18" rx="3" fill="#22c55e" />
            </svg>
            <div className="mt-1 font-mono-tech text-[8px] text-[#9aa7c4]">PIE · BAR · LINE CHARTS</div>
          </div>

          {/* WhatsApp Birthday Intent card */}
          <div className="flex flex-col justify-between rounded-xl border border-[#22c55e]/30 bg-[#0b1a18]/90 p-2.5">
            <div className="font-mono-tech text-[8px] uppercase tracking-[0.12em] text-[#86efac]">
              TODAY&apos;S BIRTHDAY
            </div>
            <div className="my-1 space-y-1">
              <div className="text-[11px] font-bold text-white">One-Tap Greeting</div>
              <div className="font-mono-tech text-[8.5px] text-[#9aa7c4]">012 → +60 Normalizer</div>
            </div>
            <div className="rounded-md bg-[#22c55e]/20 px-2 py-1 text-center font-mono-tech text-[8px] font-semibold text-[#86efac]">
              api.whatsapp.com/send ↗
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5 font-mono-tech text-[9.5px] text-[#9aa7c4] sm:text-[10px]">
          <span className="truncate">JAVA 11 · CRUD + 30D TRACKER</span>
          <span className="shrink-0 whitespace-nowrap text-[#86efac]">MIT LICENSE</span>
        </div>
      </div>
    );
  }

  if (project.id === 'senior-care-coordination-systems') {
    // Java EE MVC & 7-Entity Senior Care Coordination preview
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#060915] p-4 sm:p-5">
        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#ec4899]/28 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#2563eb]/32 blur-3xl" />

        <div className="relative z-10 flex items-center justify-between gap-2 font-mono-tech text-[9px] uppercase tracking-[0.14em]">
          <span className="truncate rounded border border-[#f472b6]/40 bg-[#180d1d]/90 px-2 py-0.5 text-[#f472b6]">
            JAVA EE · 25 SERVLETS · 29 JSP
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-[#22c55e]/15 px-2.5 py-0.5 font-semibold text-[#86efac]">
            JDK 11 PASS
          </span>
        </div>

        <div className="relative z-10 my-auto grid grid-cols-3 gap-2 py-2">
          {[
            ['AUTH', 'jBCrypt RBAC'],
            ['ENTITY', 'Seniors'],
            ['STAFF', 'Caretakers'],
            ['FAMILY', 'Guardians'],
            ['DAILY', 'Schedules'],
            ['VITALS', 'Medical BMI'],
          ].map(([tag, name], idx) => (
            <div key={name} className="rounded-lg border border-white/10 bg-[#0d1628]/90 p-2">
              <div className={`font-mono-tech text-[8px] font-bold ${idx % 2 === 0 ? 'text-[#f472b6]' : 'text-[#60a5fa]'}`}>
                {tag}
              </div>
              <div className="mt-0.5 truncate text-[10px] font-semibold text-white">{name}</div>
            </div>
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5 font-mono-tech text-[9.5px] text-[#9aa7c4] sm:text-[10px]">
          <span className="truncate">APACHE DERBY JDBC · 7 BEANS</span>
          <span className="shrink-0 whitespace-nowrap text-[#f472b6]">MVC WEB APP</span>
        </div>
      </div>
    );
  }

  // Clean generic fallback for any future project without a screenshot
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#060915] p-4 sm:p-5">
      <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#60a5fa]/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#ec4899]/28 blur-3xl" />

      <div className="relative z-10 flex items-center justify-between font-mono-tech text-[9px] uppercase tracking-[0.16em]">
        <span className="text-[#7dd3fc]">{project.category}</span>
        <span className="rounded-full bg-[#3b82f6]/18 px-2 py-0.5 text-[#60a5fa]">{project.year}</span>
      </div>

      <div className="relative z-10 my-auto space-y-2 py-2">
        <div className="font-display text-lg font-extrabold tracking-tight text-white">
          {project.shortTitle}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/10 bg-[#0d1628]/90 px-2 py-0.5 font-mono-tech text-[9px] text-[#cbd5e1]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono-tech text-[10px] text-[#9aa7c4]">
        <span className="truncate">{project.title}</span>
        <span className="shrink-0 text-[#7dd3fc]">#{project.index}</span>
      </div>
    </div>
  );
}

function ProjectVisual({ project }: { project: ProjectItem }) {
  if (project.image) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#080d18]">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04070b]/85 via-transparent to-transparent" />
      </div>
    );
  }
  return <BespokeProjectArtwork project={project} />;
}

export function WorkGallery() {
  const featured = PROJECTS.filter((p) => p.featured);
  const [activeSlide, setActiveSlide] = useState(0);
  const [category, setCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered = category === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === category);
  const currentFeatured = featured[activeSlide];

  useEffect(() => {
    if (!selectedProject) return;
    window.dispatchEvent(new CustomEvent('portfolio:scroll-lock', { detail: true }));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.dispatchEvent(new CustomEvent('portfolio:scroll-lock', { detail: false }));
    };
  }, [selectedProject]);

  const prevSlide = () => setActiveSlide((i) => (i - 1 + featured.length) % featured.length);
  const nextSlide = () => setActiveSlide((i) => (i + 1) % featured.length);

  return (
    <section id="work" className="relative mx-auto max-w-[1320px] overflow-x-clip px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0.85, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
        className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
      >
        <div>
          <div className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[var(--accent-b-soft)]">
            01 // Selected Work
          </div>
          <h2 className="mt-1.5 font-display text-[26px] font-extrabold uppercase tracking-[-0.03em] sm:text-5xl">
            Work <span className="text-[var(--accent-a)]">Gallery.</span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
            Verified repositories across AI workflow automation, hardened OT/ICS telemetry, mobile/full-stack systems,
            and interactive web engineering.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous featured project"
            className="glass-panel flex h-11 w-11 items-center justify-center rounded-full transition hover:border-[var(--accent-a)]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next featured project"
            className="glass-panel flex h-11 w-11 items-center justify-center rounded-full transition hover:border-[var(--accent-b-bright)]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </motion.div>

      {/* 3D Coverflow Flagship Carousel */}
      <div className="relative mt-6 overflow-x-clip py-2 sm:mt-8">
        <div className="relative mx-auto flex h-[270px] items-center justify-center sm:h-[345px]">
          {featured.map((proj, idx) => {
            const rawOffset = idx - activeSlide;
            const half = Math.floor(featured.length / 2);
            let offset = rawOffset;
            if (rawOffset > half) offset -= featured.length;
            if (rawOffset < -half) offset += featured.length;

            const isCenter = offset === 0;
            const isVisible = Math.abs(offset) <= 1;

            return (
              <motion.button
                key={proj.id}
                type="button"
                onClick={() => (isCenter ? setSelectedProject(proj) : setActiveSlide(idx))}
                animate={{
                  x: offset * 280,
                  scale: isCenter ? 1 : 0.82,
                  rotateY: offset * -14,
                  opacity: isVisible ? (isCenter ? 1 : 0.45) : 0,
                  zIndex: isCenter ? 20 : 10,
                }}
                transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                style={{ pointerEvents: isVisible ? 'auto' : 'none' }}
                className={`group absolute h-[250px] w-[calc(100%-8px)] max-w-[510px] overflow-hidden rounded-3xl border text-left shadow-2xl sm:h-[325px] sm:w-[min(90vw,510px)] ${
                  isCenter
                    ? 'border-[var(--accent-a)]/65 shadow-[0_24px_80px_rgba(37,99,235,0.28)]'
                    : 'border-[var(--line)]'
                }`}
              >
                <ProjectVisual project={proj} />
                {isCenter && (
                  <div className="absolute bottom-11 right-4 z-20 hidden rounded-full bg-black/80 px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur-md sm:block">
                    Click for Case Study ↗
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Active Flagship Caption */}
        <motion.div
          key={currentFeatured.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-5 max-w-2xl text-center sm:mt-6"
        >
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent-b-soft)] sm:text-[11px] sm:tracking-[0.22em]">
            FEATURED {currentFeatured.index} / 0{featured.length} · {currentFeatured.category}
          </div>
          <h3 className="mt-2 font-display text-xl font-bold leading-snug sm:text-3xl">{currentFeatured.title}</h3>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">{currentFeatured.tagline}</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:mt-5 sm:gap-3">
            <button
              type="button"
              onClick={() => setSelectedProject(currentFeatured)}
              className="pressable inline-flex items-center gap-2 rounded-full bg-[var(--text)] px-4 py-2.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--bg)] hover:opacity-90 sm:px-5 sm:text-xs"
            >
              <Layers className="h-3.5 w-3.5" />
              Inspect Case Study
            </button>
            <a
              href={currentFeatured.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--text)] transition hover:border-[var(--accent-a)] sm:px-5 sm:text-xs"
            >
              <GitHubSolidIcon className="h-4 w-4" />
              GitHub Repo
            </a>
            {currentFeatured.liveUrl && (
              <a
                href={currentFeatured.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-b-bright)]/60 bg-[var(--accent-b)]/20 px-4 py-2.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-b-soft)] transition hover:bg-[var(--accent-b)] hover:text-white sm:px-5 sm:text-xs"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
            )}
          </div>
        </motion.div>
      </div>

      {/* Filterable Complete Repository Archive */}
      <div className="mt-14 sm:mt-20">
        <div className="flex flex-col gap-3 border-b border-[var(--line)] pb-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 sm:pb-5">
          <div className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
            ALL VERIFIED REPOSITORIES ({filtered.length})
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono-tech text-[10.5px] uppercase tracking-[0.12em] transition sm:px-4 sm:text-[11px] ${
                  category === cat
                    ? 'font-semibold text-white shadow-lg'
                    : 'glass-panel text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
                style={category === cat ? { background: 'var(--accent-grad-h)' } : undefined}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0.85, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.26, delay: (i % 3) * 0.04, ease: [0.23, 1, 0.32, 1] }}
                className="glass-panel group flex flex-col overflow-hidden rounded-3xl transition duration-200 hover:-translate-y-1 hover:border-[var(--line-strong)] hover:shadow-[0_14px_36px_rgba(37,99,235,0.12)] dark:hover:shadow-[0_18px_50px_rgba(37,99,235,0.2)]"
              >
                <div
                  onClick={() => setSelectedProject(project)}
                  className="h-52 w-full cursor-pointer overflow-hidden border-b border-[var(--line)]"
                >
                  <ProjectVisual project={project} />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    <span
                      style={{
                        color: project.accent === 'ember' ? 'var(--accent-b-soft)' : 'var(--accent-a)',
                      }}
                    >
                      {project.index} · {project.category}
                    </span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold leading-snug">{project.title}</h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-[var(--text-muted)]">{project.tagline}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-[var(--line)] bg-white/[0.02] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--text-muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--line)] pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text)] transition hover:text-[var(--accent-a)]"
                    >
                      Case Study →
                    </button>
                    <div className="flex items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-b)]/20 px-3 py-1 font-mono-tech text-[10px] font-semibold text-[var(--accent-b-soft)] transition hover:bg-[var(--accent-b)] hover:text-white"
                        >
                          Live <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${project.title} on GitHub`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] text-[var(--text)] transition hover:border-[var(--accent-a)] hover:text-[var(--accent-a)]"
                      >
                        <GitHubSolidIcon className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Rich Case-Study Modal (Properly Locks Main Page Scroll + Native Wheel & Touch Scroll) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            data-lenis-prevent
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedProject.title} case study`}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="glass-panel max-h-[88dvh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-3xl p-4 shadow-2xl sm:p-8"
              style={{ WebkitOverflowScrolling: 'touch' }}
            >
              <div className="flex items-start justify-between gap-3 sm:gap-4">
                <div className="min-w-0">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent-b-soft)] sm:text-[11px] sm:tracking-[0.2em]">
                    PROJECT {selectedProject.index} · {selectedProject.category} · {selectedProject.year}
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-extrabold leading-snug sm:text-3xl">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 font-mono-tech text-[11px] text-[var(--text-muted)] sm:text-xs">
                    {selectedProject.role}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line)] transition hover:border-[var(--accent-b-bright)] sm:h-10 sm:w-10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 h-48 overflow-hidden rounded-2xl border border-[var(--line)] sm:mt-5 sm:h-64">
                <ProjectVisual project={selectedProject} />
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[var(--line)] bg-white/[0.02] p-4">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent-a)]">
                    Problem &amp; Context
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">{selectedProject.problem}</p>
                </div>
                <div className="rounded-2xl border border-[var(--line)] bg-white/[0.02] p-4">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent-b-soft)]">
                    Architecture
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                    {selectedProject.architecture}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  Key Highlights
                </div>
                <ul className="mt-3 space-y-2">
                  {selectedProject.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-[var(--text)]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-a)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 rounded-2xl border border-[#15803d]/25 bg-[#22c55e]/10 p-4 font-mono-tech text-xs text-[#15803d] dark:border-[#22c55e]/25 dark:text-[#86efac]">
                <strong>Verified Evidence:</strong> {selectedProject.verifiedResults}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-[var(--line)] px-3 py-1 font-mono-tech text-[11px] text-[var(--text-muted)]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-5">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--text)] px-5 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[var(--bg)]"
                >
                  <GitHubSolidIcon className="h-4 w-4" />
                  View Source on GitHub
                </a>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-white"
                    style={{ background: 'var(--accent-grad-h)' }}
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
