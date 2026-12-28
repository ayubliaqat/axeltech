"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";

const HEADING_FONT = "var(--font-manrope), Manrope, sans-serif";

// Each monitor screen runs for SCENE units, one after another
const SCENE = 260;
const TABS = ["Wireframe", "Build", "Publish"];
const TOTAL = SCENE * TABS.length;
const TICK_MS = 30;
const CHARS_PER_TICK = 3;

const CARDS = [
  { label: "iOS Apps", color: "#F2B544", unlockAt: 0.12 },
  { label: "Android Apps", color: "#3E9B68", unlockAt: 0.3 },
  { label: "Cross-Platform", color: "#E8925A", unlockAt: 0.48 },
  { label: "UI/UX Design", color: "#3A8FB0", unlockAt: 0.66 },
  { label: "Store Launch", color: "#C26445", unlockAt: 0.84 },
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
  1: "/screens/app-home.jpg",
  2: "/screens/app-booking.jpg",
  3: "/screens/app-profile.jpg",
};

const VIEWS = {
  1: { title: "Hello, Sara", banner: "Book your next visit", rows: ["Services", "Offers", "My orders"], button: "Book now" },
  2: { title: "Pick a time", banner: "Thursday", rows: ["10:00 AM", "12:30 PM", "4:00 PM"], button: "Confirm" },
  3: { title: "My profile", banner: "3 upcoming bookings", rows: ["Payments", "Notifications", "Help"], button: "Edit profile" },
} as const;

function Screen({ view, delay }: { view: 1 | 2 | 3; delay: number }) {
  const { title, banner, rows, button } = VIEWS[view];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F5F7F9] text-left text-[#1F2C3C] [container-type:inline-size]">
      <div className="flex h-full flex-col gap-[0.8em] p-[1em] pt-[1.6em] leading-tight" style={{ fontSize: "7cqw" }}>
        <b className="text-[1.2em]" style={anim("wd-drop", delay)}>{title}</b>
        <div className="rounded-[0.9em] bg-gradient-to-br from-[#C26445] to-[#1F2C3C] px-[1em] py-[1.8em] font-bold text-white" style={anim("wd-slide", delay + 0.15)}>
          {banner}
        </div>
        {rows.map((row, i) => (
          <div key={row} className="flex items-center gap-[0.7em] rounded-[0.7em] border border-[#E3E9ED] bg-white p-[0.8em]" style={anim("wd-rise", delay + 0.3 + i * 0.12)}>
            <span className="h-[1.4em] w-[1.4em] rounded-[0.4em] bg-[#F2B544]" />
            <span className="text-[0.9em]">{row}</span>
          </div>
        ))}
        <span className="mt-auto rounded-full bg-[#1F2C3C] py-[0.8em] text-center text-[0.9em] font-bold text-white" style={anim("wd-rise", delay + 0.7)}>
          {button}
        </span>
      </div>

      <div
        className="absolute inset-0 bg-cover bg-top"
        style={{ backgroundImage: `url(${SHOTS[view]})`, ...anim("wd-zoom", delay) }}
      />
    </div>
  );
}

const PHONES = [
  { view: 2, place: "left-[2%] top-[14%] w-[30%]", from: "wd-from-left", delay: 0.9 },
  { view: 1, place: "left-[33%] top-0 w-[34%] z-10", from: "wd-flip", delay: 0.45 },
  { view: 3, place: "right-[2%] top-[14%] w-[30%]", from: "wd-from-right", delay: 1.2 },
] as const;

function Showcase() {
  return (
    <div
      className="absolute inset-0 flex items-center [perspective:1200px]"
      role="img"
      aria-label="Example mobile app shown on three phone screens"
    >
      <div className="relative aspect-[10/8] w-full" aria-hidden="true">
        {PHONES.map((p) => (
          <div key={p.view} className={`absolute ${p.place}`} style={anim(p.from, p.delay, 1.1)}>
            <div style={{ animation: `wd-float ${4 + p.view * 0.4}s ease-in-out 2.4s infinite` }}>
              <div className="aspect-[9/19] overflow-hidden rounded-[1.4rem] border-[5px] border-[#17212D] shadow-2xl shadow-black/60">
                <Screen view={p.view} delay={p.delay + 0.4} />
              </div>
            </div>
          </div>
        ))}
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
        {[0, 1, 2].map((p) => (
          <g key={p} style={show(t >= p * 55)}>
            <rect x={178 + p * 100} y="82" width="84" height="158" rx="12" fill="#1B2836" stroke="#8FA3AE" strokeDasharray="5 3" />
            <rect x={188 + p * 100} y="96" width="44" height="7" rx="3.5" fill="#C9D3DA" />
            <rect x={188 + p * 100} y="112" width="64" height="40" rx="5" fill="#455A65" />
            {[0, 1, 2].map((r) => (
              <rect key={r} x={188 + p * 100} y={160 + r * 17} width="64" height="11" rx="3" fill="#34495E" style={show(t >= p * 55 + 30 + r * 20)} />
            ))}
            <rect x={188 + p * 100} y="216" width="64" height="14" rx="7" fill="#F2B544" />
          </g>
        ))}
      </g>
    );
  }

  if (scene === 1) {
    return (
      <g fontFamily="ui-monospace, Menlo, Consolas, monospace" fontSize="11.5">
        {[["export default function Booking() {", "#F2B544"], ["  return (", "#F2B544"], ["    <Screen title=\"Pick a time\">", "#E8925A"],
          ["      <TimeSlots />", "#9BD0A5"], ["      <Button label=\"Confirm\" />", "#9BD0A5"], ["    </Screen>", "#E8925A"], ["  );", "#C9D3DA"]].map(([text, color], i) => (
          <text key={i} x="166" y={102 + i * 19} fill={color} style={{ whiteSpace: "pre" }}>{typed(text, t * 2, i * 60)}</text>
        ))}
      </g>
    );
  }

  return (
    <g>
      {["App Store", "Google Play"].map((store, i) => (
        <g key={store} style={show(t >= i * 60)}>
          <rect x={172 + i * 156} y="100" width="140" height="70" rx="10" fill="#1B2836" stroke="#F2B544" />
          <text x={242 + i * 156} y="130" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">{store}</text>
          <text x={242 + i * 156} y="152" textAnchor="middle" fontSize="10.5" fill="#9BD0A5" style={show(t >= 90 + i * 40)}>✓ Submitted</text>
        </g>
      ))}
      <g style={show(t >= 170)}>
        <rect x="245" y="196" width="150" height="30" rx="15" fill="#F2B544" />
        <text x="320" y="215" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#111A24">Ready to launch</text>
      </g>
    </g>
  );
}

function RobotScene({ tick }: { tick: number }) {
  const scene = Math.min(TABS.length - 1, Math.floor(tick / SCENE));
  const t = tick - scene * SCENE;
  const line = { strokeLinecap: "round", fill: "none" } as const;

  return (
    <svg viewBox="52 36 536 540" className="h-full w-full drop-shadow-xl" role="img" aria-label="A robot at a desk wireframing, building and publishing a mobile app">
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

export default function AppDevHero() {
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
            Mobile Apps People
            <span className="block text-[#F2B544]">Keep Using</span>
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-200 sm:text-[15px] md:mx-0">
            We design and build iOS and Android apps that are easy to use, then
            help you launch and keep them up to date.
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