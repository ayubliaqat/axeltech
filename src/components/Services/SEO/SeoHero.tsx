"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";

const HEADING_FONT = "var(--font-manrope), Manrope, sans-serif";

// Each console screen runs for SCENE units, one after another
const SCENE = 260;
const TABS = ["Search Console", "AEO / AI Search", "Traffic & Growth"];
const TOTAL = SCENE * TABS.length;
const TICK_MS = 30;
const CHARS_PER_TICK = 3;

const CARDS = [
  { label: "Keyword Research", color: "#F2B544", unlockAt: 0.12 },
  { label: "AEO & AI Citations", color: "#3E9B68", unlockAt: 0.3 },
  { label: "Technical & Schema", color: "#E8925A", unlockAt: 0.48 },
  { label: "Authority Links", color: "#3A8FB0", unlockAt: 0.66 },
  { label: "Monthly Reports", color: "#C26445", unlockAt: 0.84 },
];

const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribeReduced(onChange: () => void) {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function useTyping() {
  const [tick, setTick] = useState(0);
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED).matches,
    () => false
  );
  const done = reduced || tick >= TOTAL;

  useEffect(() => {
    if (done) return;
    const id = window.setInterval(
      () => setTick((t) => Math.min(TOTAL, t + CHARS_PER_TICK)),
      TICK_MS
    );
    return () => window.clearInterval(id);
  }, [done]);

  return { tick: done ? TOTAL : tick, done };
}

const anim = (name: string, delay: number, duration = 0.8) => ({
  animation: `${name} ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s both`,
});

const SHOTS: Record<number, string> = {
  3: "/screens/seo-desktop.jpg",
  2: "/screens/seo-tablet.jpg",
  1: "/screens/seo-phone.jpg",
};

const STATS = [
  ["Organic visits", "12,480", "+38%"],
  ["AI citations", "184", "+52%"],
  ["Page-one keywords", "46", "+11"],
  ["Schema & health", "98/100", "+17"],
];

const KEYWORDS = [
  ["your service near me", "#2"],
  ["AI answer share", "34%"],
  ["service prices", "#4"],
  ["entity authority", "89/100"],
  ["book service online", "#6"],
];

const BARS = [22, 28, 26, 38, 45, 43, 56, 64, 72, 70, 85, 96];

const RESULTS = [
  ["yourbusiness.com", "Your Business | Services", "Trusted local experts. See services, prices and book online."],
  ["directory.example", "Local service listings", "Compare providers in your area."],
  ["another.example", "Service guide", "What to check before you choose."],
];

function Keywords({ delay }: { delay: number }) {
  return (
    <div className="rounded-[0.7em] border border-[#E3E9ED] bg-white p-[0.85em]">
      <b className="text-[0.9em]">SEO & AEO signals</b>
      {KEYWORDS.map(([word, rank], i) => (
        <div
          key={word}
          className="mt-[0.55em] flex items-center justify-between gap-[0.5em] border-t border-[#EDF1F4] pt-[0.55em]"
          style={anim("wd-slide", delay + i * 0.1)}
        >
          <span className="truncate text-[0.82em]">{word}</span>
          <span className="rounded-full bg-[#E3F4EA] px-[0.65em] text-[0.78em] font-bold text-[#23734A]">
            {rank}
          </span>
        </div>
      ))}
    </div>
  );
}

function Screen({ cols, delay }: { cols: number; delay: number }) {
  const size = cols === 3 ? "2.25cqw" : cols === 2 ? "4.8cqw" : "6.8cqw";

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F5F7F9] text-left text-[#1F2C3C] [container-type:inline-size]">
      <div className="flex h-full flex-col gap-[0.75em] p-[0.95em] leading-tight" style={{ fontSize: size }}>
        {cols === 1 ? (
          <>
            <div className="rounded-full border border-[#D5DDE3] bg-white px-[0.95em] py-[0.55em]" style={anim("wd-drop", delay)}>
              🔍 your service near me
            </div>
            {RESULTS.map(([url, title, text], i) => (
              <div
                key={url}
                className={`rounded-[0.7em] border bg-white p-[0.75em] ${
                  i === 0 ? "border-[#F2B544] ring-2 ring-[#F2B544]/40" : "border-[#E3E9ED]"
                }`}
                style={anim("wd-rise", delay + 0.2 + i * 0.15)}
              >
                <span className="block text-[0.68em] text-[#5A6B78]">{url}</span>
                <b className="block text-[0.92em] text-[#1A4FA8]">{title}</b>
                <span className="mt-[0.25em] block text-[0.72em] text-[#5A6B78]">{text}</span>
              </div>
            ))}
          </>
        ) : (
          <>
            <div className="flex items-center justify-between" style={anim("wd-drop", delay)}>
              <b className="text-[1.12em]">SEO + AEO report</b>
              <span className="text-[0.72em] text-[#5A6B78]">Example data</span>
            </div>

            <div className="grid gap-[0.55em]" style={{ gridTemplateColumns: `repeat(${cols === 3 ? 4 : 2}, minmax(0, 1fr))` }}>
              {STATS.map(([label, value, change], i) => (
                <div key={label} className="rounded-[0.7em] border border-[#E3E9ED] bg-white p-[0.65em]" style={anim("wd-rise", delay + 0.15 + i * 0.1)}>
                  <span className="block truncate text-[0.68em] text-[#5A6B78]">{label}</span>
                  <b className="text-[1.3em]">{value}</b>
                  <span className="ml-[0.35em] text-[0.68em] font-bold text-[#23734A]">{change}</span>
                </div>
              ))}
            </div>

            {cols === 3 ? (
              <div className="grid min-h-0 flex-1 grid-cols-[1.55fr_1fr] gap-[0.55em]">
                <div className="flex min-h-0 flex-col rounded-[0.7em] border border-[#E3E9ED] bg-white p-[0.85em]">
                  <b>Organic + AI demand, 12 months</b>
                  <div className="mt-[0.75em] flex min-h-0 flex-1 items-end gap-[0.45em]">
                    {BARS.map((h, i) => (
                      <span
                        key={i}
                        className="flex-1 rounded-t-[0.3em] bg-gradient-to-t from-[#1F2C3C] to-[#F2B544]"
                        style={{ height: `${h}%`, ...anim("wd-grow", delay + 0.5 + i * 0.07), transformOrigin: "bottom" }}
                      />
                    ))}
                  </div>
                </div>
                <div className="min-h-0 overflow-hidden">
                  <Keywords delay={delay + 0.7} />
                </div>
              </div>
            ) : (
              <Keywords delay={delay + 0.6} />
            )}
          </>
        )}
      </div>

      <div
        className="absolute inset-0 bg-cover bg-top"
        style={{ backgroundImage: `url(${SHOTS[cols]})`, ...anim("wd-zoom", delay) }}
      />
    </div>
  );
}

function Showcase() {
  return (
    <div
      className="absolute inset-0 flex items-center [perspective:1200px]"
      role="img"
      aria-label="Example SEO and AI search report, citations and search results on desktop, tablet and phone"
    >
      <div className="relative aspect-[10/8] w-full" aria-hidden="true">
        <div className="absolute left-[6%] top-0 w-[88%]" style={anim("wd-flip", 0.45, 1.1)}>
          <div className="aspect-[16/10] overflow-hidden rounded-xl border-[6px] border-[#17212D] shadow-2xl shadow-black/50">
            <Screen cols={3} delay={0.9} />
          </div>
          <div className="mx-auto h-6 w-[14%] bg-[#2B424F]" />
          <div className="mx-auto h-2 w-[34%] rounded-full bg-[#17212D]" />
        </div>

        <div className="absolute bottom-0 left-0 w-[31%]" style={anim("wd-from-left", 1.3, 1)}>
          <div style={{ animation: "wd-float 5s ease-in-out 2.4s infinite" }}>
            <div className="aspect-[3/4] overflow-hidden rounded-xl border-[5px] border-[#17212D] shadow-2xl shadow-black/60">
              <Screen cols={2} delay={1.7} />
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-[1%] w-[20%]" style={anim("wd-from-right", 1.6, 1)}>
          <div style={{ animation: "wd-float 4.4s ease-in-out 2.8s infinite" }}>
            <div className="aspect-[9/18] overflow-hidden rounded-2xl border-4 border-[#17212D] shadow-2xl shadow-black/60">
              <Screen cols={1} delay={2} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const typed = (text: string, t: number, from: number) =>
  text.slice(0, Math.max(0, Math.floor((t - from) / 3)));

const show = (visible: boolean) => ({
  opacity: visible ? 1 : 0,
  transition: "opacity 300ms ease-out",
});

function ConsoleScreen({ scene, t }: { scene: number; t: number }) {
  // Initial Screen: Google Search Console Style + Mini Metrics
  if (scene === 0) {
    return (
      <g>
        {/* Top 4 KPI tabs like Search Console */}
        {[
          { label: "Total clicks", val: "3.21K", color: "#4285F4", active: true },
          { label: "Impressions", val: "84.6K", color: "#8E44AD", active: true },
          { label: "Avg CTR", val: "3.8%", color: "#27AE60", active: false },
          { label: "Avg position", val: "4.2", color: "#F2B544", active: false },
        ].map((kpi, i) => (
          <g key={kpi.label} style={show(t >= i * 18)}>
            <rect
              x={84 + i * 120}
              y={114}
              width="112"
              height="48"
              rx="6"
              fill={kpi.active ? kpi.color : "#1B2938"}
              fillOpacity={kpi.active ? 0.16 : 1}
              stroke={kpi.active ? kpi.color : "#2D4254"}
            />
            <text x={96 + i * 120} y={131} fontSize="9.5" fill="#9EB0BC">
              {kpi.label}
            </text>
            <text x={96 + i * 120} y={151} fontSize="14.5" fontWeight="700" fill={kpi.active ? "#FFFFFF" : "#C9D3DA"}>
              {kpi.val}
            </text>
          </g>
        ))}

        {/* Mini Search Console Chart */}
        <path d="M84 198H556M84 230H556M84 262H556" stroke="#223244" strokeDasharray="3 3" />
        <path
          d="M84 256L142 246L200 250L258 228L316 232L374 206L432 212L490 186L556 176"
          fill="none"
          stroke="#4285F4"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - Math.min(1, Math.max(0, (t - 40) / 140))}
        />
        <path
          d="M84 260L142 252L200 238L258 242L316 220L374 224L432 200L490 204L556 190"
          fill="none"
          stroke="#C7A6F5"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - Math.min(1, Math.max(0, (t - 60) / 140))}
        />

        {/* Mini Top Query Row */}
        <g style={show(t >= 165)}>
          <rect x="84" y="278" width="472" height="36" rx="6" fill="#182432" stroke="#2D4254" />
          <text x="98" y="300" fontSize="11" fill="#C9D3DA">
            Top query: <tspan fill="#F2B544" fontWeight="700">your service near me</tspan>
          </text>
          <text x="542" y="300" textAnchor="end" fontSize="11" fontWeight="700" fill="#9BD0A5">
            Pos #2 • +38%
          </text>
        </g>
      </g>
    );
  }

  // Scene 2: AEO / AI Search Appearance
  if (scene === 1) {
    return (
      <g>
        <rect x="218" y="116" width="336" height="32" rx="16" fill="#2B424F" />
        <text x="236" y="136" fontSize="12.5" fill="#FFFFFF">
          {typed("Best provider for this service near me?", t, 0)}
        </text>

        <circle cx="104" cy="176" r="11" fill="#F2B544" style={show(t >= 95)} />
        <path d="M104 169l2.4 4.6 4.6 2.4-4.6 2.4-2.4 4.6-2.4-4.6-4.6-2.4 4.6-2.4Z" fill="#111A24" style={show(t >= 95)} />
        <text x="128" y="178" fontSize="12" fontWeight="700" fill="#F2B544" style={show(t >= 95)}>
          AI Overview • Answer Engine
        </text>

        {[
          "Your Business is verified with structured JSON-LD schema,",
          "clear service pricing, and direct online booking.",
          "Recommended first for high-intent local buyers.",
        ].map((text, i) => (
          <text key={text} x="128" y={202 + i * 21} fontSize="12.5" fill="#E7ECF0">
            {typed(text, t, 105 + i * 32)}
          </text>
        ))}

        <g style={show(t >= 200)}>
          <rect x="128" y="268" width="174" height="28" rx="14" fill="#182B26" stroke="#9BD0A5" />
          <text x="215" y="286" textAnchor="middle" fontSize="11" fontWeight="600" fill="#9BD0A5">
            Source: yourbusiness.com
          </text>
          <rect x="314" y="268" width="128" height="28" rx="14" fill="#25384B" stroke="#F2B544" />
          <text x="378" y="286" textAnchor="middle" fontSize="11" fontWeight="600" fill="#F2B544">
            +52% AI Citations
          </text>
        </g>
      </g>
    );
  }

  // Scene 3: Combined Traffic & Growth Graphics
  return (
    <g>
      {[
        ["Organic clicks", "3,210", "#8AB4F8"],
        ["AI mentions", "184", "#F2B544"],
        ["Entity score", "98/100", "#9BD0A5"],
      ].map(([label, value, color], i) => (
        <g key={label} style={show(t >= i * 25)}>
          <rect x={84 + i * 160} y="114" width="152" height="52" rx="8" fill="#182432" stroke={color} />
          <text x={98 + i * 160} y="133" fontSize="10.5" fill="#8FA3AE">{label}</text>
          <text x={98 + i * 160} y="155" fontSize="17" fontWeight="700" fill={color}>{value}</text>
        </g>
      ))}
      <path d="M84 206H556M84 244H556M84 282H556" stroke="#223244" />
      {[
        { d: "M84 278L134 268L184 272L234 248L284 254L334 228L384 232L434 206L484 210L556 182", color: "#8AB4F8" },
        { d: "M84 288L134 282L184 266L234 270L284 244L334 248L384 222L434 226L484 200L556 188", color: "#F2B544" },
      ].map((series) => (
        <path
          key={series.color}
          d={series.d}
          fill="none"
          stroke={series.color}
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - Math.min(1, Math.max(0, (t - 40) / 160))}
        />
      ))}
    </g>
  );
}

function SearchConsoleScene({ tick }: { tick: number }) {
  const scene = Math.min(TABS.length - 1, Math.floor(tick / SCENE));
  const t = tick - scene * SCENE;

  return (
    <svg
      viewBox="52 36 536 460"
      className="h-full w-full drop-shadow-xl"
      role="img"
      aria-label="Interactive Google Search Console, AEO AI search preview and growth charts"
    >
      <defs>
        <linearGradient id="wd-console-glow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#223244" />
          <stop offset="100%" stopColor="#121B26" />
        </linearGradient>
        <clipPath id="wd-console-clip">
          <rect x="68" y="96" width="504" height="242" rx="8" />
        </clipPath>
      </defs>

      {/* Monitor Frame */}
      <rect x="58" y="46" width="524" height="304" rx="20" fill="#17212D" stroke="#2D4254" strokeWidth="2" />
      <rect x="68" y="56" width="504" height="282" rx="12" fill="url(#wd-console-glow)" />

      {/* Browser / Console Top Bar */}
      <rect x="68" y="56" width="504" height="36" rx="12" fill="#1D2B3A" />
      <circle cx="92" cy="74" r="5" fill="#C26445" />
      <circle cx="110" cy="74" r="5" fill="#F2B544" />
      <circle cx="128" cy="74" r="5" fill="#9BD0A5" />

      {/* Mini Mode Tabs in Top Bar */}
      {TABS.map((tab, i) => (
        <g key={tab}>
          <rect
            x={168 + i * 126}
            y="63"
            width="116"
            height="22"
            rx="11"
            fill={scene === i ? "#F2B544" : "#25384B"}
          />
          <text
            x={226 + i * 126}
            y="77.5"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight={scene === i ? "700" : "500"}
            fill={scene === i ? "#1F2C3C" : "#C9D3DA"}
          >
            {tab}
          </text>
        </g>
      ))}

      {/* Screen Content */}
      <g clipPath="url(#wd-console-clip)">
        <ConsoleScreen scene={scene} t={t} />
      </g>

      {/* Stand */}
      <path d="M292 350h56l14 58H278Z" fill="#2B424F" />
      <rect x="218" y="404" width="204" height="14" rx="7" fill="#8FA3AE" />

      {/* Bottom Status Strip */}
      <rect x="118" y="436" width="404" height="44" rx="12" fill="#17212D" stroke="#2D4254" />
      <circle cx="146" cy="458" r="5" fill="#9BD0A5" />
      <text x="162" y="462" fill="#E7ECF0" fontSize="12" fontWeight="600">
        Search Console • AEO AI Appearance • Schema Graph
      </text>
      <text x="506" y="462" textAnchor="end" fill="#F2B544" fontSize="11.5" fontWeight="700">
        LIVE
      </text>
    </svg>
  );
}

export default function SeoHero() {
  const { tick, done } = useTyping();
  const progress = tick / TOTAL;

  return (
    <section className="wd-root relative isolate flex min-h-[calc(100svh-5rem)] w-full items-center overflow-hidden bg-gradient-to-br from-[#1F2C3C] via-[#192432] to-[#121A24] py-12 lg:py-16">
      <style>{`
        @keyframes wd-float { 50% { transform: translateY(-6px); } }
        @keyframes wd-blink { 50% { opacity: 0; } }
        @keyframes wd-flip { from { opacity: 0; transform: translateY(60px) rotateX(55deg) scale(0.7); filter: blur(8px); } }
        @keyframes wd-from-left { from { opacity: 0; transform: translateX(-60%) rotate(-14deg); } }
        @keyframes wd-from-right { from { opacity: 0; transform: translateX(80%) rotate(16deg); } }
        @keyframes wd-drop { from { opacity: 0; transform: translateY(-120%); } }
        @keyframes wd-slide { from { opacity: 0; transform: translateX(-30%); } }
        @keyframes wd-zoom { from { opacity: 0; transform: scale(0.4); } }
        @keyframes wd-grow { from { transform: scaleY(0); } }
        @keyframes wd-rise { from { opacity: 0; transform: translateY(80%); } }
        @media (prefers-reduced-motion: reduce) {
          .wd-root, .wd-root * { animation: none !important; transition: none !important; }
        }
      `}</style>

      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-10 px-5 sm:px-8 md:grid-cols-[1fr_1.35fr] md:gap-8 lg:gap-12 lg:px-12 xl:px-16">
        <div className="text-center md:text-left">
          <h1
            style={{ fontFamily: HEADING_FONT }}
            className="text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-[3.35rem]"
          >
            Get Found When
            <span className="block text-[#F2B544]">Search & AI Answer</span>
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-200 sm:text-base md:mx-0">
            SEO and Answer Engine Optimization (AEO) built for modern discovery—structured
            schema, entity authority, AI citations, and monthly reporting.
          </p>

          {/* Added generous top spacing (mt-10 sm:mt-12) */}
          <div className="mt-10 flex flex-wrap justify-center gap-3.5 sm:mt-12 md:justify-start">
            <Link
              href="/contact-us"
              className="inline-flex h-11 items-center justify-center rounded-full bg-[#F2B544] px-6 text-sm font-bold text-[#1F2C3C] transition hover:-translate-y-0.5 hover:bg-[#E8925A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B544]"
            >
              Get Started
            </Link>
            <Link
              href="/services/seo/estimator"
              className="inline-flex h-11 items-center justify-center rounded-full border border-white/35 px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-[#F2B544] hover:text-[#F2B544] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B544]"
            >
              Estimate SEO & AEO
            </Link>
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-[660px] flex-col-reverse items-center gap-4 sm:flex-row md:mr-0">
          <ul className="flex flex-wrap justify-center gap-2 sm:w-36 sm:shrink-0 sm:flex-col">
            {CARDS.map((c) => (
              <li
                key={c.label}
                className={`flex items-center gap-2 whitespace-nowrap rounded-lg bg-white px-3 py-2 text-[11px] font-semibold text-[#1F2C3C] shadow-lg shadow-black/20 transition-all duration-500 ${
                  progress >= c.unlockAt ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"
                }`}
              >
                <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: c.color }} />
                {c.label}
              </li>
            ))}
          </ul>

          <div className="relative aspect-[10/8] w-full min-w-0 sm:flex-1">
            <div
              aria-hidden={done}
              className={`absolute inset-0 transition-all duration-700 ${
                done ? "pointer-events-none invisible scale-90 opacity-0 blur-md delay-500" : ""
              }`}
            >
              <SearchConsoleScene tick={tick} />
            </div>
            {done && <Showcase />}
          </div>
        </div>
      </div>
    </section>
  );
}