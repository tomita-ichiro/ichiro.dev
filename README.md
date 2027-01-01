# ichiro.dev — Ichiro Tomita's Portfolio Source Showcase

[![Build & Verify Public Showcase](https://github.com/tomita-ichiro/ichiro.dev/actions/workflows/ci.yml/badge.svg)](https://github.com/tomita-ichiro/ichiro.dev/actions/workflows/ci.yml)
[![Live Production Site](https://img.shields.io/badge/Live%20Site-ichiro.dev-2563eb?style=flat)](https://ichiro.dev)
[![Copyright](https://img.shields.io/badge/Copyright-All%20Rights%20Reserved-ec4899?style=flat)](#copyright--ownership)

Public source-code showcase for my personal engineering portfolio deployed live at **[https://ichiro.dev](https://ichiro.dev)** on **Cloudflare Workers Static Assets**.

> **Live Website:** https://ichiro.dev  
> **Note:** Personal portrait photographs, direct-contact resume PDF, background audio, and deployment credentials are intentionally stripped from this public showcase and replaced with lightweight placeholders. Production builds run automatically from a separate private deployment repository.

![ichiro.dev Architecture & Engineering Highlights](docs/preview.png)

---

## Engineering Highlights

- **Interactive 3D Physics Lanyard ([`Lanyard3D.tsx`](src/components/Lanyard3D.tsx)):** Custom Verlet-integration rope & rigid-body swing/spin simulation built in **Three.js + React Three Fiber (`@react-three/fiber` / `@react-three/drei`)** with pixel-accurate window raycasting (`0px` offset), procedural high-DPI `CanvasTexture` badge plates, and a dedicated touch-safe compact stage on mobile viewports.
- **Interactive System Architecture Explorer ([`ArchitectureExplorer.tsx`](src/components/ArchitectureExplorer.tsx)):** Deterministic 3-column topology canvas using `ResizeObserver` + real DOM bounding-box anchor math to render animated SVG Bezier data-flow connectors and a live security-boundary & protocol Node Inspector.
- **Zero-FOUT Typography & Circular-Wipe Theme Transition ([`App.tsx`](src/App.tsx), [`Preloader.tsx`](src/components/Preloader.tsx)):** Self-hosted `@fontsource` (`Syne`, `Inter`, `JetBrains Mono`) gated on `document.fonts.load(...)` before preloader exit, paired with a `document.startViewTransition` + `flushSync` radial reveal anchored to the exact center of the theme button.
- **Smooth Inertia Scrolling with Modal Scroll Locking ([`App.tsx`](src/App.tsx), [`WorkGallery.tsx`](src/components/WorkGallery.tsx)):** Lenis smooth scroll with reference-counted `portfolio:scroll-lock` pause/resume and `data-lenis-prevent` isolation so overlays, case-study modals, and the interactive `⌘K` terminal scroll natively without moving the background page.
- **Production Edge Deployment & Security Headers ([`public/_headers`](public/_headers), [`index.html`](index.html)):** Cloudflare Workers Static Assets with Strict TLS 1.3, HSTS, `X-Frame-Options: DENY`, `nosniff`, immutable hashed `/assets/*` caching, canonical `www` → apex `301` redirect, JSON-LD `Person`/`WebSite` structured data, `sitemap.xml`, and Web3Forms API integration.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Core Framework** | React 19, TypeScript 5.8, Vite 6, Tailwind CSS v4 |
| **3D & Motion** | Three.js, `@react-three/fiber`, `@react-three/drei`, Framer Motion, Lenis |
| **Typography & Icons** | Self-hosted `@fontsource/syne`, `@fontsource/inter`, `@fontsource/jetbrains-mono`, Lucide React, custom solid SVG brand icons |
| **Forms & SEO** | Web3Forms API (with `mailto:` fallback), JSON-LD Schema.org, `robots.txt`, `sitemap.xml` |
| **Production Hosting** | Cloudflare Workers Static Assets + Workers Builds CI/CD + Cloudflare Web Analytics |

---

## Repository Structure

```text
ichiro.dev/
├── src/
│   ├── App.tsx                             # Lenis scroll + lock manager, View Transition theme wipe, audio controller
│   ├── data/portfolioData.ts               # Structured portfolio metadata, projects, architectures, skills, timeline
│   └── components/
│       ├── Preloader.tsx                   # Font-gated intro preloader
│       ├── Navbar.tsx                      # Floating pill nav, music toggle, mobile drawer & bottom toast
│       ├── Hero.tsx                        # 3-column editorial hero with scroll/mouse parallax & pose crossfade
│       ├── WorkGallery.tsx                 # 3D coverflow carousel, filterable repo archive & case-study modal
│       ├── ArchitectureExplorer.tsx        # ResizeObserver SVG topology canvas + protocol/security Node Inspector
│       ├── CapabilitiesSkills.tsx          # Filterable stack tiles & numbered capability pillars
│       ├── AboutLanyard.tsx                # Fixed-height typewriter bio, trait card deck & 3D lanyard host
│       ├── Lanyard3D.tsx                   # Custom Verlet-physics 3D WebGL badge & woven ribbon
│       ├── JourneyRecognition.tsx          # Glowing timeline & academic/leadership honors
│       ├── ContactSection.tsx              # Direct channels + Web3Forms contact form
│       ├── CommandTerminal.tsx             # Ctrl+K / ⌘K interactive terminal & quick-jump palette
│       └── MessageDrawer.tsx               # Floating quick-message drawer
├── public/
│   ├── _headers                            # Cloudflare edge security & cache headers
│   ├── robots.txt & sitemap.xml            # Search indexing metadata
│   └── images/portraits/*.svg              # Monogram placeholders (personal portraits excluded)
├── scripts/verify-public-mirror.mjs        # Automated CI hygiene & copyright protection check
└── .github/workflows/ci.yml                # Runs hygiene checks + `tsc -b && vite build`
```

---

## Inspect & Build Locally

```bash
npm install
npm run verify:public
npm run build
npm run dev
```

*(Note: Local preview from this public repository renders monogram SVG placeholders in place of personal portraits and disables audio/resume downloads by default. Visit **[https://ichiro.dev](https://ichiro.dev)** for the full production experience.)*

---

## Copyright & Ownership

**© 2026–2027 Ichiro Tomita (`https://ichiro.dev`). All Rights Reserved.**

This repository is made public **strictly for portfolio code inspection and technical review** (e.g., by recruiters, hiring managers, and engineering peers). **No license is granted.**

Copying, forking for redistribution, cloning, re-skinning, publishing, or reusing the design, layout, source code, custom components, copy, or branding—in whole or in part, for personal or commercial use—without prior written permission from **Ichiro Tomita** is strictly prohibited.
