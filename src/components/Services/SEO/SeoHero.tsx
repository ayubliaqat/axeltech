"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";

const HEADING_FONT = "var(--font-manrope), Manrope, sans-serif";

// Each monitor screen runs for SCENE units, one after another
const SCENE = 260;
const TABS = ["Browser search", "AI search", "Search performance"];
const TOTAL = SCENE * TABS.length;
const TICK_MS = 30;
const CHARS_PER_TICK = 3;

const CARDS = [
  { label: "Keyword Research", color: "#F2B544", unlockAt: 0.12 },
  { label: "On-Page SEO", color: "#3E9B68", unlockAt: 0.3 },
  { label: "Technical SEO", color: "#E8925A", unlockAt: 0.48 },
  { label: "Link Building", color: "#3A8FB0", unlockAt: 0.66 },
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

// Put real screenshots in public/screens/ to show them on the devices.
// Until a file exists, the built-in example report below shows instead.
const SHOTS: Record<number, string> = {
  3: "/screens/seo-desktop.jpg",
  2: "/screens/seo-tablet.jpg",
  1: "/screens/seo-phone.jpg",
};

// Example figures for the mock report, not client results.
const STATS = [
  ["Organic visits", "12,480", "+38%"],
  ["Search clicks", "3,210", "+24%"],
  ["Page-one keywords", "46", "+11"],
  ["Site health", "98/100", "+17"],
];

const KEYWORDS = [
  ["your service near me", "2"],
  ["best service near me", "3"],
  ["service prices", "4"],
  ["service company", "6"],
  ["book service online", "8"],
];

const BARS = [22, 28, 26, 38, 45, 43, 56, 64, 72, 70, 85, 96];

const RESULTS = [
  ["yourbusiness.com", "Your Business | Services", "Trusted local experts. See services, prices and book online."],
  ["directory.example", "Local service listings", "Compare providers in your area."],
  ["another.example", "Service guide", "What to check before you choose."],
];

function Keywords({ delay }: { delay: number }) {
  return (
    <div className="rounded-[0.7em] border border-[#E3E9ED] bg-white p-[0.9em]">
      <b>Keyword positions</b>
      {KEYWORDS.map(([word, rank], i) => (
        <div
          key={word}
          className="mt-[0.6em] flex items-center justify-between gap-[0.5em] border-t border-[#EDF1F4] pt-[0.6em]"
          style={anim("wd-slide", delay + i * 0.1)}
        >
          <span className="truncate text-[0.85em]">{word}</span>
          <span className="rounded-full bg-[#E3F4EA] px-[0.7em] text-[0.8em] font-bold text-[#23734A]">
            #{rank}
          </span>
        </div>
      ))}
    </div>
  );
}

function Screen({ cols, delay }: { cols: number; delay: number }) {
  const size = cols === 3 ? "2.3cqw" : cols === 2 ? "5cqw" : "7cqw";

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F5F7F9] text-left text-[#1F2C3C] [container-type:inline-size]">
      <div className="flex h-full flex-col gap-[0.8em] p-[1em] leading-tight" style={{ fontSize: size }}>
        {cols === 1 ? (
          <>
            <div className="rounded-full border border-[#D5DDE3] bg-white px-[1em] py-[0.6em]" style={anim("wd-drop", delay)}>
              🔍 your service near me
            </div>
            {RESULTS.map(([url, title, text], i) => (
              <div
                key={url}
                className={`rounded-[0.7em] border bg-white p-[0.8em] ${i === 0 ? "border-[#F2B544] ring-2 ring-[#F2B544]/40" : "border-[#E3E9ED]"}`}
                style={anim("wd-rise", delay + 0.2 + i * 0.15)}
              >
                <span className="block text-[0.7em] text-[#5A6B78]">{url}</span>
                <b className="block text-[0.95em] text-[#1A4FA8]">{title}</b>
                <span className="mt-[0.3em] block text-[0.75em] text-[#5A6B78]">{text}</span>
              </div>
            ))}
          </>
        ) : (
          <>
            <div className="flex items-center justify-between" style={anim("wd-drop", delay)}>
              <b className="text-[1.15em]">SEO report</b>
              <span className="text-[0.75em] text-[#5A6B78]">Example data</span>
            </div>

            <div className="grid gap-[0.6em]" style={{ gridTemplateColumns: `repeat(${cols === 3 ? 4 : 2}, minmax(0, 1fr))` }}>
              {STATS.map(([label, value, change], i) => (
                <div key={label} className="rounded-[0.7em] border border-[#E3E9ED] bg-white p-[0.7em]" style={anim("wd-rise", delay + 0.15 + i * 0.1)}>
                  <span className="block truncate text-[0.7em] text-[#5A6B78]">{label}</span>
                  <b className="text-[1.35em]">{value}</b>
                  <span className="ml-[0.4em] text-[0.7em] font-bold text-[#23734A]">{change}</span>
                </div>
              ))}
            </div>

            {cols === 3 ? (
              <div className="grid min-h-0 flex-1 grid-cols-[1.5fr_1fr] gap-[0.6em]">
                <div className="flex min-h-0 flex-col rounded-[0.7em] border border-[#E3E9ED] bg-white p-[0.9em]">
                  <b>Organic traffic, 12 months</b>
                  <div className="mt-[0.8em] flex min-h-0 flex-1 items-end gap-[0.5em]">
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
      aria-label="Example SEO report, keyword positions and search results on desktop, tablet and phone"
    >
      <div className="relative aspect-[10/8] w-full" aria-hidden="true">
        {/* desktop */}
        <div className="absolute left-[6%] top-0 w-[88%]" style={anim("wd-flip", 0.45, 1.1)}>
          <div className="aspect-[16/10] overflow-hidden rounded-xl border-[6px] border-[#17212D] shadow-2xl shadow-black/50">
            <Screen cols={3} delay={0.9} />
          </div>
          <div className="mx-auto h-6 w-[14%] bg-[#2B424F]" />
          <div className="mx-auto h-2 w-[34%] rounded-full bg-[#17212D]" />
        </div>

        {/* tablet */}
        <div className="absolute bottom-0 left-0 w-[31%]" style={anim("wd-from-left", 1.3, 1)}>
          <div style={{ animation: "wd-float 5s ease-in-out 2.4s infinite" }}>
            <div className="aspect-[3/4] overflow-hidden rounded-xl border-[5px] border-[#17212D] shadow-2xl shadow-black/60">
              <Screen cols={2} delay={1.7} />
            </div>
          </div>
        </div>

        {/* phone */}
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

function MonitorScreen({ scene, t }: { scene: number; t: number }) {
  if (scene === 0) {
    return (
      <g>
        <rect x="158" y="82" width="324" height="24" rx="12" fill="#FFFFFF" />
        <circle cx="173" cy="94" r="4" fill="none" stroke="#5A6B78" strokeWidth="1.8" />
        <path d="M176 97l4 4" stroke="#5A6B78" strokeWidth="1.8" />
        <text x="187" y="98" fontSize="12" fill="#1F2C3C">{typed("your service near me", t, 0)}</text>

        {["Your Business", "Local listings", "Service guide"].map((title, i) => (
          <g key={title} style={show(t >= 80 + i * 30)}>
            <rect x="158" y={114 + i * 44} width="324" height="38" rx="7" fill={i === 0 ? "#2B3B4D" : "#1B2836"} stroke={i === 0 ? "#F2B544" : "none"} />
            <text x="170" y={130 + i * 44} fontSize="12" fontWeight="700" fill={i === 0 ? "#F2B544" : "#8AB4F8"}>{title}</text>
            <rect x="170" y={138 + i * 44} width={230 - i * 36} height="5" rx="2.5" fill="#5A707D" />
          </g>
        ))}
      </g>
    );
  }

  if (scene === 1) {
    return (
      <g>
        <rect x="240" y="84" width="242" height="26" rx="13" fill="#2B424F" />
        <text x="254" y="101" fontSize="11.5" fill="#FFFFFF">{typed("Who offers this service near me?", t, 0)}</text>

        <circle cx="170" cy="134" r="9" fill="#F2B544" style={show(t >= 110)} />
        <path d="M170 128l2 4 4 2-4 2-2 4-2-4-4-2 4-2Z" fill="#111A24" style={show(t >= 110)} />
        {["Your Business is a good place to start.", "It lists services and prices clearly,", "and you can book online."].map((text, i) => (
          <text key={text} x="188" y={138 + i * 19} fontSize="12" fill="#E7ECF0">{typed(text, t, 110 + i * 35)}</text>
        ))}

        <g style={show(t >= 220)}>
          <rect x="188" y="198" width="164" height="22" rx="11" fill="none" stroke="#9BD0A5" />
          <text x="270" y="213" textAnchor="middle" fontSize="10.5" fill="#9BD0A5">Source: yourbusiness.com</text>
        </g>
      </g>
    );
  }

  return (
    <g>
      {[["Total clicks", "3,210", "#8AB4F8"], ["Impressions", "84.6K", "#C7A6F5"]].map(([label, value, color], i) => (
        <g key={label} style={show(t >= i * 30)}>
          <rect x={158 + i * 116} y="82" width="108" height="42" rx="7" fill="#1B2836" stroke={color} />
          <text x={168 + i * 116} y="97" fontSize="10" fill="#8FA3AE">{label}</text>
          <text x={168 + i * 116} y="116" fontSize="15" fontWeight="700" fill={color}>{value}</text>
        </g>
      ))}
      <text x="482" y="97" textAnchor="end" fontSize="9.5" fill="#8FA3AE">Example data</text>
      <path d="M158 160H482M158 195H482M158 230H482" stroke="#223244" />
      {[["M158 226L190 218L222 222L254 204L286 208L318 188L350 192L382 170L414 174L446 152L482 140", "#8AB4F8"],
        ["M158 232L190 228L222 214L254 220L286 198L318 204L350 184L382 190L414 166L446 170L482 156", "#C7A6F5"]].map(([d, color]) => (
        <path key={color} d={d} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - Math.min(1, Math.max(0, (t - 40) / 160))} />
      ))}
    </g>
  );
}

function RobotScene({ tick }: { tick: number }) {
  const scene = Math.min(TABS.length - 1, Math.floor(tick / SCENE));
  const t = tick - scene * SCENE;
  const line = { strokeLinecap: "round", fill: "none" } as const;

  return (
    <svg viewBox="52 36 536 540" className="h-full w-full drop-shadow-xl" role="img" aria-label="A robot at a desk checking browser search, AI search and search performance">
      <defs>
        <linearGradient id="wd-accent-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D47452" />
          <stop offset="100%" stopColor="#A94E33" />
        </linearGradient>
        <clipPath id="wd-code-clip">
          <rect x="146" y="76" width="348" height="174" rx="4" />
        </clipPath>
      </defs>

      <g transform="translate(0, 12)">
        <path d="M298 248h44l10 52h-64Z" fill="#2B424F" />
        <rect x="268" y="294" width="104" height="10" rx="5" fill="#8FA3AE" />
        <rect x="136" y="36" width="368" height="226" rx="18" fill="#17212D" />
        <rect x="146" y="46" width="348" height="206" rx="10" fill="#111A24" />
        <rect x="146" y="46" width="348" height="28" rx="10" fill="#223244" />
        <circle cx="166" cy="60" r="4.5" fill="#C26445" />
        <circle cx="182" cy="60" r="4.5" fill="#F2B544" />
        <circle cx="198" cy="60" r="4.5" fill="#9BD0A5" />
        <text x="320" y="64" textAnchor="middle" fill="#C9D3DA" fontSize="11">{TABS[scene]}</text>

        <g clipPath="url(#wd-code-clip)">
          <MonitorScreen scene={scene} t={t} />
        </g>
      </g>

      <path d="M108 298H532L578 358H62Z" fill="#2B424F" />
      <path d="M62 358H578V375H62Z" fill="#223244" />
      <path d="M96 375v182M544 375v182" stroke="#2B424F" strokeWidth="14" {...line} />

      <path d="M514 314h6a6 6 0 0 1 0 12h-6" stroke="#8FA3AE" strokeWidth="4" {...line} />
      <rect x="486" y="306" width="28" height="32" rx="4" fill="#F2B544" />

      <path d="M204 312H436L452 348H188Z" fill="#7C919D" />
      <path d="M214 320H426M208 330H432M202 340H438" stroke="#1B2836" strokeWidth="6" strokeDasharray="13 4" />
      <path d="M265 422L204 415L235 340M375 422L436 415L405 340" stroke="#8FA3AE" strokeWidth="24" strokeLinejoin="round" {...line} />
      <circle cx="204" cy="415" r="15" fill="#2B424F" />
      <circle cx="436" cy="415" r="15" fill="#2B424F" />

      {[235, 405].map((x, i) => (
        <g key={x} className="animate-[wd-type_0.24s_ease-in-out_infinite]" style={{ animationDelay: `${i * 0.12}s` }}>
          <ellipse cx={x} cy="336" rx="20" ry="13" fill="#B9C6CE" />
          <path d={`M${x - 14} 330v-11M${x - 5} 328v-14M${x + 5} 328v-14M${x + 14} 330v-11`} stroke="#B9C6CE" strokeWidth="7" {...line} />
        </g>
      ))}

      <g className="animate-[wd-bob_3.2s_ease-in-out_infinite]">
        <path d="M320 294V316" stroke="#8FA3AE" strokeWidth="6" />
        <circle cx="320" cy="288" r="9" fill="#F2B544" />
        <rect x="250" y="340" width="18" height="38" rx="9" fill="#C26445" />
        <rect x="372" y="340" width="18" height="38" rx="9" fill="#C26445" />
        <rect x="262" y="314" width="116" height="90" rx="30" fill="#B9C6CE" stroke="#8FA3AE" strokeWidth="4" />
      </g>

      <rect x="302" y="402" width="36" height="16" fill="#2B424F" />
      <rect x="252" y="414" width="136" height="88" rx="28" fill="url(#wd-accent-grad)" />
      <path d="M320 506v34M255 552L320 536L385 552M320 536v20" stroke="#8FA3AE" strokeWidth="11" {...line} />
      <g fill="#17212D">
        <circle cx="255" cy="556" r="9" />
        <circle cx="320" cy="560" r="9" />
        <circle cx="385" cy="556" r="9" />
      </g>
      <rect x="232" y="492" width="176" height="22" rx="11" fill="#17212D" />
      <rect x="264" y="440" width="112" height="58" rx="20" fill="#17212D" stroke="#8FA3AE" strokeWidth="4" />
    </svg>
  );
}

export default function SeoHero() {
  const { tick, done } = useTyping();
  const progress = tick / TOTAL;

  return (
    <section className="wd-root relative isolate flex min-h-[calc(100svh-5rem)] w-full items-center overflow-hidden bg-[#1F2C3C] py-10">
      <style>{`
        @keyframes wd-float { 50% { transform: translateY(-6px); } }
        @keyframes wd-type { 50% { transform: translateY(-4px); } }
        @keyframes wd-bob { 50% { transform: translateY(-2px); } }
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

      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-10 px-5 sm:px-8 lg:px-12 xl:px-16 md:grid-cols-[1fr_1.35fr] md:gap-8 lg:gap-12">
        <div className="text-center md:text-left">
          <h1
            style={{ fontFamily: HEADING_FONT }}
            className="text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Get Found When
            <span className="block text-[#F2B544]">Customers Search</span>
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-200 sm:text-[15px] md:mx-0">
            We fix the technical problems, target the searches your buyers use
            and report each month on what changed.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <Link
              href="/contact-us"
              className="inline-flex h-11 items-center justify-center rounded-full bg-[#F2B544] px-6 text-sm font-bold text-[#1F2C3C] transition hover:-translate-y-0.5 hover:bg-[#E8925A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B544]"
            >
              Get Started
            </Link>
            <Link
              href="/book-a-meeting"
              className="inline-flex h-11 items-center justify-center rounded-full border border-white/35 px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-[#F2B544] hover:text-[#F2B544] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B544]"
            >
              Book a Meeting
            </Link>
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-[640px] flex-col-reverse md:mr-0 items-center gap-4 sm:flex-row">
          <ul className="flex flex-wrap justify-center gap-2 sm:w-32 sm:shrink-0 sm:flex-col">
            {CARDS.map((c) => (
              <li
                key={c.label}
                className={`flex items-center gap-2 whitespace-nowrap rounded-lg bg-white px-2.5 py-2 text-[11px] font-semibold text-[#1F2C3C] shadow-lg shadow-black/20 transition-all duration-500 ${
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
              <RobotScene tick={tick} />
            </div>
            {done && <Showcase />}
          </div>
        </div>
      </div>
    </section>
  );
}