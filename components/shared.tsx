"use client";

import { useEffect, useRef, useState } from "react";

export function LogoMark({ size = 28, color }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path d="M3 4v10a7 7 0 0 0 7 7" stroke={color || "currentColor"} strokeWidth="2.2" strokeLinecap="round"/>
      <path d="M25 24V14a7 7 0 0 0-7-7" stroke={color || "currentColor"} strokeWidth="2.2" strokeLinecap="round"/>
      <circle cx="14" cy="14" r="2.4" fill="var(--accent)"/>
    </svg>
  );
}

export function Arrow({ size = 14 }: { size?: number }) {
  return (
    <svg className="arrow" width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function ArrowUR({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M5 11L11 5M5 5h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

/* Count-up */
export function Count({
  to,
  duration = 1600,
  decimals = 0,
  format,
}: {
  to: number;
  duration?: number;
  decimals?: number;
  format?: (v: number) => string;
}) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            setVal(to * eased);
            if (t < 1) requestAnimationFrame(tick);
            else setVal(to);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [to, duration]);

  const display = format ? format(val) : val.toFixed(decimals);
  return <span ref={ref} className="count tabular">{display}</span>;
}

/* Network viz for hero */
export function NetworkViz({ animate = true }: { animate?: boolean }) {
  const nodes = [
    { x: 50, y: 50, r: 6, hub: true },
    { x: 20, y: 22 }, { x: 78, y: 18 }, { x: 88, y: 48 }, { x: 80, y: 78 },
    { x: 50, y: 88 }, { x: 18, y: 78 }, { x: 10, y: 50 },
    { x: 32, y: 8 }, { x: 65, y: 8 }, { x: 92, y: 28 }, { x: 92, y: 70 },
    { x: 68, y: 92 }, { x: 32, y: 92 }, { x: 8, y: 70 }, { x: 8, y: 28 },
  ];
  return (
    <svg className="network" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
      <defs>
        <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.4"/>
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="40" fill="url(#nodeGlow)"/>
      {nodes.slice(1).map((n, i) => (
        <line key={"l" + i} x1="50" y1="50" x2={n.x} y2={n.y}
              stroke="var(--line-2)" strokeWidth="0.25"
              strokeDasharray={animate ? "0.6 0.4" : "0"}>
          {animate && <animate attributeName="stroke-dashoffset" from="0" to="10" dur={`${6 + (i % 4)}s`} repeatCount="indefinite"/>}
        </line>
      ))}
      <circle cx="50" cy="50" r="42" fill="none" stroke="var(--line)" strokeWidth="0.15"/>
      <circle cx="50" cy="50" r="32" fill="none" stroke="var(--line)" strokeWidth="0.15"/>
      <circle cx="50" cy="50" r="22" fill="none" stroke="var(--line)" strokeWidth="0.15"/>
      {nodes.map((n, i) => (
        <g key={"n" + i}>
          {n.hub && <circle cx={n.x} cy={n.y} r={n.r * 1.8} fill="var(--accent)" opacity="0.15"/>}
          <circle cx={n.x} cy={n.y} r={n.hub ? n.r : 1.2}
                  fill={n.hub ? "var(--accent)" : "var(--ink)"}
                  stroke={n.hub ? "var(--bg)" : "none"} strokeWidth={n.hub ? 0.5 : 0}/>
          {animate && !n.hub && (
            <circle cx={n.x} cy={n.y} r="1.2" fill="var(--accent)" opacity="0">
              <animate attributeName="opacity" values="0;0.6;0" dur={`${3 + (i % 5) * 0.5}s`} begin={`${i * 0.3}s`} repeatCount="indefinite"/>
              <animate attributeName="r" values="1.2;3;1.2" dur={`${3 + (i % 5) * 0.5}s`} begin={`${i * 0.3}s`} repeatCount="indefinite"/>
            </circle>
          )}
        </g>
      ))}
    </svg>
  );
}

/* World dot map with hubs */
export function WorldMap() {
  const dots = [];
  const cols = 48, rows = 22;
  // pseudo-random but stable land-mass shape via hashing
  const seed = (c: number, r: number) => Math.abs(Math.sin(c * 12.9898 + r * 78.233) * 43758.5453) % 1;
  const isLand = (c: number, r: number) => {
    if (r < 2 || r > 19) return false;
    const cx = c / cols, cy = r / rows;
    const blob = (x0: number, x1: number, y0: number, y1: number, density: number) =>
      cx > x0 && cx < x1 && cy > y0 && cy < y1 && seed(c, r) > density;
    if (blob(0.04, 0.24, 0.18, 0.5, 0.3)) return true;       // N America
    if (blob(0.18, 0.28, 0.5, 0.82, 0.3)) return true;       // S America
    if (blob(0.40, 0.55, 0.12, 0.38, 0.25)) return true;     // Europe
    if (blob(0.44, 0.58, 0.4, 0.78, 0.25)) return true;      // Africa
    if (blob(0.55, 0.82, 0.18, 0.5, 0.3)) return true;       // Asia
    if (blob(0.78, 0.92, 0.62, 0.82, 0.4)) return true;      // Oceania
    return false;
  };
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (isLand(c, r)) dots.push({ c, r });
    }
  }
  const hubs = [
    { c: 35, r: 11, label: "Mumbai", mark: "HQ" },
    { c: 35, r: 13, label: "Bangalore" },
    { c: 11, r: 9, label: "Americas" },
    { c: 23, r: 8, label: "EMEA" },
    { c: 42, r: 16, label: "APAC" },
    { c: 40, r: 17, label: "ANZ" },
  ];
  return (
    <svg viewBox="0 0 480 220" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
      {dots.map((d, i) => (
        <circle key={i} cx={d.c * 10 + 5} cy={d.r * 10 + 5} r="1.4" fill="var(--ink-3)" opacity="0.4"/>
      ))}
      {hubs.map((h, i) => (
        <g key={"h" + i}>
          <circle cx={h.c * 10 + 5} cy={h.r * 10 + 5} r="9" fill="var(--accent)" opacity="0.15">
            <animate attributeName="r" values="6;14;6" dur="3s" begin={`${i * 0.6}s`} repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.3;0;0.3" dur="3s" begin={`${i * 0.6}s`} repeatCount="indefinite"/>
          </circle>
          <circle cx={h.c * 10 + 5} cy={h.r * 10 + 5} r="3.6" fill="var(--accent)"/>
          {h.mark && (
            <circle cx={h.c * 10 + 5} cy={h.r * 10 + 5} r="1.4" fill="var(--bg)"/>
          )}
        </g>
      ))}
    </svg>
  );
}

/* India map silhouette - simple */
export function IndiaMap() {
  // approximate dot grid india shape
  const grid = [
    "..........#......",
    "........###......",
    ".......######....",
    "......#######....",
    ".....########....",
    "....#########....",
    "...##########....",
    "...##########....",
    "....#########....",
    ".....#########...",
    "......########...",
    ".......#######...",
    "........######...",
    ".........#####...",
    "..........####...",
    "...........###...",
  ];
  const w = grid[0].length;
  return (
    <svg viewBox={`0 0 ${w * 8} ${grid.length * 8}`} width="100%" height="100%">
      {grid.map((row, r) =>
        [...row].map((ch, c) => ch === "#"
          ? <circle key={`${r}-${c}`} cx={c * 8 + 4} cy={r * 8 + 4} r="2.2" fill="var(--ink-3)" opacity="0.45"/>
          : null
        )
      )}
      {/* major hubs */}
      {[[3, 6], [8, 9], [13, 6], [4, 4]].map(([c, r], i) => (
        <g key={i}>
          <circle cx={c * 8 + 4} cy={r * 8 + 4} r="8" fill="var(--accent)" opacity="0.15">
            <animate attributeName="r" values="5;12;5" dur="3s" begin={`${i * 0.5}s`} repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.3;0;0.3" dur="3s" begin={`${i * 0.5}s`} repeatCount="indefinite"/>
          </circle>
          <circle cx={c * 8 + 4} cy={r * 8 + 4} r="3" fill="var(--accent)"/>
        </g>
      ))}
    </svg>
  );
}

/* Service icons */
export function IconOnDemand() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6"/>
    </svg>
  );
}
export function IconProject() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M3 9h18M7 13h6M7 16h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  );
}
export function IconWarranty() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
      <path d="M8 12l3 3 5-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
export function IconSkill() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 3L2 8l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
      <path d="M6 10v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
    </svg>
  );
}

/* Industry icons */
export function IconTelecom() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <path d="M18 4v28M10 10c4-4 12-4 16 0M6 14c5-5 19-5 24 0M14 14c2-2 6-2 8 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="18" cy="18" r="2.5" fill="currentColor"/>
    </svg>
  );
}
export function IconEnterprise() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <rect x="4" y="8" width="28" height="22" rx="2" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="8" y="13" width="6" height="4" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="16" y="13" width="6" height="4" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="24" y="13" width="4" height="4" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="8" y="20" width="20" height="4" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  );
}
export function IconSolar() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="14" r="5" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M18 4v3M18 21v3M8 14h3M25 14h3M11 7l2 2M23 19l2 2M11 21l2-2M23 9l2-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M4 30l3-6h22l3 6H4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  );
}
export function IconSmart() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <rect x="8" y="4" width="20" height="28" rx="3" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="18" cy="27" r="1.6" fill="currentColor"/>
      <rect x="12" y="9" width="12" height="14" rx="1" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  );
}

/* Platform pillar icons */
export function IconMatrix() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect x="2" y="2" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="12" y="2" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="2" y="12" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="12" y="12" width="6" height="6" rx="1" fill="currentColor"/>
    </svg>
  );
}
export function IconApi() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M5 4l-3 6 3 6M15 4l3 6-3 6M12 3l-4 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
export function IconBrain() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M7 3a3 3 0 0 0-3 3v1a2.5 2.5 0 0 0-1 2 2.5 2.5 0 0 0 1 2v1a3 3 0 0 0 3 3h1V3H7zM13 3a3 3 0 0 1 3 3v1a2.5 2.5 0 0 1 1 2 2.5 2.5 0 0 1-1 2v1a3 3 0 0 1-3 3h-1V3h1z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  );
}
export function IconNetwork() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="3" cy="4" r="1.8" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="17" cy="4" r="1.8" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="3" cy="16" r="1.8" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="17" cy="16" r="1.8" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M4.5 5.5l3 3M15.5 5.5l-3 3M4.5 14.5l3-3M15.5 14.5l-3-3" stroke="currentColor" strokeWidth="1.2"/>
    </svg>
  );
}

