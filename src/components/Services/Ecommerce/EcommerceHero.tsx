"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";

const HEADING_FONT = "var(--font-manrope), Manrope, sans-serif";

// Each monitor screen runs for SCENE units, one after another
const SCENE = 260;
const TABS = ["Add product", "Checkout", "Orders"];
const TOTAL = SCENE * TABS.length;
const TICK_MS = 30;
const CHARS_PER_TICK = 3;

const CARDS = [
  { label: "Online Stores", color: "#F2B544", unlockAt: 0.12 },
  { label: "Secure Checkout", color: "#3E9B68", unlockAt: 0.3 },
  { label: "Payment Gateways", color: "#E8925A", unlockAt: 0.48 },
  { label: "Inventory Sync", color: "#3A8FB0", unlockAt: 0.66 },
  { label: "Order Tracking", color: "#C26445", unlockAt: 0.84 },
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
  3: "/screens/shop-desktop.jpg",
  2: "/screens/shop-tablet.jpg",
  1: "/screens/shop-phone.jpg",
};

// Example products for the mock store.
const PRODUCTS = [
  ["👟", "Runner Shoes", "$79", "#FDEBD3"],
  ["⌚", "Classic Watch", "$129", "#E1EEF5"],
  ["🎧", "Headphones", "$95", "#EAE4F6"],
  ["👜", "Leather Bag", "$110", "#E3F4EA"],
];

function Screen({ cols, delay }: { cols: number; delay: number }) {
  const phone = cols === 1;
  const size = cols === 3 ? "2.3cqw" : cols === 2 ? "5cqw" : "7cqw";

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#FBF8F3] text-left text-[#1F2C3C] [container-type:inline-size]">
      <div className="flex h-full flex-col gap-[0.8em] p-[1em] leading-tight" style={{ fontSize: size }}>
        <div className="flex items-center justify-between" style={anim("wd-drop", delay)}>
          <b>{phone ? "Your cart" : "Your Store"}</b>
          <span className="rounded-full bg-[#1F2C3C] px-[0.8em] py-[0.3em] text-[0.8em] font-bold text-white">🛒 2</span>
        </div>

        {phone ? (
          <>
            {PRODUCTS.slice(0, 2).map(([icon, name, price, bg], i) => (
              <div key={name} className="flex items-center gap-[0.7em] rounded-[0.7em] border border-[#E6DED2] bg-white p-[0.6em]" style={anim("wd-rise", delay + 0.2 + i * 0.15)}>
                <span className="rounded-[0.4em] p-[0.3em] text-[1.6em]" style={{ background: bg }}>{icon}</span>
                <span className="text-[0.8em]">
                  <span className="block">{name}</span>
                  <b>{price}</b>
                </span>
              </div>
            ))}
            <div className="mt-auto flex justify-between border-t border-[#E6DED2] pt-[0.6em]" style={anim("wd-rise", delay + 0.6)}>
              <span>Total</span>
              <b>$208</b>
            </div>
            <span className="rounded-full bg-[#F2B544] py-[0.7em] text-center font-bold" style={anim("wd-rise", delay + 0.75)}>
              Pay now
            </span>
          </>
        ) : (
          <>
            <div className="rounded-[0.8em] bg-[#1F2C3C] p-[1.2em] text-white" style={anim("wd-slide", delay + 0.15)}>
              <b className="block text-[1.6em]">New season, new styles</b>
              <span className="mt-[0.8em] inline-block rounded-[0.4em] bg-[#F2B544] px-[1em] py-[0.4em] text-[0.8em] font-bold text-[#1F2C3C]">Shop now</span>
            </div>
            <div className="grid min-h-0 flex-1 gap-[0.6em] overflow-hidden" style={{ gridTemplateColumns: `repeat(${cols === 3 ? 4 : 2}, minmax(0, 1fr))` }}>
              {PRODUCTS.map(([icon, name, price, bg], i) => (
                <div key={name} className="flex min-h-0 flex-col rounded-[0.7em] border border-[#E6DED2] bg-white p-[0.5em]" style={anim("wd-rise", delay + 0.4 + i * 0.12)}>
                  <span className="flex min-h-0 flex-1 items-center justify-center rounded-[0.5em] text-[2.6em]" style={{ background: bg }}>{icon}</span>
                  <span className="mt-[0.4em] truncate text-[0.75em]">{name}</span>
                  <b className="text-[0.85em]">{price}</b>
                </div>
              ))}
            </div>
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
      aria-label="Example online store on desktop and tablet, and its cart on a phone"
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
        <rect x="164" y="86" width="120" height="148" rx="9" fill="#FDEBD3" style={show(t >= 10)} />
        <text x="224" y="180" textAnchor="middle" fontSize="54" style={show(t >= 40)}>👟</text>
        <text x="304" y="112" fontSize="15" fontWeight="700" fill="#FFFFFF">{typed("Runner Shoes", t, 50)}</text>
        <text x="304" y="136" fontSize="14" fill="#F2B544">{typed("$79.00", t, 90)}</text>
        <text x="304" y="160" fontSize="11.5" fill="#C9D3DA">{typed("In stock: 48", t, 115)}</text>
        <g style={show(t >= 180)}>
          <rect x="304" y="190" width="130" height="30" rx="15" fill="#F2B544" />
          <text x="369" y="209" textAnchor="middle" fontSize="12" fontWeight="700" fill="#111A24">Publish product</text>
        </g>
      </g>
    );
  }

  if (scene === 1) {
    return (
      <g>
        {[["Email", "sara@example.com"], ["Address", "24 Park Street"], ["Card", "•••• •••• •••• ••••"]].map(([label, value], i) => (
          <g key={label}>
            <rect x="190" y={84 + i * 40} width="260" height="32" rx="7" fill="#FFFFFF" />
            <text x="200" y={104 + i * 40} fontSize="10.5" fill="#5A6B78">{label}</text>
            <text x="260" y={104 + i * 40} fontSize="11.5" fill="#1F2C3C">{typed(value, t, i * 55)}</text>
          </g>
        ))}
        <g style={show(t >= 190)}>
          <rect x="190" y="208" width="260" height="30" rx="15" fill="#9BD0A5" />
          <text x="320" y="227" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#111A24">✓ Payment received</text>
        </g>
      </g>
    );
  }

  return (
    <g>
      {[["#1042", "Runner Shoes", "$79"], ["#1043", "Classic Watch", "$129"], ["#1044", "Headphones", "$95"], ["#1045", "Leather Bag", "$110"]].map(([id, name, price], i) => (
        <g key={id} style={show(t >= 10 + i * 45)}>
          <rect x="162" y={84 + i * 39} width="316" height="33" rx="7" fill="#1B2836" />
          <text x="174" y={105 + i * 39} fontSize="11" fill="#8FA3AE">{id}</text>
          <text x="226" y={105 + i * 39} fontSize="12" fill="#FFFFFF">{name}</text>
          <text x="466" y={105 + i * 39} textAnchor="end" fontSize="12" fontWeight="700" fill="#9BD0A5">{price}</text>
        </g>
      ))}
    </g>
  );
}

function RobotScene({ tick }: { tick: number }) {
  const scene = Math.min(TABS.length - 1, Math.floor(tick / SCENE));
  const t = tick - scene * SCENE;
  const line = { strokeLinecap: "round", fill: "none" } as const;

  return (
    <svg viewBox="52 36 536 540" className="h-full w-full drop-shadow-xl" role="img" aria-label="A robot at a desk adding products and handling orders">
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

export default function EcommerceHero() {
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
            Online Stores Built
            <span className="block text-[#F2B544]">to Sell</span>
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-200 sm:text-[15px] md:mx-0">
            We build fast online stores with simple checkout, secure payments and
            easy ways to manage products and orders.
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