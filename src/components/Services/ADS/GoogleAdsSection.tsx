"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const HEADING = "var(--font-manrope), Manrope, sans-serif";
const BODY = "var(--font-inter), Inter, system-ui, sans-serif";
const INK = "#1F2C3C";
const SLATE = "#455A65";
const AMBER = "#F2B544";
const RUST = "#C26445";

const CARD =
  "rounded-2xl border border-[#DCE3EA] bg-white p-4 shadow-[0_12px_28px_-18px_rgba(31,44,60,0.28),0_2px_6px_rgba(31,44,60,0.05)] transition duration-200 hover:-translate-y-0.5 hover:border-[#F2B544]";

// Sample figures for illustration: replace with real data
const POINTS = [
  { value: 12480, suffix: "", text: "Reach people actively searching for your services right now", color: RUST, tint: "#FDF1EC" },
  { value: 1420, suffix: "", text: "Generate leads and calls while SEO builds authority", color: AMBER, tint: "#FEF7E6" },
  { value: 120, prefix: "$", suffix: "/day", text: "Control spend with daily budgets and pause rules", color: INK, tint: "#EEF2F6" },
  { value: 865, suffix: "", text: "Track every call, form fill, and revenue event", color: SLATE, tint: "#EDF2F5" },
  { value: 38, suffix: " keywords", text: "Scale winning keywords without guessing", color: RUST, tint: "#FDF1EC" },
] as const;

const LEADS = [12, 16, 24, 22, 32, 46, 48, 62, 70, 98, 108, 122];
const DEALS = [6, 9, 15, 14, 20, 29, 30, 40, 46, 61, 67, 76];
const CONFIRMS = [8, 11, 17, 16, 24, 34, 36, 47, 54, 72, 79, 89];
const BOOKINGS = [5, 7, 11, 11, 16, 22, 24, 31, 36, 48, 53, 61];
const CLOSED = [3, 5, 8, 8, 11, 16, 17, 22, 26, 34, 38, 44];

const KPIS = [
  { label: "Total leads", value: 1420, delta: "+68%", series: LEADS, stroke: RUST, badgeBg: "#FDF1EC", badgeFg: RUST },
  { label: "Confirmations", value: 865, delta: "+96%", series: CONFIRMS, stroke: AMBER, badgeBg: "#FEF7E6", badgeFg: INK },
  { label: "Bookings", value: 512, delta: "+82%", series: BOOKINGS, stroke: INK, badgeBg: "#EEF2F6", badgeFg: INK },
  { label: "Deals done", value: 340, delta: "+44%", series: CLOSED, stroke: SLATE, badgeBg: "#EDF2F5", badgeFg: SLATE },
] as const;

const CHANNELS = [
  ["Social", 92, 64],
  ["Search", 80, 58],
  ["Video", 46, 32],
  ["Retargeting", 50, 29],
] as const;

const CAMPAIGNS = [
  { name: "Meta lead gen", spend: "$4,200", leads: "689 leads", cpl: "$6.10 CPL", growth: "+52%", accent: RUST },
  { name: "Google Search, high intent", spend: "$3,800", leads: "498 leads", cpl: "$7.63 CPL", growth: "+41%", accent: AMBER },
  { name: "YouTube retargeting", spend: "$2,100", leads: "233 leads", cpl: "$9.01 CPL", growth: "+36%", accent: INK },
] as const;

const line = (data: readonly number[]) =>
  data.map((v, i) => `${(i * 400) / 11},${130 - v}`).join(" ");

export default function AdsGrowthSection() {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setP(1);
          return;
        }
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, Math.max(0, (now - start) / 1900));
          setP(1 - Math.pow(1 - t, 3));
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const num = (v: number) => Math.round(v * p).toLocaleString("en-US");

  return (
    <section
      ref={ref}
      aria-labelledby="ads-growth-heading"
      style={{ fontFamily: BODY, color: INK }}
      className="overflow-hidden bg-white"
    >
      <style>{`
        .an-ring { animation: anRing 1.6s ease-in-out infinite; }
        @keyframes anRing { 0%,40%,100% { rotate: 0deg } 8%,24% { rotate: -14deg } 16%,32% { rotate: 14deg } }
        @media (prefers-reduced-motion: reduce) { .an-ring { animation: none } }
      `}</style>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 lg:py-14">
        <header className="mx-auto max-w-2xl text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full border border-[#F2B544]/50 bg-[#FEF7E6] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em]"
            style={{ color: INK }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: RUST }} />
            Paid Acquisition
          </span>
          <h2
            id="ads-growth-heading"
            style={{ fontFamily: HEADING }}
            className="mt-2.5 text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            How ads help your business grow
          </h2>
          <p className="mt-2 text-sm" style={{ color: SLATE }}>
            Compound demand across search, social, and video with clear attribution from click to closed deal.
          </p>
        </header>

        <ul className="mt-7 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {POINTS.map((pt) => (
            <li
              key={pt.text}
              className="relative overflow-hidden rounded-2xl border border-[#DCE3EA] bg-white p-4 shadow-[0_10px_24px_-18px_rgba(31,44,60,0.3)]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5"
                style={{ background: pt.color }}
              />
              <div className="flex items-center justify-between gap-2">
                <div
                  style={{ fontFamily: HEADING }}
                  className="text-2xl font-extrabold tracking-tight tabular-nums"
                >
                  {"prefix" in pt ? pt.prefix : ""}
                  {num(pt.value)}
                  <span className="ml-1 text-[11px] font-semibold" style={{ color: SLATE }}>
                    {pt.suffix}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ background: pt.color }}
                />
              </div>
              <div
                className="mt-2.5 rounded-xl px-2.5 py-2 text-xs font-medium leading-snug"
                style={{ background: pt.tint, color: INK }}
              >
                {pt.text}
              </div>
            </li>
          ))}
        </ul>

        <div className="relative mt-9 rounded-3xl border border-[#DCE3EA] bg-white p-4 shadow-[0_18px_44px_-28px_rgba(31,44,60,0.28)] sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6EBF0] pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#C26445]" />
              <span style={{ fontFamily: HEADING }} className="text-sm font-extrabold">
                Advertising growth dashboard
              </span>
            </div>
            <span
              className="rounded-full bg-[#FEF7E6] px-3 py-0.5 text-[11px] font-bold"
              style={{ color: INK }}
            >
              Sample data · 12-month view
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {KPIS.map((kpi) => (
              <div key={kpi.label} className={CARD}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold" style={{ color: SLATE }}>
                    {kpi.label}
                  </span>
                  <span
                    className="rounded-full px-2 py-0.5 text-[11px] font-bold"
                    style={{ background: kpi.badgeBg, color: kpi.badgeFg }}
                  >
                    {kpi.delta}
                  </span>
                </div>
                <div
                  style={{ fontFamily: HEADING }}
                  className="mt-1.5 text-2xl font-extrabold tabular-nums"
                >
                  {num(kpi.value)}
                </div>
                <div className="mt-2.5 rounded-xl bg-[#F8FAFC] px-2 py-1.5">
                  <svg
                    viewBox="0 0 400 130"
                    preserveAspectRatio="none"
                    className="h-8 w-full"
                    aria-hidden="true"
                  >
                    <polyline
                      points={line(kpi.series)}
                      fill="none"
                      stroke={kpi.stroke}
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      pathLength={1}
                      strokeDasharray="1"
                      strokeDashoffset={1 - p}
                    />
                  </svg>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 grid gap-3 lg:grid-cols-[2fr_1fr]">
            <div className={CARD}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span style={{ fontFamily: HEADING }} className="text-sm font-extrabold">
                  Leads and conversions
                </span>
                <span className="flex items-center gap-3 text-xs font-semibold">
                  <span className="flex items-center gap-1.5 rounded-full bg-[#FDF1EC] px-2.5 py-0.5" style={{ color: RUST }}>
                    <span className="h-2 w-2 rounded-full" style={{ background: RUST }} />
                    Leads
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full bg-[#EEF2F6] px-2.5 py-0.5" style={{ color: INK }}>
                    <span className="h-2 w-2 rounded-full" style={{ background: INK }} />
                    Deals
                  </span>
                </span>
              </div>
              <div className="mt-3 rounded-xl border border-[#EEF2F6] bg-[#FAFBFD] p-2.5">
                <svg
                  viewBox="0 0 400 135"
                  className="w-full"
                  role="img"
                  aria-label="Sample chart of leads and deals rising over twelve months"
                >
                  {[10, 50, 90, 130].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      x2="400"
                      y1={y}
                      y2={y}
                      stroke="#E2E8F0"
                      strokeDasharray="3 4"
                    />
                  ))}
                  {[
                    [LEADS, RUST],
                    [DEALS, INK],
                  ].map(([data, color]) => (
                    <g key={color as string}>
                      <polygon
                        points={`0,130 ${line(data as number[])} 400,130`}
                        fill={color as string}
                        opacity={0.14 * p}
                      />
                      <polyline
                        points={line(data as number[])}
                        fill="none"
                        stroke={color as string}
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        pathLength={1}
                        strokeDasharray="1"
                        strokeDashoffset={1 - p}
                      />
                    </g>
                  ))}
                  <circle
                    className="animate-pulse"
                    cx="400"
                    cy={130 - LEADS[11]}
                    r="5"
                    fill={RUST}
                    opacity={p}
                  />
                </svg>
              </div>
            </div>

            <div className={`${CARD} flex flex-col`}>
              <div className="flex items-center justify-between">
                <span style={{ fontFamily: HEADING }} className="text-sm font-extrabold">
                  Ad channel performance
                </span>
                <span className="rounded-full bg-[#FEF7E6] px-2 py-0.5 text-[10px] font-bold" style={{ color: INK }}>
                  Vol / Conv
                </span>
              </div>
              <div className="mt-3 flex min-h-[136px] flex-1 items-end gap-3 rounded-xl border border-[#EEF2F6] bg-[#FAFBFD] px-3 pt-4 pb-2">
                {CHANNELS.map(([name, a, b]) => (
                  <div key={name} className="flex h-full flex-1 flex-col items-center">
                    <div className="flex w-full flex-1 items-end justify-center gap-1">
                      <div
                        className="w-3.5 rounded-t-md transition-all duration-300"
                        style={{ height: `${a * p}%`, background: AMBER }}
                      />
                      <div
                        className="w-3.5 rounded-t-md transition-all duration-300"
                        style={{ height: `${b * p}%`, background: INK }}
                      />
                    </div>
                    <span className="mt-2 text-[10px] font-semibold" style={{ color: SLATE }}>
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={`${CARD} mt-3 overflow-x-auto`}>
            <div className="flex items-center justify-between">
              <span style={{ fontFamily: HEADING }} className="text-sm font-extrabold">
                Campaign efficiency
              </span>
              <span className="rounded-full bg-[#EEF2F6] px-2.5 py-0.5 text-[10px] font-bold" style={{ color: INK }}>
                Top channels
              </span>
            </div>
            <table className="mt-2 w-full min-w-[520px] text-left text-xs">
              <thead className="sr-only">
                <tr>
                  <th>Campaign</th>
                  <th>Spend</th>
                  <th>Leads</th>
                  <th>CPL</th>
                  <th>Monthly growth</th>
                </tr>
              </thead>
              <tbody>
                {CAMPAIGNS.map((c) => (
                  <tr key={c.name} className="border-t border-[#EEF2F6] transition hover:bg-[#FAFBFD]">
                    <td className="py-2.5 font-semibold">
                      <span className="inline-flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full" style={{ background: c.accent }} />
                        {c.name}
                      </span>
                    </td>
                    <td className="py-2.5 tabular-nums" style={{ color: SLATE }}>
                      {c.spend} spent
                    </td>
                    <td className="py-2.5 font-semibold tabular-nums">{c.leads}</td>
                    <td className="py-2.5 tabular-nums" style={{ color: SLATE }}>
                      {c.cpl}
                    </td>
                    <td className="py-2.5 text-right">
                      <span className="rounded-full bg-[#FEF7E6] px-2.5 py-0.5 font-bold" style={{ color: INK }}>
                        {c.growth}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            className="mx-auto mt-5 flex w-fit items-center gap-3 rounded-full border border-white/10 py-2 pl-2 pr-5 text-white shadow-xl lg:absolute lg:-bottom-6 lg:-right-3"
            style={{ background: INK }}
          >
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full"
              style={{ background: AMBER }}
            >
              <svg viewBox="0 0 24 24" className="an-ring h-5 w-5" fill={INK} aria-hidden="true">
                <path d="M6 3h3l2 5-2.5 1.5a11 11 0 005 5L15 12l5 2v3a3 3 0 01-3 3A14 14 0 013 6a3 3 0 013-3z" />
              </svg>
            </span>
            <span className="text-sm font-bold">Incoming call from your ad</span>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/contact-us"
            style={{ background: RUST }}
            className="inline-block rounded-full px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_-10px_rgba(194,100,69,0.65)] transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:underline"
          >
            Talk to AxelTech about your ads
          </Link>
        </div>
      </div>
    </section>
  );
}