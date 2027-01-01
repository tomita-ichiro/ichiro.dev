export type ProjectCategory =
  | 'All'
  | 'AI & Automation'
  | 'Cybersecurity & OT'
  | 'Full-Stack & Mobile'
  | 'Frontend & Tools';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  tagline: string;
  summary: string;
  role: string;
  problem: string;
  architecture: string;
  highlights: string[];
  verifiedResults: string;
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  image?: string;
  accent: 'ember' | 'cobalt';
  featured?: boolean;
}

export interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  layer: string;
  protocol: string;
  security: string;
  details: string;
  x: number;
  y: number;
}

export interface ArchEdge {
  from: string;
  to: string;
  label: string;
}

export interface ArchitectureBlueprint {
  id: string;
  tab: string;
  title: string;
  subtitle: string;
  repoUrl: string;
  repoLabel: string;
  nodes: ArchNode[];
  edges: ArchEdge[];
}

export interface TimelineEntry {
  period: string;
  role: string;
  org: string;
  location: string;
  type: 'Training' | 'Industry' | 'Education';
  summary: string;
  bullets: string[];
  tags: string[];
}

export interface RecognitionItem {
  year: string;
  title: string;
  issuer: string;
  category: 'Award' | 'Scholarship' | 'Certification' | 'Leadership';
  detail: string;
}

export const PROFILE = {
  name: 'Ichiro Tomita',
  domain: 'ichiro.dev',
  monogram: 'IT',
  headline:
    'AI & Workflow Automation · Backend & Systems · OT & Cybersecurity',
  location: 'Selangor, Malaysia',
  status: 'OPEN TO FULL-TIME ROLES · MALAYSIA',
  email: 'ichiro051202@gmail.com',
  github: 'https://github.com/tomita-ichiro',
  githubHandle: 'tomita-ichiro',
  linkedin: 'https://www.linkedin.com/in/ichirotomita/',
  linkedinHandle: 'in/ichirotomita',
  resumePath: 'https://ichiro.dev/resume/Ichiro-Tomita-Resume.pdf',
  audioPath: '',
  portraits: {
    heroFirst: '/images/portraits/hero-placeholder-1.svg',
    heroSecond: '/images/portraits/hero-placeholder-2.svg',
    lanyard: '/images/portraits/lanyard-placeholder.svg',
  },
  languages: ['Malay (Native)', 'English (Fluent)', 'Japanese (Conversational)'],
};

export const HERO_STATS = [
  { value: '15', label: 'Verified Public Repos', accent: 'ember' as const },
  { value: '3.79', label: 'BSc CS (Hons.) CGPA · ANC', accent: 'cobalt' as const },
  { value: '02', label: 'Industry Internships', accent: 'ember' as const },
  { value: 'PESP', label: 'PETRONAS Scholar', accent: 'cobalt' as const },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'smart-factory-ai-assistant',
    index: '01',
    title: 'Smart Factory AI Assistant (n8n + PGVector RAG)',
    shortTitle: 'Smart Factory AI',
    category: 'AI & Automation',
    year: '2026',
    tagline:
      'End-to-end 34-node n8n orchestration unifying PostgreSQL analytics, SOP RAG, Telegram/Chat AI agent, and Google Docs reporting.',
    summary:
      'Built during SHRDC Generative AI practical training for a smart manufacturing scenario. Automates CSV production ingestion, PDF SOP vector indexing, multi-channel grounded Q&A, audit logging, and executive report generation.',
    role: 'Workflow Architect & Developer (Individual Training Assessment)',
    problem:
      'Factory teams often switch between spreadsheets, static safety PDFs, and manual reporting tools to answer daily production and SOP questions.',
    architecture:
      'Four integrated pipelines inside n8n: (1) CSV Form -> Parameterized PostgreSQL upsert & totals, (2) SOP PDF Form -> Recursive splitter + 1536d embeddings -> PGVector, (3) Dual Telegram + n8n Chat triggers -> AI Agent (8-turn window memory, read-only SQL tool, PGVector SOP tool) -> chat_interactions log, and (4) SQL aggregations -> LLM executive report -> Google Docs.',
    highlights: [
      'Dual-channel routing across Telegram (HTML-escaped, 4000-char safe) and n8n Chat with shared session memory',
      'Grounded system prompt paired with dedicated read-only PostgreSQL role blueprint for defense-in-depth',
      'Automated CI graph & sanitization verifier confirming 34 valid nodes and zero leaked credentials',
    ],
    verifiedResults: '34-node workflow graph & sanitization CI passing on GitHub Actions.',
    tech: ['n8n', 'PostgreSQL', 'PGVector', 'RAG', 'OpenAI API', 'Telegram Bot', 'Google Docs'],
    githubUrl: 'https://github.com/tomita-ichiro/smart-factory-ai-assistant-n8n',
    accent: 'ember',
    featured: true,
  },
  {
    id: 'hermes-job-scout-agent',
    index: '02',
    title: 'Hermes MY Job Scout Agent (Skills + Cron + Telegram)',
    shortTitle: 'Hermes Job Scout',
    category: 'AI & Automation',
    year: '2026',
    tagline:
      'Autonomous Hermes Agent skill, weekday 8:00 AM MYT Telegram cron digest, grounded direct-page verification, CSV dedupe, and offline HTML dashboard.',
    summary:
      'Built during SHRDC Generative AI & Agentic Automation training to treat job scouting like an auditable data pipeline—verifying live Apply pages instead of trusting snippets, preventing hallucinated pay, and generating a self-contained offline tracker.',
    role: 'Agent Skill & Automation Developer (Individual Assessment)',
    problem:
      'Generic LLM job prompts often return dead links, expired snippets, invented salaries, or duplicate listings across daily runs.',
    architecture:
      'Weekday Cron (0 8 * * 1-5 MYT) -> Hermes Agent (job-scout-my + grounded-citations skills) -> Direct Detail-Page Verification & Exact-URL CSV Dedupe -> Grounded Markdown Shortlist, Deterministic Node.js Offline HTML Dashboard, and <1,500-char Telegram Digest.',
    highlights: [
      '13-step reusable Hermes SKILL.md enforcing live Apply-control checks, <3-year experience ceiling, and explicit "Not stated" pay honesty',
      'Automated weekday 8:00 AM MYT Telegram digest capped strictly under 1,500 characters (with 1-line empty-run status)',
      'Zero-dependency Node.js RFC-4180 CSV parser & offline dashboard generator backed by 8/8 CI tests and live GitHub Pages demo',
    ],
    verifiedResults: '8/8 automated CI verification checks passing + live GitHub Pages sample dashboard (9 tracked roles).',
    tech: ['Hermes Agent', 'Agent Skills', 'Telegram Bot', 'Cron', 'Node.js', 'GitHub Actions', 'GitHub Pages'],
    githubUrl: 'https://github.com/tomita-ichiro/hermes-job-scout-agent',
    liveUrl: 'https://tomita-ichiro.github.io/hermes-job-scout-agent/',
    image: '/images/projects/hermes-job-scout.png',
    accent: 'cobalt',
    featured: true,
  },
  {
    id: 'operation-sentinel-cell',
    index: '03',
    title: 'Operation Sentinel Cell+ — OT AI SOC & 3D Digital Twin',
    shortTitle: 'Sentinel Cell+',
    category: 'Cybersecurity & OT',
    year: '2026',
    tagline:
      'End-to-end OT cybersecurity & grounded AI triage stack combining 6 n8n HITL workflows, Aedes mTLS broker, Wazuh SIEM, Hermes analyst, and a Three.js 3D Digital Twin.',
    summary:
      'Built as my SHRDC OT Cybersecurity & Generative AI Capstone for a Siemens S7-1214C pharmaceutical cold-chain cell (Production Cell 04). Enforces five safety red lines: zero direct PLC actuation from AI, mandatory human approval before any report or shop-floor banner fires, zero public tunnels, and <10ms off-topic Copilot scope control.',
    role: 'OT Security & AI Automation Architect (SHRDC Capstone)',
    problem:
      'Industrial lines cannot safely allow automated AI agents to actuate PLCs, flood supervisors with noisy alerts, or hot-patch mid-batch without risking physical safety and cold-chain integrity.',
    architecture:
      'Siemens S7-1214C (22 tags) -> Ubuntu Node-RED Edge + Wazuh SIEM (rules 100500–100503 chained off 86600) -> Hardened Aedes mTLS :8883 (CN==user, bcrypt, ACLs) -> n8n SPPC 01–06 (6-file local RAG, prompt-injection shield, Alert Storm Breaker, zero-tunnel Telegram HITL poller) -> Authenticated Three.js 3D Digital Twin HMI + Parameterized MariaDB Historian.',
    highlights: [
      '6 n8n workflows (101 verified nodes) with zero-AI Stage 1 Gatekeeper, 11-pattern prompt-injection shield, Deterministic Severity Floor, and Dual-Audience EN/BM outputs',
      'Zero-dependency authenticated 3D Digital Twin HMI (salted scrypt login, 5-attempt lockout, ALCOA+ NDJSON audit log, <10ms Copilot scope guard) with live GitHub Pages Demo Mode',
      'Automated CI verifying 70 files for zero leaks, live HTTP HMI security assertions, and live Aedes mTLS Red Line #2 ACL rejection with ephemeral OpenSSL certs',
    ],
    verifiedResults: 'All CI security, mTLS ACL, HMI auth/lockout, and 101-node workflow checks passing + live GitHub Pages 3D Demo.',
    tech: ['n8n', 'Wazuh SIEM', 'Aedes mTLS', 'Three.js', 'Siemens S7-1200', 'Node-RED', 'Hermes Agent'],
    githubUrl: 'https://github.com/tomita-ichiro/operation-sentinel-cell',
    liveUrl: 'https://tomita-ichiro.github.io/operation-sentinel-cell/',
    image: '/images/projects/operation-sentinel-cell.png',
    accent: 'cobalt',
    featured: true,
  },
  {
    id: 'ot-plc-live-monitor',
    index: '04',
    title: 'OT Monitor — Siemens S7-1200 Live Telemetry Dashboard',
    shortTitle: 'OT // MONITOR',
    category: 'Cybersecurity & OT',
    year: '2026',
    tagline:
      'Dependency-free, read-only industrial HMI web dashboard and Node-RED WebSocket bridge for Siemens S7-1200 conveyor & tower light telemetry.',
    summary:
      'Created during SHRDC OT Cybersecurity training to visualize live Siemens S7-1200 PLC states alongside an existing Node-RED + MQTT pipeline without introducing any browser-to-PLC write paths.',
    role: 'OT Dashboard & Node-RED Bridge Developer (SHRDC Machine Team 08)',
    problem:
      'Standard lab dashboards lacked a clear animated process view and honest stale/disconnect telemetry states while keeping OT control strictly isolated.',
    architecture:
      'Siemens S7-1200 -> Node-RED S7 Gateway -> Aedes MQTT -> Subscriber Flow Context -> Bridge Function + 1s Heartbeat -> WebSocket Out (/ot-live) -> Loopback-bound Read-Only Web UI.',
    highlights: [
      'Live CSS conveyor & motor motion synchronized strictly to PLC signal K1 plus individual TL1/TL2/TL3 tower lamps',
      'Read-only browser client with explicit LIVE, DEMO DATA, STALE (>10s), and DISCONNECTED telemetry states',
      'Zero external frontend dependencies; auto-launches interactive Demo Mode on HTTPS GitHub Pages',
    ],
    verifiedResults:
      'Tested LIVE connected to Siemens S7-1200 in lab + live GitHub Pages demo verified via Actions CI.',
    tech: ['Node-RED', 'WebSockets', 'Siemens S7-1200', 'MQTT', 'JavaScript', 'Node.js', 'GitHub Pages'],
    githubUrl: 'https://github.com/tomita-ichiro/ot-plc-live-monitor-dashboard',
    liveUrl: 'https://tomita-ichiro.github.io/ot-plc-live-monitor-dashboard/',
    image: '/images/projects/ot-dashboard.png',
    accent: 'cobalt',
    featured: true,
  },
  {
    id: 'ot-mqtt-tls-security-lab',
    index: '05',
    title: 'OT MQTT mTLS Security Lab — Hardened Telemetry Pipeline',
    shortTitle: 'OT mTLS Broker',
    category: 'Cybersecurity & OT',
    year: '2026',
    tagline:
      'Hardened Aedes MQTT broker enforcing Mutual TLS 1.2+, X.509 CN-to-username binding, bcrypt auth, per-user topic ACLs, and audit logs.',
    summary:
      'Transforms an exposed plaintext OT MQTT pipeline into a defense-in-depth telemetry stack with automated security policy tests, sanitized Node-RED S7-1200 flows, and parameterized MariaDB historian inserts.',
    role: 'OT Security Implementer (SHRDC Practical Lab)',
    problem:
      'Baseline OT lab brokers run plaintext TCP 1883 with anonymous pub/sub, allowing unauthorized status spoofing and SQL injection risks in dynamic historian writes.',
    architecture:
      'S7-1200 PLC -> Node-RED Gateway (mTLS 8883) -> Hardened Aedes Broker (CN == username + bcrypt + topic ACL + audit logs) -> Subscriber Dashboard 2.0 & Allowlisted Parameterized MariaDB Historian.',
    highlights: [
      'Plaintext port 1883 disabled; TLS 1.2+ with client certificates required on port 8883',
      'Two-factor broker identity check: X.509 Certificate CN must match MQTT username plus bcrypt hash',
      'Automated Node test suite verifying 8 authentication, CN-mismatch, and cross-user ACL rejection scenarios',
    ],
    verifiedResults: '8/8 automated security policy tests passing + 0 npm vulnerabilities on CI.',
    tech: ['Node.js', 'Aedes MQTT', 'mTLS / OpenSSL', 'bcrypt', 'Node-RED', 'MariaDB', 'OT Security'],
    githubUrl: 'https://github.com/tomita-ichiro/ot-mqtt-tls-security-lab',
    accent: 'cobalt',
    featured: true,
  },
  {
    id: 'attendwise-fyp',
    index: '06',
    title: 'AttendWise — Intelligent QR Attendance System (FYP)',
    shortTitle: 'AttendWise FYP',
    category: 'Full-Stack & Mobile',
    year: '2026',
    tagline:
      'Independent Final Year Project combining an Android/Java student app, PHP/MySQL REST API, and lecturer dashboard with 10-second dynamic QR codes.',
    summary:
      'Full-stack academic prototype designed to reduce proxy attendance using time-limited rotating QR tokens, role-scoped HS256 bearer authentication, validated excuse uploads, and lecturer Excel reporting.',
    role: 'Sole Developer (UiTM BSc CS Final Year Project)',
    problem:
      'Static attendance sheets and reusable QR codes are easily shared outside classrooms and create manual administrative overhead for lecturers.',
    architecture:
      'Android Student App (Java, Retrofit, ZXing) <-> Hardened PHP/MySQL REST API (HS256 Bearer Tokens, CORS allowlist, 8 normalized tables) <-> Lecturer Web Dashboard (Dynamic 10s QR + Reports).',
    highlights: [
      'Dynamic QR tokens refresh every 10 seconds with duplicate, expired, and non-enrolled check-in rejection',
      'Validated JPEG/PNG absence-excuse uploads (5 MB / 25 MP limit) stored outside public web root',
      'End-to-end verified on a physical Android 13 device (live optical QR scan) + 38 API security assertions',
    ],
    verifiedResults: '20/20 original FYP functional tests + 38 API assertions + live physical QR scan.',
    tech: ['Java', 'Android', 'PHP', 'MySQL', 'REST APIs', 'Retrofit', 'ZXing'],
    githubUrl: 'https://github.com/tomita-ichiro/attendwise-fyp',
    image: 'https://raw.githubusercontent.com/tomita-ichiro/attendwise-fyp/main/docs/screenshots/lecturer-dashboard.png',
    accent: 'ember',
    featured: true,
  },
  {
    id: 'mymahir-it-ticket-triage',
    index: '07',
    title: 'MyMahir IT Ticket Triage (AI Classification)',
    shortTitle: 'IT Ticket Triage',
    category: 'AI & Automation',
    year: '2026',
    tagline:
      'Team capstone serverless Azure Functions helpdesk featuring six-category ticket classification with Azure AI Language and deterministic fallback.',
    summary:
      'Public portfolio fork preserving full team history and highlighting my specific ownership of the AI ticket classification engine, key phrase extraction, fallback resilience, and test coverage.',
    role: 'AI Classification Developer (Group 4 Capstone · 6 Contributors)',
    problem:
      'IT support desks spend manual triage time routing incoming tickets across categories and still need graceful routing when external AI APIs are unavailable.',
    architecture:
      'Static Web Frontend (Submission + Admin Triage) -> Azure Functions Python API -> Azure AI Language Key Phrase Extraction + Deterministic Keyword Fallback -> Cosmos DB persistence.',
    highlights: [
      'Six-category automated classification with confidence/evidence outputs and manual admin override',
      'Resilient deterministic keyword fallback keeps triage operational even without live Azure AI connectivity',
      'Public fork preserves all 4 upstream AI commits, PR #7 history, and full teammate attribution',
    ],
    verifiedResults: '57/57 pytest tests passing continuously on GitHub Actions CI.',
    tech: ['Python', 'Azure AI Language', 'Azure Functions', 'Cosmos DB', 'pytest', 'JavaScript'],
    githubUrl: 'https://github.com/tomita-ichiro/mymahir-it-ticket-triage',
    image: 'https://raw.githubusercontent.com/tomita-ichiro/mymahir-it-ticket-triage/main/docs/screenshots/admin-dashboard.png',
    accent: 'ember',
  },
  {
    id: 'ai-sams-face-recognition',
    index: '08',
    title: 'AI-SAMS — AI Face Recognition Attendance System',
    shortTitle: 'AI-SAMS Face ID',
    category: 'AI & Automation',
    year: '2026',
    tagline:
      'Completed end-to-end 128-D face recognition attendance portal featuring an in-browser webcam/photo scanner, OpenCV YuNet+SFace Python client, and PHP PDO (SQLite/MySQL) REST API.',
    summary:
      'Originated as a UiTM group web project (preserving full team Git history); I independently completed the missing facial recognition subsystem, migrated legacy Oracle queries to dual-mode PDO, and added full PHP + Python automated CI.',
    role: 'AI Subsystem Lead & Backend Modernizer (Team Fork + Independent Completion)',
    problem:
      'The original coursework portal relied on a local Oracle XE database and left facial recognition as disconnected Python scripts without live enrollment, matching, or database persistence.',
    architecture:
      'Browser Teacher Scanner (faceapi-128d) & Python OpenCV Client (YuNet + SFace ONNX) -> Secured PHP 8 REST API (Session / X-API-Key, 128-D Euclidean & Cosine matching, duplicate-scan guard, audit logs) -> Unified PDO (SQLite auto-demo + MySQL/MariaDB).',
    highlights: [
      'Dual-mode biometric pipeline: in-browser WebRTC/photo scanner plus cross-platform Python OpenCV YuNet + SFace CLI',
      'Multi-sample 128-D embedding averaging, enrollment validation, idempotent duplicate protection, and full recognition audit logs',
      'Zero-setup SQLite demo mode + MySQL/MariaDB schema with bcrypt auth, passing 15/15 PHP E2E + 7/7 pytest checks on CI',
    ],
    verifiedResults: '15/15 PHP E2E API/lint checks + 7/7 Python pytest checks passing on GitHub Actions CI.',
    tech: ['PHP 8 PDO', 'Python', 'OpenCV YuNet/SFace', 'REST API', 'SQLite', 'MySQL', 'GitHub Actions'],
    githubUrl: 'https://github.com/tomita-ichiro/Student-Attendance-Management-System',
    image: '/images/projects/ai-sams-face-scanner.png',
    accent: 'cobalt',
  },
  {
    id: 'real-time-hand-gesture',
    index: '09',
    title: 'Real-Time Hand Gesture Recognition',
    shortTitle: 'Gesture Vision',
    category: 'AI & Automation',
    year: '2025',
    tagline:
      'Real-time webcam gesture recognition pipeline extracting 42 MediaPipe hand landmark features classified by a deterministic Random Forest model.',
    summary:
      'Clean, reproducible computer-vision repository shipping verified inference and training scripts plus a tested model while keeping raw personal webcam datasets private.',
    role: 'Developer (Reproducible Pipeline & Verification)',
    problem:
      'Making webcam hand-gesture classification reproducible across Windows environments without redistributing private training photos or untrusted binary pickles.',
    architecture:
      'OpenCV Webcam Capture -> MediaPipe 21-point Hand Landmark Extraction (42 normalized features) -> Deterministic scikit-learn RandomForestClassifier -> Real-time Overlay.',
    highlights: [
      'Deterministic training pipeline across 497 validated hand-landmark samples and 5 gesture classes',
      'Clean inference-ready release without leaking private webcam images or legacy untrusted pickles',
      'Isolated Python 3.10 virtual environment verification with pinned dependencies',
    ],
    verifiedResults: 'Verified live webcam inference + clean fresh-environment install on Windows 11.',
    tech: ['Python', 'OpenCV', 'MediaPipe', 'scikit-learn', 'Computer Vision', 'NumPy'],
    githubUrl: 'https://github.com/tomita-ichiro/real-time-hand-gesture-recognition',
    accent: 'cobalt',
  },
  {
    id: 'ichiro-dev-portfolio',
    index: '10',
    title: 'ichiro.dev — Interactive 3D Engineering Portfolio',
    shortTitle: 'ichiro.dev',
    category: 'Frontend & Tools',
    year: '2026',
    tagline:
      'Sanitized public source showcase for ichiro.dev featuring a Verlet-physics 3D WebGL lanyard, ResizeObserver SVG architecture explorer, and Cloudflare Workers edge CI/CD.',
    summary:
      'Engineered with React 19, TypeScript, Three.js React Three Fiber, Framer Motion, and Lenis—deployed on Cloudflare Workers Static Assets with strict TLS 1.3 security headers and separated from private personal assets.',
    role: 'Creator & Front-End / Edge Engineer',
    problem:
      'Most developer portfolios rely on static templates without demonstrating real interactive engineering, physics simulation, or edge production hygiene.',
    architecture:
      'Private Production Repo -> Cloudflare Workers Builds CI/CD (Vite + VITE_WEB3FORMS_KEY) -> Cloudflare Global Edge (Strict TLS 1.3, HSTS, 301 canonical redirect, Web Analytics) + Sanitized Public Source Mirror (All Rights Reserved).',
    highlights: [
      'Custom 7-segment Verlet-physics 3D WebGL lanyard with 0px-offset pixel-accurate window raycasting and mobile touch stage',
      'Dynamic ResizeObserver SVG topology canvas, Ctrl+K interactive terminal, reference-counted Lenis modal scroll lock, and View Transition theme wipe',
      'Dual-repo protection strategy: live production deployed from private repo while public mirror passes 5/5 hygiene checks + Vite CI',
    ],
    verifiedResults: 'Live at https://ichiro.dev + public source showcase CI passing (5/5 hygiene checks + TypeScript/Vite build).',
    tech: ['React 19', 'TypeScript', 'Three.js / R3F', 'Tailwind v4', 'Framer Motion', 'Lenis', 'Cloudflare Workers'],
    githubUrl: 'https://github.com/tomita-ichiro/ichiro.dev',
    liveUrl: 'https://ichiro.dev',
    image: '/images/projects/ichiro-dev-arch.png',
    accent: 'ember',
  },
  {
    id: 'interactive-study-guides',
    index: '11',
    title: 'Interactive Study Guides Collection',
    shortTitle: 'Study Guides Hub',
    category: 'Frontend & Tools',
    year: '2026',
    tagline:
      'Consolidated GitHub Pages learning hub combining 6 interactive exam revision apps with flashcards, quizzes, search, and isolated progress saving.',
    summary:
      'Unified six university revision tools (React/Vite + standalone HTML) into one reproducible multi-entry build with clean legacy URL redirects and zero copyrighted exam PDFs.',
    role: 'Creator & Maintainer',
    problem:
      'Six separate study tools across scattered repositories were hard to maintain and risked losing student bookmarks.',
    architecture:
      'Unified Landing Hub + Multi-Entry Vite 7 Build -> 6 Direct Guide Routes with Independent localStorage Keys -> GitHub Actions Pages Deploy (dist only).',
    highlights: [
      'Six interactive subjects: Hypothesis Testing, Thermal Environment, Fire Safety, Computer Security, Finance, Digital Marketing',
      'Independent browser storage keys, corrupt-state recovery, keyboard navigation, and 320px–1440px responsive layout',
      'Retired three legacy repositories with clean automated redirects preserving existing bookmarks',
    ],
    verifiedResults: '21 responsive route checks passed + 0 vulnerabilities + live GitHub Pages.',
    tech: ['React', 'Vite', 'JavaScript', 'Tailwind CSS', 'GitHub Actions', 'GitHub Pages'],
    githubUrl: 'https://github.com/tomita-ichiro/interactive-study-guides',
    liveUrl: 'https://tomita-ichiro.github.io/interactive-study-guides/',
    image: '/images/projects/study-guides.png',
    accent: 'cobalt',
  },
  {
    id: 'birthday-love-letter-template',
    index: '12',
    title: 'Birthday & Love-Letter Interactive Template',
    shortTitle: 'Floral Template',
    category: 'Frontend & Tools',
    year: '2026',
    tagline:
      'Reusable, accessible GitHub Template static site with centralized content config, falling petals, polaroid gallery, typewriter letter, and optional delayed audio.',
    summary:
      'Built from scratch as a clean, privacy-safe MIT template featuring custom SVG placeholders, reduced-motion compliance, no-JS fallback, and interaction-relative audio handling.',
    role: 'Author & Maintainer (MIT Template Repository)',
    problem:
      'Turning a personal interactive greeting into a reusable public template while respecting browser autoplay policies, accessibility, and privacy.',
    architecture:
      'Centralized site/js/content.js Config -> Vanilla HTML/CSS/JS Engine -> Automated verify.mjs + GitHub Pages Actions (site/ only).',
    highlights: [
      'Configured as a GitHub Template Repository ("Use this template") with zero build step required',
      'Optional music starts 3s after first user interaction with Promise/blocked-playback recovery and silent default',
      'Full keyboard focus rings, skip link, ARIA live regions, reduced-motion, and readable no-JS fallback',
    ],
    verifiedResults: 'Live on GitHub Pages (44.6 KiB artifact), verified desktop/390px/320px.',
    tech: ['HTML5', 'CSS3', 'Vanilla JS', 'Accessibility', 'GitHub Actions', 'Template Repo'],
    githubUrl: 'https://github.com/tomita-ichiro/birthday-love-letter-template',
    liveUrl: 'https://tomita-ichiro.github.io/birthday-love-letter-template/',
    image: 'https://raw.githubusercontent.com/tomita-ichiro/birthday-love-letter-template/main/docs/screenshot.png',
    accent: 'ember',
  },
  {
    id: 'friend-birthday-whatsapp-android',
    index: '13',
    title: 'Friend Birthday & WhatsApp Manager (Android)',
    shortTitle: 'Friend Birthday App',
    category: 'Full-Stack & Mobile',
    year: '2025',
    tagline:
      'Native Android Java app with SQLite contact CRUD, 3 interactive MPAndroidChart analytics dashboards, birthday detection, and one-tap WhatsApp greeting intents.',
    summary:
      'CSC557 Mobile Programming app (initial login screen scaffold by teammate Syamir; full friend directory, SQLite CRUD, analytics charts, birthday detector, phone normalization, and WhatsApp integration engineered by Ichiro Tomita).',
    role: 'Lead Android Developer (Core App, Analytics, Birthday & WhatsApp Modules)',
    problem:
      'Managing friend contacts, tracking upcoming birthdays across months, and launching formatted WhatsApp birthday greetings quickly from an offline-first mobile app.',
    architecture:
      'Android Activities (Java 11, Material Components) -> SQLiteOpenHelper (frienddatabase.db: _user & _friend) + MPAndroidChart (Pie/Bar/Line) + FriendUtils (Malaysian/international phone normalizer) -> Implicit WhatsApp API URI Intent.',
    highlights: [
      'Interactive 3-chart analytics dashboard: Gender PieChart, Age Group BarChart, and Monthly Birthdays LineChart',
      'Today & 30-day upcoming birthday matcher with Malaysian/international phone normalizer launching pre-filled WhatsApp wishes',
      'Backed by JUnit unit tests (FriendUtilsTest) and automated GitHub Actions Gradle Debug APK build CI',
    ],
    verifiedResults: 'Gradle testDebugUnitTest + assembleDebug APK build passing cleanly on GitHub Actions CI.',
    tech: ['Java 11', 'Android SDK 35', 'SQLite', 'MPAndroidChart', 'WhatsApp Intent', 'JUnit', 'Gradle CI'],
    githubUrl: 'https://github.com/tomita-ichiro/friend-birthday-whatsapp-android',
    accent: 'cobalt',
  },
  {
    id: 'senior-care-coordination-systems',
    index: '14',
    title: 'Senior Care Coordination System (Java EE)',
    shortTitle: 'Senior Care EE',
    category: 'Full-Stack & Mobile',
    year: '2025',
    tagline:
      'Multi-role Java EE web system (25 Servlets, 7 JavaBeans, 29 JSP views) coordinating elderly care records, guardians, caretakers, schedules, and medical vitals.',
    summary:
      'Public portfolio fork of our CSC584 Enterprise Programming team project preserving all 10 of my historical commits across caretaker management, duplicate-username validation, login/admin UI, and deployment, plus a JDK 11 compilation CI workflow.',
    role: 'Backend & UI Contributor (10 Commits · Caretaker, Auth Validation & Admin UI)',
    problem:
      'Care facilities need structured role-based tracking across admins, caretakers, seniors, guardians, daily activity schedules, and BMI/vitals medical logs.',
    architecture:
      'JSP Views (29 pages) <-> 25 Java EE HttpServlets (jBCrypt password hashing, session RBAC, duplicate-username checks) <-> 7 JavaBean Models <-> Apache Derby JDBC.',
    highlights: [
      'Full MVC separation across 7 entities (Admins, Caretakers, Guardians, Seniors, Activities, Schedules, Medicals)',
      'Implemented EditCaretakerServlet, caretaker CRUD/search screens, duplicate-username validation, and login/admin CSS',
      'Verified clean JDK 11 javac compilation across all 32 Java source files on GitHub Actions CI',
    ],
    verifiedResults: 'All 32 Java EE servlets & JavaBean models compile cleanly on JDK 11 GitHub Actions CI.',
    tech: ['Java EE', 'Servlets', 'JSP', 'JDBC', 'Apache Derby', 'jBCrypt', 'GitHub Actions'],
    githubUrl: 'https://github.com/tomita-ichiro/SeniorCareCoordinationSystems',
    image: '/images/projects/senior-care-history.png',
    accent: 'ember',
  },
  {
    id: 'diploma-portfolio-website',
    index: '15',
    title: 'Diploma Portfolio Website (2022 Archive)',
    shortTitle: '2022 Diploma Site',
    category: 'Frontend & Tools',
    year: '2022',
    tagline:
      'My early 2022 Diploma in Computer Science static portfolio — preserved, metadata-cleaned, and deployed on GitHub Pages as a historical milestone.',
    summary:
      'Retains the original 2022 Bootstrap design and gallery character while removing legacy PHP mail scripts, stripping photo EXIF metadata (86.2% lighter), and fixing media playback.',
    role: 'Author (Customized HTML Codex Template)',
    problem:
      'Preserving an early student project authentically while modernizing asset hygiene, privacy, and GitHub Pages compatibility.',
    architecture:
      'Static HTML/CSS/JS/Bootstrap -> Privacy-cleaned media (MP4 seekable video + YouTube nocookie embeds) -> GitHub Pages root deployment.',
    highlights: [
      'Reduced photo payload from 19.74 MB to 2.73 MB (86.2% smaller) with identifying EXIF stripped',
      'Preserved transparent template attribution ("Designed by HTML Codex · Customized by Ichiro Tomita")',
      'Verified looping hero animation with pause/resume control, gallery video seeking, and responsive embeds',
    ],
    verifiedResults: 'Live HTTP 200 on GitHub Pages across desktop and mobile viewports.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'GitHub Pages'],
    githubUrl: 'https://github.com/tomita-ichiro/diploma-portfolio-website',
    liveUrl: 'https://tomita-ichiro.github.io/diploma-portfolio-website/',
    image: 'https://raw.githubusercontent.com/tomita-ichiro/diploma-portfolio-website/main/docs/gallery-desktop.png',
    accent: 'cobalt',
  },
];

export const ARCHITECTURES: ArchitectureBlueprint[] = [
  {
    id: 'ai-automation',
    tab: '01 · AI & n8n RAG',
    title: 'Smart Factory AI Automation Pipeline',
    subtitle:
      'Multi-channel conversational agent bridging structured SQL production data, PGVector SOP retrieval, and automated executive Google Docs reporting.',
    repoUrl: 'https://github.com/tomita-ichiro/smart-factory-ai-assistant-n8n',
    repoLabel: 'smart-factory-ai-assistant-n8n',
    nodes: [
      {
        id: 'channels',
        label: 'Telegram + n8n Chat',
        sublabel: 'Dual Input Triggers',
        layer: 'Interface Layer',
        protocol: 'HTTPS Webhook / Chat Stream',
        security: 'Normalized input schema + HTML-escaped outbound replies (4000-char safe)',
        details:
          'Employees ask production or safety questions via Telegram or web chat; Normalize Chat Input standardizes source, chatId, username, and question.',
        x: 9,
        y: 26,
      },
      {
        id: 'agent',
        label: 'n8n AI Agent',
        sublabel: 'LLM + 8-Turn Memory',
        layer: 'Orchestration Layer',
        protocol: 'LangChain Tool Calling',
        security: 'Strict grounding prompt — refuses to invent specs or run write SQL',
        details:
          'Routes employee intent dynamically between live SQL analytics and semantic SOP search while preserving per-chat conversation history.',
        x: 38,
        y: 26,
      },
      {
        id: 'postgres',
        label: 'PostgreSQL + PGVector',
        sublabel: 'SQL Tables & 1536d Vectors',
        layer: 'Data & Knowledge Layer',
        protocol: 'Parameterized SQL ($1..$7)',
        security: 'Dedicated read-only DB role blueprint (factory_agent_ro) for Agent SQL tool',
        details:
          'Stores upserted production_records, employees, chat_interactions logs, and chunked SOP embeddings (topK=6 retrieval).',
        x: 68,
        y: 26,
      },
      {
        id: 'gdocs',
        label: 'Executive Report',
        sublabel: 'Automated Google Docs',
        layer: 'Reporting Layer',
        protocol: 'OAuth2 Google Drive API',
        security: 'Native n8n credentials only — zero hardcoded keys or personal folder IDs in repo',
        details:
          'Aggregates plant totals, per-machine defect rates, and latest 30 chat logs into a structured executive document.',
        x: 53,
        y: 74,
      },
    ],
    edges: [
      { from: 'channels', to: 'agent', label: 'Normalized Q&A' },
      { from: 'agent', to: 'postgres', label: 'SQL + RAG (topK=6)' },
      { from: 'postgres', to: 'gdocs', label: 'Aggregated KPIs' },
      { from: 'agent', to: 'gdocs', label: 'Audit Log Summary' },
    ],
  },
  {
    id: 'ot-security',
    tab: '02 · Operation Sentinel Cell+',
    title: 'OT AI SOC, mTLS Broker & 3D Digital Twin',
    subtitle:
      'Defense-in-depth OT cybersecurity & grounded AI triage stack protecting a Siemens S7-1214C cell with zero direct PLC actuation, mandatory HITL approval, and an authenticated 3D HMI.',
    repoUrl: 'https://github.com/tomita-ichiro/operation-sentinel-cell',
    repoLabel: 'operation-sentinel-cell',
    nodes: [
      {
        id: 'plc',
        label: 'Siemens S7-1214C + Edge',
        sublabel: '22 PLC Tags · Wazuh SIEM',
        layer: 'Purdue Level 1–2 (Field & Edge)',
        protocol: 'S7comm (:102) -> Node-RED Edge',
        security: 'Hardwired NC E-Stop (I1.1) & Stop (I0.1); custom Wazuh rules 100500–100503 chained off 86600',
        details:
          'Polls 22 physical briefcase tags and aggregates real-time Wazuh FIM + MQTT audit logs on the Ubuntu Edge/SIEM host.',
        x: 9,
        y: 30,
      },
      {
        id: 'broker',
        label: 'Aedes mTLS Broker',
        sublabel: 'Port 8883 Only (1883 Off)',
        layer: 'Purdue Level 3 (Secure Conduit)',
        protocol: 'MQTTS · TLS 1.2+ Mutual Auth',
        security: 'Client X.509 CN == MQTT user + bcrypt + role ACL denying cell04/cmd to sentinel-advisory',
        details:
          'Enforces Red Line #2 at the broker boundary, writes structured JSONL audit logs for Wazuh, and streams events non-blocking to n8n.',
        x: 40,
        y: 30,
      },
      {
        id: 'n8n-hitl',
        label: 'n8n SPPC 01–06 + HITL',
        sublabel: '6-File RAG · Zero-Tunnel Poller',
        layer: 'Purdue Level 3.5 (AI SOC)',
        protocol: 'Localhost Webhooks + Outbound HTTPS',
        security: '11-pattern prompt-injection shield, Severity Floor, Alert Storm Breaker & Shift Supervisor approval gate',
        details:
          'Requires human Telegram/Sheets approval before issuing Act 854 SOC reports or publishing EN/BM shop-floor advisory banners.',
        x: 72,
        y: 20,
      },
      {
        id: 'dashboard-3d',
        label: '3D Digital Twin + MariaDB',
        sublabel: 'Three.js (:5173) · Parameterized SQL',
        layer: 'Read-Only HMI & Historian',
        protocol: 'Authenticated Same-Origin WS Proxy',
        security: 'Salted scrypt login, 5-fail lockout, ALCOA+ NDJSON audit log, <10ms Copilot scope guard',
        details:
          'Visualizes live S7-1214C conveyor motion, sensors, %M50.x memory guard, and approved EN/BM banners with zero PLC write paths.',
        x: 72,
        y: 72,
      },
    ],
    edges: [
      { from: 'plc', to: 'broker', label: 'S7 -> mTLS 8883' },
      { from: 'broker', to: 'n8n-hitl', label: 'Events / Banner' },
      { from: 'broker', to: 'dashboard-3d', label: 'Read-Only WS + SQL' },
    ],
  },
  {
    id: 'fullstack-ai',
    tab: '03 · Full-Stack & Cloud AI',
    title: 'Mobile, Web & Cloud AI Applications',
    subtitle:
      'Production-minded client/server architectures spanning Flutter/Android apps, REST APIs, Azure AI Language fallback pipelines, and automated testing.',
    repoUrl: 'https://github.com/tomita-ichiro/attendwise-fyp',
    repoLabel: 'attendwise-fyp + mymahir-it-ticket-triage',
    nodes: [
      {
        id: 'clients',
        label: 'Flutter / Android / Web',
        sublabel: 'BLoC · Java · Retrofit · ZXing',
        layer: 'Client Tier',
        protocol: 'HTTPS REST / JSON',
        security: 'Session-scoped bearer tokens; no sensitive payload logging in release builds',
        details:
          'Cross-platform banking modules built with Flutter/BLoC at Bank Islam, plus AttendWise Android QR scanner and web dashboards.',
        x: 10,
        y: 45,
      },
      {
        id: 'api',
        label: 'REST API & Auth Layer',
        sublabel: 'PHP / Python Azure Functions',
        layer: 'Application Tier',
        protocol: 'HS256 Bearer · Strict Validation',
        security: 'Role + ownership enforcement, CORS allowlist, validated media uploads',
        details:
          'Handles dynamic 10-second QR verification, role-isolated lecturer/student queries, and serverless ticket triage endpoints.',
        x: 42,
        y: 45,
      },
      {
        id: 'ai-engine',
        label: 'Azure AI + Fallback',
        sublabel: 'NLP & Deterministic Rules',
        layer: 'Intelligence Tier',
        protocol: 'Azure AI Language REST',
        security: 'Graceful offline keyword fallback + confidence scoring + manual override',
        details:
          'Extracts key phrases and classifies IT tickets across 6 categories without breaking when cloud AI credentials are unavailable.',
        x: 74,
        y: 22,
      },
      {
        id: 'tests',
        label: 'Automated Verification',
        sublabel: '57 pytest + 38 API Assertions',
        layer: 'Quality Assurance',
        protocol: 'GitHub Actions CI',
        security: 'Regression-tested auth denials (401/403/404), duplicate QR & fallback paths',
        details:
          'Verified with CI test suites and real physical-device testing rather than relying on unverified assumptions.',
        x: 74,
        y: 72,
      },
    ],
    edges: [
      { from: 'clients', to: 'api', label: 'Authenticated REST' },
      { from: 'api', to: 'ai-engine', label: 'NLP + Fallback' },
      { from: 'api', to: 'tests', label: 'CI Regression Suite' },
    ],
  },
];

export const CAPABILITIES = [
  {
    num: '01',
    title: 'AI & Workflow Automation',
    description:
      'Designing practical AI agents, RAG pipelines, and scheduled workflows using n8n, Hermes Agent, Node-RED, Microsoft Power Automate, Azure AI Language, and PGVector to eliminate repetitive manual operations.',
    tags: ['n8n', 'Hermes Agent', 'PGVector RAG', 'Node-RED', 'Azure AI Language', 'Power Automate', 'Webhooks'],
  },
  {
    num: '02',
    title: 'Backend, Full-Stack & Mobile Systems',
    description:
      'Building maintainable APIs, structured databases, and clean user interfaces across Python, TypeScript/Node.js, Dart/Flutter, Java, PHP, and React — backed by real enterprise banking internship experience.',
    tags: ['Python', 'REST APIs', 'TypeScript / Node.js', 'Flutter / BLoC', 'React', 'PostgreSQL / MySQL', 'Java / PHP'],
  },
  {
    num: '03',
    title: 'OT/ICS & Cybersecurity Operations',
    description:
      'Hands-on training in defensive monitoring, network segmentation, and industrial telemetry hardening: Wazuh SIEM, OPNsense VLAN firewalls, mTLS MQTT brokers, Siemens S7-1200, Wireshark, and Nmap.',
    tags: ['Wazuh SIEM', 'OPNsense', 'MQTT / mTLS', 'Siemens S7-1200', 'Wireshark', 'Nmap', 'Linux Hardening'],
  },
];

export type SkillGroup = 'All' | 'Languages' | 'AI & Automation' | 'Cybersecurity & OT' | 'Data & Cloud';

export const SKILLS: { name: string; group: Exclude<SkillGroup, 'All'>; tag: string }[] = [
  { name: 'Python', group: 'Languages', tag: 'Core' },
  { name: 'TypeScript / JS', group: 'Languages', tag: 'Web & Node' },
  { name: 'Dart / Flutter', group: 'Languages', tag: 'Bank Islam' },
  { name: 'Java (Android)', group: 'Languages', tag: 'FYP' },
  { name: 'PHP', group: 'Languages', tag: 'Backend' },
  { name: 'SQL', group: 'Languages', tag: 'Relational' },
  { name: 'n8n & Hermes Agents', group: 'AI & Automation', tag: 'AI Agents' },
  { name: 'PGVector / RAG', group: 'AI & Automation', tag: 'GenAI' },
  { name: 'Node-RED', group: 'AI & Automation', tag: 'OT / IoT' },
  { name: 'Azure AI Language', group: 'AI & Automation', tag: 'NLP' },
  { name: 'Power Automate', group: 'AI & Automation', tag: 'Enterprise' },
  { name: 'OpenCV / MediaPipe', group: 'AI & Automation', tag: 'Vision' },
  { name: 'Wazuh SIEM', group: 'Cybersecurity & OT', tag: 'Blue Team' },
  { name: 'OPNsense / VLANs', group: 'Cybersecurity & OT', tag: 'Firewall' },
  { name: 'MQTT / mTLS / OpenSSL', group: 'Cybersecurity & OT', tag: 'Hardening' },
  { name: 'Siemens S7-1200', group: 'Cybersecurity & OT', tag: 'OT / PLC' },
  { name: 'Wireshark / Nmap', group: 'Cybersecurity & OT', tag: 'Analysis' },
  { name: 'Linux / Kali', group: 'Cybersecurity & OT', tag: 'Systems' },
  { name: 'PostgreSQL / MariaDB', group: 'Data & Cloud', tag: 'Databases' },
  { name: 'REST APIs / WebSockets', group: 'Data & Cloud', tag: 'Integration' },
  { name: 'Git / GitHub Actions', group: 'Data & Cloud', tag: 'CI / CD' },
  { name: 'Cloudflare / Azure / AWS', group: 'Data & Cloud', tag: 'Cloud & Edge' },
  { name: 'Power BI', group: 'Data & Cloud', tag: 'Analytics' },
  { name: 'Pytest / Node Test', group: 'Data & Cloud', tag: 'QA' },
];

export const TRAITS = [
  {
    title: 'Automation Builder',
    code: 'TRAIT // 01',
    desc: 'Whether with n8n, Hermes Agents, Node-RED, Power Automate, or CI pipelines, I love turning repetitive manual operations into reliable workflows.',
  },
  {
    title: 'Systems Thinker',
    code: 'TRAIT // 02',
    desc: 'I connect moving parts — from PLC registers and mTLS brokers to AI agents and clean APIs — so the entire pipeline works end to end.',
  },
  {
    title: 'Security-Minded',
    code: 'TRAIT // 03',
    desc: 'Trained in regulated banking confidentiality and hands-on OT hardening: least privilege, strict sanitization, and honest boundaries.',
  },
  {
    title: 'Disciplined Athlete',
    code: 'TRAIT // 04',
    desc: 'Taekwondo instructor, former club president, and university medallist — bringing consistency, coaching, and composure under pressure.',
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    period: 'Oct 2026 – Dec 2026',
    role: 'Cybersecurity & Network Analytics Trainee (MARA EEP)',
    org: 'Selangor Human Resource Development Centre (SHRDC)',
    location: 'Shah Alam, Selangor',
    type: 'Training',
    summary:
      'Intensive hands-on Industry 4.0 training spanning Blue Team SIEM, enterprise network segmentation, OT/ICS hardening, and Generative AI workflow automation.',
    bullets: [
      'Engineered Operation Sentinel Cell+ capstone: 6 n8n HITL workflows (101 nodes), zero-tunnel Telegram approval poller, hardened Aedes mTLS broker, Wazuh custom rules (100500–100503), MV3 Wazuh Copilot extension, and an authenticated Three.js 3D Digital Twin.',
      'Built a 34-node n8n Smart Factory AI Assistant (PostgreSQL + PGVector RAG + Telegram/Docs) and an autonomous Hermes Job Scout Agent with weekday Telegram cron digests.',
      'Configured OPNsense VLAN segmentation (Staff/Guest/IoT), Wazuh SIEM threat hunting/FIM rules, parameterized MariaDB historians, and live Siemens S7-1200 telemetry dashboards.',
    ],
    tags: ['n8n', 'Hermes Agent', 'Wazuh', 'OPNsense', 'Siemens S7-1200', 'Node-RED', 'mTLS'],
  },
  {
    period: 'Apr 2026 – Sep 2026',
    role: 'Software Development Intern (Product Engineering)',
    org: 'Bank Islam Malaysia Berhad',
    location: 'Kuala Lumpur, Malaysia',
    type: 'Industry',
    summary:
      'Six-month software engineering internship developing internal digital banking modules and workflow automation in a regulated financial environment.',
    bullets: [
      'Built Microsoft Power Automate workflows to send task email alerts, archive email attachments to cloud storage, and sync updates to Microsoft Teams.',
      'Developed and maintained 5 internal digital banking screens using Flutter, Dart, BLoC architecture, and reusable UI components.',
      'Integrated backend REST APIs and resolved UI, connectivity, and data-retrieval bugs during system testing under strict banking confidentiality.',
    ],
    tags: ['Flutter', 'Dart', 'BLoC', 'REST APIs', 'Power Automate', 'Git/GitHub'],
  },
  {
    period: 'Apr 2024 – Sep 2026',
    role: 'Bachelor of Computer Science (Hons.)',
    org: 'Universiti Teknologi MARA (UiTM) Shah Alam',
    location: 'Selangor, Malaysia',
    type: 'Education',
    summary:
      'Graduated with CGPA 3.79, awarded Anugerah Naib Canselor (4× consecutive Dean’s List), and sponsored under the PETRONAS Education Sponsorship Programme (PESP).',
    bullets: [
      'Developed AttendWise (Android + PHP/MySQL dynamic 10s QR attendance platform) as Final Year Project.',
      'Served in Technical & Logistics Committees across 5 major UiTM Shah Alam programmes (MDS, Campus Elections, Parlimen Mahasiswa live streaming).',
    ],
    tags: ['CGPA 3.79', 'Anugerah Naib Canselor', 'PETRONAS PESP Scholar'],
  },
  {
    period: 'Sep 2022 – Feb 2023',
    role: 'Information Technology Intern (Solution Development)',
    org: 'SAE Malaysia Sdn. Bhd.',
    location: 'Sungai Buloh, Selangor',
    type: 'Industry',
    summary:
      'Six-month industrial IT & web development internship with direct exposure to real SCADA/industrial monitoring sites (TNB & PETRONAS Gas Processing Plant).',
    bullets: [
      'Built responsive database-backed web applications and dashboards using HTML, CSS, JavaScript, PHP, and MySQL.',
      'Configured and troubleshot LAN/WAN connectivity and obtained NIOSH Tenaga Safety Passport for industrial site visits.',
    ],
    tags: ['HTML/CSS/JS', 'PHP', 'MySQL', 'LAN/WAN', 'Industrial Sites'],
  },
  {
    period: 'Oct 2020 – Mar 2023',
    role: 'Diploma in Computer Science',
    org: 'Universiti Teknologi MARA (UiTM) Tapah',
    location: 'Perak, Malaysia',
    type: 'Education',
    summary:
      'Graduated with CGPA 3.80 (Anugerah Naib Canselor) while serving as President of Kelab Taekwondo UiTM Tapah and winning SUKIPT 2022 Bronze.',
    bullets: [
      'Built core foundations in programming, databases, networking, and web engineering.',
      'Led club administration, event coordination, training, and financial oversight as Taekwondo Club President.',
    ],
    tags: ['CGPA 3.80', 'Anugerah Naib Canselor', 'Club President'],
  },
];

export const RECOGNITIONS: RecognitionItem[] = [
  {
    year: '2026',
    title: 'Anugerah Naib Canselor (Vice Chancellor’s Award)',
    issuer: 'Universiti Teknologi MARA (UiTM)',
    category: 'Award',
    detail: 'Dean’s List across every semester for both BSc Computer Science (CGPA 3.79) and Diploma (CGPA 3.80).',
  },
  {
    year: '2024–2026',
    title: 'PETRONAS Education Sponsorship Programme (PESP) Scholar',
    issuer: 'PETRONAS',
    category: 'Scholarship',
    detail: 'Full scholarship recipient for Bachelor of Computer Science (Hons.) at UiTM Shah Alam.',
  },
  {
    year: '2026',
    title: 'Microsoft Full-Stack Developer Professional Certificate',
    issuer: 'Microsoft',
    category: 'Certification',
    detail: 'Verified full-stack architecture, backend services, frontend development, and modern software workflows.',
  },
  {
    year: '2026',
    title: 'AWS Kiro AI SDLC Workshop',
    issuer: 'AWS Malaysia',
    category: 'Certification',
    detail: 'Hands-on team training in AI-assisted software lifecycle with Java/Spring Boot, Angular, PostgreSQL, and EC2.',
  },
  {
    year: '2018–Present',
    title: 'Taekwondo Instructor & University Medallist',
    issuer: 'Aspirasi Taekwondo Club · UiTM',
    category: 'Leadership',
    detail: 'Mentoring 20+ students weekly; SUKIPT 2022 Bronze, SUPER UiTM 2025 Silver, SAF 2026 Aerodance Silver.',
  },
  {
    year: '2024–2026',
    title: 'Technical & Logistics Committee (5 Major Campus Events)',
    issuer: 'UiTM Shah Alam',
    category: 'Leadership',
    detail: 'Live broadcast/OBS engineering & technical operations for Parlimen Mahasiswa, MDS, and Campus Elections.',
  },
];
