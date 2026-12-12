"use client";

import { useState } from "react";

type Stat = {
  label: string;
  value: string;
  /** Small pill next to the label, e.g. "+18%" */
  badge?: string;
  note?: string;
};

type Metric = {
  key: string;
  /** Tab label */
  label: string;
  /** Name of the strong line */
  mainName: string;
  /** Name of the comparison line */
  baseName: string;
  /** One value per week (same length for main, base and weekLabels) */
  main: number[];
  base: number[];
};

type TrustSectionProps = {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  stats?: Stat[];
  metrics?: Metric[];
  /** Text of the left filter chip, e.g. "Last 12 weeks" */
  periodLabel?: string;
  footnote?: string;
  className?: string;
};

/* TODO: replace every number below with your real, verifiable results before going live. */
const defaultStats: Stat[] = [
  { label: "Projects delivered", value: "120+", badge: "+18%", note: "Websites and campaigns launched" },
  { label: "Client satisfaction", value: "98%", note: "Clients who would recommend us" },
  { label: "Average page speed", value: "95/100", note: "Google PageSpeed score" },
  { label: "Support response", value: "< 24h", note: "Average time to first reply" },
];

const defaultMetrics: Metric[] = [
  {
    key: "visitors",
    label: "Visitors",
    mainName: "AxelTech clients",
    baseName: "Industry average",
    main: [400, 430, 470, 540, 610, 700, 760, 840, 920, 990, 1050, 1120],
    base: [400, 408, 415, 420, 430, 436, 445, 452, 460, 466, 474, 480],
  },
  {
    key: "leads",
    label: "Leads",
    mainName: "AxelTech clients",
    baseName: "Industry average",
    main: [20, 22, 25, 29, 33, 38, 42, 47, 52, 56, 60, 64],
    base: [20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25],
  },
];

/* ---------- chart helpers ---------- */

const W = 800;
const H = 260;
const PAD = { l: 8, r: 44, t: 16, b: 28 };

function niceCeil(x: number) {
  const pow = Math.pow(10, Math.floor(Math.log10(x)));
  const n = x / pow;
  const nice = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return nice * pow;
}

function fmtShort(v: number) {
  return v >= 1000 ? `${(v / 1000).toFixed(1).replace(/\.0$/, "")}k` : String(Math.round(v));
}

function smooth(pts: [number, number][]) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x} ${c1y}, ${c2x} ${c2y}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}

function growth(arr: number[]) {
  return Math.round((arr[arr.length - 1] / arr[0] - 1) * 100);
}

/* ---------- section ---------- */

export default function TrustSection({
  eyebrow = "Why clients trust us",
  title = "Results you can measure",
  subtitle = "We build websites and growth plans that keep working long after launch.",
  stats = defaultStats,
  metrics = defaultMetrics,
  periodLabel = "Last 12 weeks",
  footnote,
  className = "",
}: TrustSectionProps) {
  const [metricKey, setMetricKey] = useState(metrics[0].key);
  const [hover, setHover] = useState<number | null>(null);

  const metric = metrics.find((m) => m.key === metricKey) ?? metrics[0];
  const n = metric.main.length;
  const idx = hover ?? n - 1;

  const top = niceCeil(Math.max(...metric.main, ...metric.base) * 1.05);
  const stepX = (W - PAD.l - PAD.r) / (n - 1);
  const x = (i: number) => PAD.l + i * stepX;
  const y = (v: number) => PAD.t + (1 - v / top) * (H - PAD.t - PAD.b);

  const mainPts = metric.main.map((v, i) => [x(i), y(v)] as [number, number]);
  const basePts = metric.base.map((v, i) => [x(i), y(v)] as [number, number]);
  const mainPath = smooth(mainPts);
  const areaPath = `${mainPath} L${x(n - 1)} ${H - PAD.b} L${x(0)} ${H - PAD.b} Z`;
  const ticks = [0, 1, 2, 3, 4].map((t) => (top / 4) * t);

  const mainGrowth = growth(metric.main);
  const baseGrowth = growth(metric.base);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const i = Math.round((px - PAD.l) / stepX);
    setHover(Math.max(0, Math.min(n - 1, i)));
  }

  const tipLeft = (x(idx) / W) * 100;
  const tipTop = (y(metric.main[idx]) / H) * 100;
  const flip = idx > n * 0.6;

  return (
    <section className={`bg-gradient-to-b from-[#1F2F40] to-[#172A39] px-6 py-16 sm:py-20 ${className}`}>
      <style>{`
        @keyframes trust-draw { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }
        @keyframes trust-fade { from { opacity: 0 } to { opacity: 1 } }
      `}</style>

      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#F2B544]">{eyebrow}</p>
          <h2 className="mt-2 text-white">{title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[#B7C4CC]">{subtitle}</p>
        </div>

        <div className="mt-10 rounded-2xl bg-[#14232F] p-4 shadow-2xl shadow-black/30 ring-1 ring-white/10 sm:p-6">
          {/* stat cards */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl bg-[#1D2F3F] p-4 ring-1 ring-white/5">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs text-[#9FB0BB]">{s.label}</p>
                  {s.badge && (
                    <span className="rounded bg-[#F2B544]/20 px-1.5 py-0.5 text-[10px] font-bold text-[#F2B544]">
                      {s.badge}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-2xl font-semibold tracking-tight text-white">{s.value}</p>
                {s.note && <p className="mt-2 text-xs leading-snug text-[#8499A6]">{s.note}</p>}
              </div>
            ))}
          </div>

          {/* controls */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#9FB0BB]">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#1D2F3F] px-3 py-1.5 text-[#D5DEE4] ring-1 ring-white/10">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <rect x="3" y="5" width="18" height="16" rx="3" />
                  <path d="M3 10h18M8 3v4M16 3v4" />
                </svg>
                {periodLabel}
              </span>
              <span>compared to</span>
              <span className="rounded-md bg-[#1D2F3F] px-3 py-1.5 text-[#D5DEE4] ring-1 ring-white/10">
                {metric.baseName}
              </span>
            </div>

            <div role="tablist" aria-label="Metric" className="inline-flex rounded-lg bg-[#1D2F3F] p-1 ring-1 ring-white/10">
              {metrics.map((m) => (
                <button
                  key={m.key}
                  role="tab"
                  type="button"
                  aria-selected={m.key === metricKey}
                  onClick={() => {
                    setMetricKey(m.key);
                    setHover(null);
                  }}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-[#F2B544] ${
                    m.key === metricKey ? "bg-[#C26445] text-white" : "text-[#9FB0BB] hover:text-white"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* headline numbers */}
          <div className="mt-5 flex gap-8">
            <div>
              <p className="text-xl font-semibold text-white">+{mainGrowth}%</p>
              <p className="mt-1 text-xs text-[#9FB0BB]">{metric.mainName}</p>
              <span className="mt-1.5 block h-0.5 w-full rounded bg-[#F2B544]" />
            </div>
            <div>
              <p className="text-xl font-semibold text-white">+{baseGrowth}%</p>
              <p className="mt-1 text-xs text-[#9FB0BB]">{metric.baseName}</p>
              <span className="mt-1.5 block h-0.5 w-full rounded bg-[#5E7684]" />
            </div>
          </div>

          {/* chart */}
          <div
            className="relative mt-3 touch-pan-y select-none"
            onPointerMove={onMove}
            onPointerLeave={() => setHover(null)}
            role="img"
            aria-label={`${metric.label} over ${periodLabel.toLowerCase()}: ${metric.mainName} grew ${mainGrowth}%, ${metric.baseName} grew ${baseGrowth}%.`}
          >
            <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" fill="none">
              <defs>
                <linearGradient id="trust-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F2B544" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#F2B544" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* grid + y labels */}
              {ticks.map((t) => (
                <g key={t}>
                  <line x1={PAD.l} x2={W - PAD.r + 8} y1={y(t)} y2={y(t)} stroke="#fff" strokeOpacity="0.07" strokeDasharray="3 5" />
                  <text x={W - 4} y={y(t) - 4} textAnchor="end" fontSize="11" fill="#8499A6">
                    {fmtShort(t)}
                  </text>
                </g>
              ))}

              {/* x labels */}
              {metric.main.map((_, i) =>
                i % 2 === 0 ? (
                  <text key={i} x={x(i)} y={H - 8} textAnchor="middle" fontSize="11" fill="#8499A6">
                    Wk {i + 1}
                  </text>
                ) : null
              )}

              {/* redrawn when the tab changes so the line draws itself */}
              <g key={metric.key}>
                <path d={smooth(basePts)} stroke="#5E7684" strokeWidth="2" strokeLinecap="round" />
                <path d={areaPath} fill="url(#trust-area)" className="motion-safe:animate-[trust-fade_1.2s_ease-out_both]" />
                <path
                  d={mainPath}
                  stroke="#F2B544"
                  strokeWidth="3"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray={1}
                  className="motion-safe:animate-[trust-draw_1.4s_ease-out_both]"
                />
              </g>

              {/* hover marker */}
              <line x1={x(idx)} x2={x(idx)} y1={PAD.t} y2={H - PAD.b} stroke="#F2B544" strokeOpacity="0.6" strokeDasharray="3 4" />
              <circle cx={x(idx)} cy={y(metric.base[idx])} r="4" fill="#14232F" stroke="#5E7684" strokeWidth="2" />
              <circle cx={x(idx)} cy={y(metric.main[idx])} r="5" fill="#14232F" stroke="#F2B544" strokeWidth="3" />
            </svg>

            {/* tooltip */}
            <div
              className="pointer-events-none absolute z-10 w-44 rounded-lg bg-[#E8EEF2] p-2.5 text-[#1F2C3C] shadow-xl shadow-black/30"
              style={{
                left: `${tipLeft}%`,
                top: `max(0px, calc(${tipTop}% - 78px))`,
                transform: flip ? "translateX(calc(-100% - 12px))" : "translateX(12px)",
              }}
            >
              <p className="text-[11px] font-bold">Week {idx + 1}</p>
              <p className="mt-1 flex items-center justify-between gap-2 text-[11px]">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C26445]" />
                  {metric.mainName}
                </span>
                <b>{metric.main[idx].toLocaleString("en-US")}</b>
              </p>
              <p className="mt-0.5 flex items-center justify-between gap-2 text-[11px] text-[#455A65]">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#5E7684]" />
                  {metric.baseName}
                </span>
                <b>{metric.base[idx].toLocaleString("en-US")}</b>
              </p>
            </div>
          </div>
        </div>

        {footnote && <p className="mt-4 text-center text-xs text-[#8499A6]">{footnote}</p>}
      </div>
    </section>
  );
}