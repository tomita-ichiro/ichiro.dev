// Copyright (c) 2026 Ichiro Tomita (https://ichiro.dev). All Rights Reserved.
import { useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Network, ExternalLink, Radio } from 'lucide-react';
import { ARCHITECTURES, type ArchNode } from '../data/portfolioData';

interface EdgeLine {
  key: string;
  d: string;
  midX: number;
  midY: number;
  label: string;
}

export function ArchitectureExplorer() {
  const [activeArchId, setActiveArchId] = useState(ARCHITECTURES[0].id);
  const arch = ARCHITECTURES.find((a) => a.id === activeArchId) || ARCHITECTURES[0];
  const [selectedNodeId, setSelectedNodeId] = useState(arch.nodes[0].id);
  const [edgeLines, setEdgeLines] = useState<EdgeLine[]>([]);
  const [stageSize, setStageSize] = useState({ width: 700, height: 340 });

  const stageRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const selectedNode = arch.nodes.find((n) => n.id === selectedNodeId) || arch.nodes[0];

  function switchBlueprint(id: string) {
    setActiveArchId(id);
    const next = ARCHITECTURES.find((a) => a.id === id);
    if (next) setSelectedNodeId(next.nodes[0].id);
  }

  // Group nodes into clean deterministic columns (Col 0: Input -> Col 1: Core -> Col 2: Targets)
  const col0: ArchNode[] = arch.nodes.slice(0, 1);
  const col1: ArchNode[] = arch.nodes.slice(1, 2);
  const col2: ArchNode[] = arch.nodes.slice(2);

  // Measure real DOM positions so curved SVG edges ALWAYS align 100% accurately inside the box
  useLayoutEffect(() => {
    const computeLines = () => {
      const stage = stageRef.current;
      if (!stage) return;
      const stageRect = stage.getBoundingClientRect();
      if (stageRect.width < 10 || stageRect.height < 10) return;
      setStageSize({ width: Math.round(stageRect.width), height: Math.round(stageRect.height) });

      const lines: EdgeLine[] = [];
      for (const edge of arch.edges) {
        const fromEl = nodeRefs.current[edge.from];
        const toEl = nodeRefs.current[edge.to];
        if (!fromEl || !toEl) continue;

        const a = fromEl.getBoundingClientRect();
        const b = toEl.getBoundingClientRect();

        const x1 = a.right - stageRect.left;
        const y1 = a.top + a.height / 2 - stageRect.top;
        const x2 = b.left - stageRect.left;
        const y2 = b.top + b.height / 2 - stageRect.top;

        // If connecting vertically inside column 2 (e.g. postgres -> gdocs)
        const sameColumn = Math.abs(a.left - b.left) < 40;
        if (sameColumn) {
          const sx = a.left + a.width / 2 - stageRect.left;
          const sy = a.bottom - stageRect.top;
          const ex = b.left + b.width / 2 - stageRect.left;
          const ey = b.top - stageRect.top;
          lines.push({
            key: `${edge.from}-${edge.to}`,
            d: `M ${sx} ${sy} L ${ex} ${ey}`,
            midX: (sx + ex) / 2,
            midY: (sy + ey) / 2,
            label: edge.label,
          });
        } else {
          const dx = Math.max(32, (x2 - x1) * 0.48);
          const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
          lines.push({
            key: `${edge.from}-${edge.to}`,
            d,
            midX: (x1 + x2) / 2,
            midY: (y1 + y2) / 2 - 10,
            label: edge.label,
          });
        }
      }
      setEdgeLines(lines);
    };

    computeLines();
    const rafId = requestAnimationFrame(computeLines);
    const ro = new ResizeObserver(computeLines);
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('resize', computeLines);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('resize', computeLines);
    };
  }, [arch]);

  function renderNode(node: ArchNode, registerRef: boolean) {
    const active = node.id === selectedNode.id;
    return (
      <motion.button
        key={node.id}
        ref={
          registerRef
            ? (el) => {
                nodeRefs.current[node.id] = el;
              }
            : undefined
        }
        type="button"
        onClick={() => setSelectedNodeId(node.id)}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className={`relative z-10 w-full rounded-2xl border p-4 text-left transition ${
          active
            ? 'border-[var(--accent-a)] bg-[#0f172a] shadow-[0_0_28px_rgba(37,99,235,0.32)]'
            : 'border-[var(--line)] bg-[#0a1020]/95 hover:border-[var(--accent-b-bright)]'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-tech text-[9px] uppercase tracking-[0.15em] text-[var(--accent-a)]">
            {node.layer}
          </span>
          <span
            className="h-2 w-2 shrink-0 rounded-full"
            style={{
              backgroundColor: active ? 'var(--accent-a)' : 'var(--accent-b-soft)',
              boxShadow: active ? '0 0 10px var(--accent-a)' : 'none',
            }}
          />
        </div>
        <div className="mt-1.5 font-display text-sm font-bold leading-snug text-white">{node.label}</div>
        <div className="mt-1 font-mono-tech text-[10px] leading-snug text-[#94a9bc]">{node.sublabel}</div>
      </motion.button>
    );
  }

  return (
    <section id="architecture" className="relative mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <motion.div
        initial={{ opacity: 0.85, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
        className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
      >
        <div className="min-w-0">
          <div className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[var(--accent-a)]">
            02 // Interactive Blueprint
          </div>
          <h2 className="mt-1 font-display text-[24px] font-extrabold uppercase leading-tight tracking-[-0.03em] sm:text-4xl lg:text-[42px]">
            Systems In <span className="text-[var(--accent-b-soft)]">Motion.</span>
          </h2>
          <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
            Click any architecture tab and inspect individual nodes to see exact protocols, data flow, and security
            boundaries across my flagship systems.
          </p>
        </div>

        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:shrink-0 lg:flex-nowrap lg:overflow-visible lg:pb-0">
          {ARCHITECTURES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => switchBlueprint(item.id)}
              className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.11em] transition ${
                activeArchId === item.id
                  ? 'font-semibold text-white shadow-lg'
                  : 'glass-panel text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
              style={activeArchId === item.id ? { background: 'var(--accent-grad-h)' } : undefined}
            >
              {item.tab}
            </button>
          ))}
        </div>
      </motion.div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(310px,0.85fr)]">
        {/* Interactive Visual Canvas (Mathematically Contained 3-Column Topology) */}
        <div className="glass-panel relative overflow-hidden rounded-3xl p-4 sm:p-5">
          <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-60" />
          <div
            className="pointer-events-none absolute -left-20 top-0 h-60 w-60 rounded-full blur-3xl opacity-25"
            style={{ backgroundColor: 'var(--accent-a)' }}
          />
          <div
            className="pointer-events-none absolute -bottom-16 right-0 h-60 w-60 rounded-full blur-3xl opacity-25"
            style={{ backgroundColor: 'var(--accent-b)' }}
          />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-4">
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--accent-a)]">
                INTERACTIVE TOPOLOGY · CLICK ANY NODE
              </div>
              <h3 className="mt-0.5 font-display text-lg font-bold sm:text-xl">{arch.title}</h3>
            </div>
            <a
              href={arch.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[var(--line)] bg-white/[0.03] px-3 py-1.5 font-mono-tech text-[10.5px] text-[var(--text-muted)] transition hover:border-[var(--accent-a)] hover:text-[var(--text)] sm:px-3.5 sm:text-[11px]"
            >
              <span className="truncate">{arch.repoLabel}</span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </a>
          </div>

          {/* Contained 3-Column Interactive Graph Stage (Desktop/Tablet) */}
          <div
            ref={stageRef}
            className="relative hidden min-h-[260px] w-full items-center overflow-hidden rounded-2xl border border-[var(--line)] bg-[#050911]/90 p-4 sm:grid sm:grid-cols-3 sm:gap-7"
          >
            {/* Dynamic Exact-Anchor SVG Connectors */}
            <svg
              width={stageSize.width}
              height={stageSize.height}
              viewBox={`0 0 ${stageSize.width} ${stageSize.height}`}
              className="pointer-events-none absolute inset-0 z-0 h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="archPulseGrad"
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1="0"
                  x2={stageSize.width}
                  y2={stageSize.height}
                >
                  <stop offset="0%" stopColor="var(--accent-a)" />
                  <stop offset="100%" stopColor="var(--accent-b-bright)" />
                </linearGradient>
              </defs>
              {edgeLines.map((line, idx) => (
                <g key={line.key}>
                  <path
                    d={line.d}
                    fill="none"
                    stroke="rgba(148,197,214,0.34)"
                    strokeWidth="1.8"
                    strokeDasharray="5 5"
                  />
                  <motion.path
                    d={line.d}
                    fill="none"
                    stroke="url(#archPulseGrad)"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0.4 }}
                    animate={{ pathLength: [0, 1], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 2.3, repeat: Infinity, delay: idx * 0.45, ease: 'easeInOut' }}
                  />
                </g>
              ))}
            </svg>

            <div className="relative z-10 flex flex-col justify-center gap-4">
              {col0.map((node) => renderNode(node, true))}
            </div>
            <div className="relative z-10 flex flex-col justify-center gap-4">
              {col1.map((node) => renderNode(node, true))}
            </div>
            <div className="relative z-10 flex flex-col justify-center gap-5">
              {col2.map((node) => renderNode(node, true))}
            </div>
          </div>

          {/* Mobile Stacked Node List with Subtle Flow Connectors */}
          <div className="flex flex-col sm:hidden">
            {arch.nodes.map((node, idx) => (
              <div key={node.id}>
                {renderNode(node, false)}
                {idx < arch.nodes.length - 1 && (
                  <div className="flex justify-center py-1" aria-hidden="true">
                    <span className="h-4 w-[1.5px] bg-gradient-to-b from-[var(--accent-a)] to-[var(--accent-b-bright)] opacity-70" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <p className="relative z-10 mt-3 text-xs leading-relaxed text-[var(--text-muted)]">{arch.subtitle}</p>
        </div>

        {/* Live Node Security & Protocol Inspector */}
        <motion.div
          key={`${arch.id}-${selectedNode.id}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel flex flex-col justify-between rounded-3xl p-5"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-b-bright)]/40 bg-[var(--accent-b)]/15 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent-b-soft)]">
              <Radio className="h-3 w-3 animate-pulse" />
              Node Inspector
            </div>
            <div className="mt-3 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-a)]">
              {selectedNode.layer}
            </div>
            <h3 className="mt-0.5 font-display text-xl font-extrabold">{selectedNode.label}</h3>
            <p className="font-mono-tech text-xs text-[var(--text-muted)]">{selectedNode.sublabel}</p>

            <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">{selectedNode.details}</p>

            <div className="mt-4 space-y-2.5">
              <div className="rounded-2xl border border-[var(--line)] bg-white/[0.02] p-3">
                <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent-a)]">
                  <Network className="h-3.5 w-3.5" />
                  Protocol / Transport
                </div>
                <div className="mt-1 font-mono-tech text-xs text-[var(--text)]">{selectedNode.protocol}</div>
              </div>

              <div className="rounded-2xl border border-[var(--line)] bg-white/[0.02] p-3">
                <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent-b-soft)]">
                  <Shield className="h-3.5 w-3.5" />
                  Security Boundary
                </div>
                <div className="mt-1 text-xs leading-relaxed text-[var(--text)]">{selectedNode.security}</div>
              </div>
            </div>
          </div>

          <div className="mt-4 border-t border-[var(--line)] pt-3 font-mono-tech text-[11px] text-[var(--text-muted)]">
            Connected edges:{' '}
            <span className="text-[var(--text)]">
              {arch.edges
                .filter((e) => e.from === selectedNode.id || e.to === selectedNode.id)
                .map((e) => e.label)
                .join(' · ')}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
