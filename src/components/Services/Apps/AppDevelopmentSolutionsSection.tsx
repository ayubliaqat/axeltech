"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const HEADING = "var(--font-manrope), Manrope, sans-serif";
const BODY = "var(--font-inter), Inter, system-ui, sans-serif";

const INK = "#1F2C3C";
const SLATE = "#455A65";
const RUST = "#C26445";
const AMBER = "#F2B544";

type SolutionId = "ios" | "android" | "cross-platform" | "web-apps" | "enterprise";

type SolutionItem = {
  id: SolutionId;
  title: string;
  subtitle: string;
  tag: string;
  accent: string;
  telemetry: string;
  icon: ReactNode;
};

const SOLUTIONS: SolutionItem[] = [
  {
    id: "ios",
    title: "iOS Apps",
    subtitle: "SwiftUI · Face ID",
    tag: "APPLE",
    accent: INK,
    telemetry: "120Hz ProMotion · StoreKit",
    icon: (
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="7" y="2.5" width="10" height="19" rx="2.6" />
        <path d="M11 18h2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "android",
    title: "Android Apps",
    subtitle: "Kotlin · Edge Sync",
    tag: "ANDROID",
    accent: SLATE,
    telemetry: "Material Motion · Play Ready",
    icon: (
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 10h12v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8z" />
        <path d="M8 10a4 4 0 0 1 8 0M9 5l1.5 2M15 5l-1.5 2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "cross-platform",
    title: "Cross-Platform Apps",
    subtitle: "React Native · 1 Code",
    tag: "HYBRID",
    accent: RUST,
    telemetry: "Shared UI · OTA Patches",
    icon: (
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M7 7h10l-2.5-2.5M17 17H7l2.5 2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="2.2" />
      </svg>
    ),
  },
  {
    id: "web-apps",
    title: "Web Apps",
    subtitle: "Next.js · PWA Cache",
    tag: "CLOUD",
    accent: AMBER,
    telemetry: "Instant Links · Role Dashboards",
    icon: (
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <path d="M3 9h18M8 14h8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "enterprise",
    title: "Enterprise Apps",
    subtitle: "SSO · Audit & ERP",
    tag: "SCALE",
    accent: "#141E2B",
    telemetry: "RBAC · Multi-Warehouse",
    icon: (
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" strokeLinejoin="round" />
        <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
      </svg>
    ),
  },
];

type Screen = {
  app: string;
  person: string;
  rows: [string, string][];
  total: [string, string];
  action: string;
  note: string;
};

const SCREENS: Record<SolutionId, Screen> = {
  ios: { app: "Morning Walk", person: "Ayesha", rows: [["Park loop", "3.2 km, 38 minutes"], ["Water", "5 of 8 glasses"], ["Sleep", "7 hours 20 minutes"]], total: ["Steps today", "6,480"], action: "Start walk", note: "Nice pace today. Same time tomorrow?" },
  android: { app: "Lunch Order", person: "Bilal", rows: [["Chicken biryani", "Extra raita"], ["Seekh kebab", "4 pieces"], ["Mint lemonade", "Less sugar"]], total: ["Order total", "Rs 1,450"], action: "Place order", note: "I’m at the gate with your order." },
  "cross-platform": { app: "Weekend Trip", person: "Sara", rows: [["Hunza Valley", "Friday to Monday"], ["Guest house", "2 rooms booked"], ["Jeep ride", "Saturday, 9 am"]], total: ["Per person", "Rs 24,500"], action: "Confirm trip", note: "I added the lake stop for Sunday." },
  "web-apps": { app: "Home Store", person: "Hamza", rows: [["Clay mug set", "Set of four"], ["Linen cushion", "Sand colour"], ["Desk lamp", "Warm light"]], total: ["Basket", "Rs 7,900"], action: "Checkout", note: "Your parcel leaves this evening." },
  enterprise: { app: "Team Desk", person: "Maryam", rows: [["Leave request", "Usman, 2 days"], ["Purchase order", "Office chairs"], ["Stock count", "Warehouse B"]], total: ["Waiting for you", "3 approvals"], action: "Review now", note: "Can you sign off the chairs today?" },
};

const CSS = `
@keyframes ad-float { 50% { translate: 0 -10px } }
@keyframes ad-in { from { opacity: 0; transform: translateY(22px) scale(.95) } to { opacity: 1; transform: none } }
.ad-float { animation: ad-float 7s ease-in-out infinite }
.ad-in { animation: ad-in .6s cubic-bezier(.2,.8,.2,1) both }
@media (prefers-reduced-motion: reduce) { .ad-float, .ad-in { animation: none } }
`;

const wait = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

function Person({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 64 64" className={`shrink-0 rounded-full ${className}`} aria-hidden="true">
      <rect width="64" height="64" fill="#F6E1C4" />
      <path d="M10 64c2-15 11-21 22-21s20 6 22 21z" fill={RUST} />
      <circle cx="32" cy="27" r="13" fill="#C98E6A" />
      <path d="M18 29c-2-14 6-20 15-20 10 0 15 8 13 20-3-7-6-10-8-12-5 5-12 7-20 12z" fill={INK} />
      <path d="M27 31q5 4 10 0" stroke={INK} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Phone({ x, y, delay, children }: { x: number; y: number; delay: number; children: ReactNode }) {
  return (
    <div className="ad-float absolute" style={{ left: x, top: y, ...wait(delay) }}>
      <div
        className="relative h-[440px] w-[218px] rounded-[38px] bg-[#1F2C3C] p-[8px]"
        style={{
          transform: "perspective(1400px) rotateX(12deg) rotateY(-10deg) rotate(-20deg)",
          boxShadow: "-8px 6px 0 #8A9AA5, -26px 34px 46px rgba(31,44,60,.28)",
        }}
      >
        <div className="relative h-full overflow-hidden rounded-[30px] bg-white">
          <span className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-[#1F2C3C]" />
          {children}
        </div>
      </div>
    </div>
  );
}

function RealtimeDevicesStage({ active }: { active: SolutionItem }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const screen = SCREENS[active.id];
  const accent = active.accent;
  const onAccent = accent === AMBER ? INK : "#FFFFFF";

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / 560)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="overflow-hidden rounded-3xl">
      {/* 560px design canvas, scaled to fit */}
      <div ref={boxRef} className="relative w-full" style={{ height: 560 * scale }}>
        <div
          role="img"
          aria-label={`Two phones showing the ${screen.app} app`}
          className="absolute left-1/2 top-0 h-[560px] w-[560px] origin-top"
          style={{ transform: `translateX(-50%) scale(${scale})` }}
        >
          {/* Back phone: summary */}
          <Phone x={282} y={34} delay={-3000}>
            <div key={active.id}>
              <div className="ad-in px-5 pb-7 pt-12" style={{ backgroundColor: accent, color: onAccent }}>
                <p className="text-sm">{screen.total[0]}</p>
                <p style={{ fontFamily: HEADING }} className="text-3xl font-extrabold">{screen.total[1]}</p>
              </div>
              <div className="space-y-3 p-4">
                {screen.rows.map(([title], i) => (
                  <p key={title} className="ad-in rounded-2xl bg-[#F7F4EE] px-4 py-3.5 text-sm font-bold text-[#1F2C3C]" style={wait(150 + i * 90)}>
                    {title}
                  </p>
                ))}
                <p className="ad-in rounded-2xl bg-[#1F2C3C] py-3.5 text-center text-sm font-bold text-white" style={wait(450)}>
                  {screen.action}
                </p>
              </div>
            </div>
          </Phone>

          {/* Front phone: home screen */}
          <Phone x={76} y={78} delay={0}>
            <div key={active.id} className="px-4 pt-12">
              <div className="ad-in flex items-center gap-3">
                <Person className="size-14" />
                <div>
                  <p className="text-sm text-[#455A65]">Hello, {screen.person}</p>
                  <p style={{ fontFamily: HEADING }} className="text-base font-extrabold text-[#1F2C3C]">{screen.app}</p>
                </div>
              </div>
              <ul className="mt-5">
                {screen.rows.map(([title, sub], i) => (
                  <li key={title} className="ad-in border-b border-[#E9E3DA] py-4" style={wait(150 + i * 100)}>
                    <p className="text-[15px] font-bold text-[#1F2C3C]">{title}</p>
                    <p className="text-[13px] text-[#455A65]">{sub}</p>
                  </li>
                ))}
              </ul>
              <p className="ad-in mt-5 rounded-2xl bg-[#C26445] py-3.5 text-center text-sm font-bold text-white" style={wait(480)}>
                {screen.action}
              </p>
            </div>
          </Phone>

          {/* One message card */}
          <div className="ad-float absolute left-[282px] top-[420px] z-10" style={wait(-1500)}>
            <div key={active.id} className="ad-in flex w-[260px] items-center gap-3 rounded-3xl bg-white p-4 shadow-[0_22px_40px_-14px_rgba(31,44,60,.35)]" style={wait(380)}>
              <Person className="size-12" />
              <p className="text-sm font-semibold leading-snug text-[#1F2C3C]">{screen.note}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AppDevelopmentSolutionsSection() {
  const [selectedId, setSelectedId] = useState<SolutionId>("ios");
  const active = SOLUTIONS.find((item) => item.id === selectedId) ?? SOLUTIONS[0];

  return (
    <section
      aria-labelledby="app-solutions-heading"
      style={{ fontFamily: BODY }}
      className="w-full bg-white pb-16 pt-6 text-[#1F2C3C] sm:pb-20 sm:pt-8"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left side: compact 2-line raised selector rows */}
          <div className="lg:col-span-5">
        
            <h2
              id="app-solutions-heading"
              style={{ fontFamily: HEADING }}
              className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#1F2C3C] sm:text-4xl"
            >
              Our App Development <span className="text-[#C26445]">Solutions</span>
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#455A65] sm:text-sm">
              iOS, Android, cross-platform, web, and enterprise apps built for speed and scale.
            </p>

            <div
              className="mt-5 flex flex-col gap-2.5"
              role="tablist"
              aria-label="App development solutions"
            >
              {SOLUTIONS.map((item) => {
                const isSelected = item.id === active.id;
                const badgeFg = item.accent === AMBER ? INK : "#FFFFFF";

                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(item.id)}
                    onMouseEnter={() => setSelectedId(item.id)}
                    className={`flex w-full items-center gap-3.5 rounded-2xl border px-3.5 py-2.5 text-left transition duration-200 ${
                      isSelected
                        ? "-translate-y-0.5 border-[#1F2C3C] bg-white shadow-[0_16px_32px_-12px_rgba(31,44,60,0.26),0_4px_10px_-2px_rgba(31,44,60,0.08)]"
                        : "border-[#DCE3EA] bg-white shadow-[0_10px_22px_-12px_rgba(31,44,60,0.16),0_2px_5px_rgba(31,44,60,0.05)] hover:-translate-y-0.5 hover:border-[#C26445]/55 hover:shadow-[0_16px_30px_-12px_rgba(31,44,60,0.22)]"
                    }`}
                  >
                    <span
                      style={{ backgroundColor: item.accent, color: badgeFg }}
                      className="flex size-9 shrink-0 items-center justify-center rounded-xl shadow-xs"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span
                          style={{ fontFamily: HEADING }}
                          className="truncate text-sm font-extrabold text-[#1F2C3C]"
                        >
                          {item.title}
                        </span>
                        <span className="shrink-0 rounded-md bg-[#F4F5F7] px-2 py-0.5 text-[9px] font-extrabold tracking-wider text-[#455A65]">
                          {item.tag}
                        </span>
                      </span>
                      <span className="block truncate text-[11px] font-medium text-[#455A65]">
                        {item.subtitle}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right side: two tilted animated phones */}
          <div className="lg:col-span-7">
            <RealtimeDevicesStage active={active} />
          </div>
        </div>
      </div>
    </section>
  );
}