"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const NAVY = "#1F2C3C";
const CLAY = "#C26445";
const GOLD = "#F2B544";
const SLATE = "#455A65";
const FONT: CSSProperties = { fontFamily: "var(--font-manrope), Manrope, sans-serif" };

type Pillar = {
  id: string;
  label: string;
  headline: string;
  detail: string;
  metric: string;
  accent: string;
  rows: string[];
};

// First five render on the left, last five on the right.
const PILLARS: Pillar[] = [
  { id: "intuitive-ui", label: "Intuitive UI", headline: "Zero-learning-curve screens", detail: "Familiar thumb zones, crisp hierarchy and predictable tap targets so users orient on the first screen.", metric: "1-tap primary flow", accent: CLAY, rows: ["Home", "Search", "Checkout"] },
  { id: "speed", label: "Speed and Responsiveness", headline: "60/120fps native motion", detail: "Optimistic UI, edge caching and light bundles keep interactions instant, even on spotty mobile data.", metric: "< 100ms input lag", accent: GOLD, rows: ["Tap", "Render", "Sync"] },
  { id: "innovative", label: "Innovative Features", headline: "Purpose-built utilities", detail: "Live widgets, deep links, offline queues and smart actions built around how your customers work.", metric: "Offline-ready", accent: CLAY, rows: ["Live widget added", "Deep link opened", "Saved offline"] },
  { id: "ai", label: "AI Feature Integration", headline: "Contextual assistance", detail: "Guided search, summaries and copilots placed where they save steps.", metric: "Actionable prompts", accent: SLATE, rows: ["Summarise my week", "3 tasks done, 1 due today", "Remind me at 5pm"] },
  { id: "marketing", label: "Strategic Marketing and Community", headline: "Built-in referral loops", detail: "Shareable cards, creator cohorts and clean invite attribution that grow organic installs.", metric: "Cohort tracked", accent: CLAY, rows: ["Invite sent", "Friend joined", "Reward unlocked"] },
  { id: "engaging-ux", label: "Engaging UX", headline: "Momentum from open to action", detail: "Micro-interactions, progress cues and calm empty states turn first trials into habits.", metric: "Guided onboarding", accent: GOLD, rows: ["Create profile", "Pick interests", "First action"] },
  { id: "needs", label: "Understanding User Needs", headline: "Jobs-to-be-done structure", detail: "Navigation follows real tasks and real constraints, not internal org charts.", metric: "Task-first IA", accent: CLAY, rows: ["Book a visit", "Track an order", "Get help"] },
  { id: "personalisation", label: "Personalised Experience", headline: "Adaptive feeds and defaults", detail: "Remembered preferences, recent items and regional rules without overreach.", metric: "Smart defaults", accent: SLATE, rows: ["Picked for you", "Recently viewed", "Your region"] },
  { id: "trust", label: "Building Trust with Privacy and Security", headline: "Transparent permissions", detail: "Biometric sign-in, tokenised sessions and plain-English consent that protect retention.", metric: "Zero-trust auth", accent: CLAY, rows: ["Face ID on", "Location: while using", "Data encrypted"] },
  { id: "feedback", label: "Embracing User Feedback and Updates", headline: "Continuous release cadence", detail: "In-app signals, staged rollouts and crash telemetry let you improve without breaking trust.", metric: "Staged OTA", accent: GOLD, rows: ["Feedback received", "Fix in testing", "Update rolling out"] },
];

const CSS = `
@keyframes gm-in { from { opacity: 0; transform: translateX(var(--from, 0)) translateY(12px) } to { opacity: 1; transform: none } }
@keyframes gm-pop { from { opacity: 0; transform: translateY(10px) scale(.96) } to { opacity: 1; transform: none } }
@keyframes gm-float { 50% { transform: translateY(-8px) } }
@keyframes gm-fill { from { transform: scaleX(0) } to { transform: scaleX(1) } }
@keyframes gm-ring { from { opacity: .6; transform: scale(.8) } to { opacity: 0; transform: scale(1.6) } }
.gm-hide { opacity: 0 }
.gm-in { animation: gm-in .6s cubic-bezier(.2,.8,.2,1) both }
.gm-pop { animation: gm-pop .45s cubic-bezier(.2,.8,.2,1) both }
.gm-float { animation: gm-float 6s ease-in-out infinite }
.gm-fill { transform-origin: left; animation: gm-fill .9s ease-out both }
.gm-timer { transform-origin: left; animation: gm-fill 4.5s linear both }
.gm-ring { animation: gm-ring 1.8s ease-out infinite }
@media (prefers-reduced-motion: reduce) {
  .gm-hide { opacity: 1 }
  .gm-in, .gm-pop, .gm-float, .gm-fill, .gm-timer, .gm-ring { animation: none }
}
`;

function Screen({ p }: { p: Pillar }) {
  const delay = (i: number): CSSProperties => ({ animationDelay: `${i * 120}ms` });

  if (p.id === "speed") {
    return (
      <div className="space-y-3 rounded-2xl bg-[#F4F6F8] p-3">
        {p.rows.map((r, i) => (
          <div key={r}>
            <p className="mb-1 text-[11px] font-semibold">{r}</p>
            <div className="h-2 overflow-hidden rounded-full bg-white">
              <div className="gm-fill h-full rounded-full" style={{ width: `${55 + i * 20}%`, backgroundColor: [GOLD, CLAY, NAVY][i], ...delay(i) }} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (p.id === "ai") {
    return (
      <div className="flex flex-col gap-2">
        {p.rows.map((r, i) => (
          <p
            key={r}
            className={`gm-pop max-w-[85%] rounded-2xl px-3 py-2 text-[11px] font-medium ${
              i === 1 ? "self-start bg-[#F4F6F8]" : "self-end bg-[#1F2C3C] text-white"
            }`}
            style={delay(i * 3)}
          >
            {r}
          </p>
        ))}
      </div>
    );
  }

  return (
    <ul className="space-y-2">
      {p.id === "trust" && (
        <li className="relative mx-auto mb-3 flex size-12 items-center justify-center">
          <span className="gm-ring absolute inset-0 rounded-full border-2 border-[#C26445]" />
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke={CLAY} strokeWidth="1.8" strokeLinecap="round">
            <path d="M5 11a7 7 0 0 1 14 0v2M8.5 18c.5-1.5.5-3 .5-7a3 3 0 0 1 6 0c0 4 0 6-1 9M12 11c0 5-.5 7-2 9" />
          </svg>
        </li>
      )}
      {p.rows.map((r, i) => (
        <li key={r} className="gm-pop flex items-center gap-2.5 rounded-xl border border-[#E6EBF0] bg-white p-2 shadow-sm" style={delay(i)}>
          <span className="size-7 shrink-0 rounded-lg" style={{ backgroundColor: [CLAY, SLATE, GOLD][i] }} />
          <span className="text-[11px] font-semibold">{r}</span>
        </li>
      ))}
    </ul>
  );
}

export default function WhatMakesAppGreatSection() {
  const [selectedId, setSelectedId] = useState(PILLARS[0].id);
  const [rating, setRating] = useState<"up" | "down" | null>("up");
  const [stars, setStars] = useState(5);
  const [time, setTime] = useState("9:41");
  const [seen, setSeen] = useState(false);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);

  const index = Math.max(0, PILLARS.findIndex((p) => p.id === selectedId));
  const active = PILLARS[index];

  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M/i, ""));
    tick();
    const id = window.setInterval(tick, 1000);
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold: 0.05 },
    );
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, []);

  const select = (id: string) => {
    setSelectedId(id);
    if (window.innerWidth < 1024) phoneRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  const renderColumn = (items: Pillar[], side: "left" | "right") => (
    <ul className={`space-y-3 ${side === "left" ? "lg:order-1" : "lg:order-3"}`}>
      {items.map((item, i) => {
        const selected = item.id === active.id;
        const mirror = side === "left" ? "lg:flex-row-reverse lg:text-right" : "";
        return (
          <li
            key={item.id}
            className={seen ? "gm-in" : "gm-hide"}
            style={{ "--from": side === "left" ? "-28px" : "28px", animationDelay: `${i * 90}ms` } as CSSProperties}
          >
            <button
              type="button"
              aria-pressed={selected}
              onClick={() => select(item.id)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setSelectedId(item.id)}
              className={`relative flex w-full items-center gap-3.5 overflow-hidden rounded-2xl border px-4 py-3 text-left transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C26445] ${mirror} ${
                selected
                  ? "border-[#1F2C3C] bg-[#1F2C3C] text-white shadow-[0_16px_30px_-14px_rgba(31,44,60,0.55)]"
                  : "border-[#DCE3EA] bg-white hover:-translate-y-0.5 hover:border-[#C26445]/50"
              }`}
            >
              <span
                aria-hidden="true"
                className="flex size-7 shrink-0 items-center justify-center rounded-full"
                style={{ backgroundColor: selected ? item.accent : `${item.accent}24`, color: selected ? NAVY : item.accent }}
              >
                <svg viewBox="0 0 20 20" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4.5 10.5l3.5 3.5 7.5-8" />
                </svg>
              </span>
              <span className="min-w-0 flex-1">
                <span style={FONT} className="block text-sm font-bold sm:text-[15px]">{item.label}</span>
                <span className={`mt-0.5 block text-xs ${selected ? "text-white/70" : "text-[#455A65]"}`}>{item.metric}</span>
              </span>
              {selected && (
                <span
                  aria-hidden="true"
                  className="gm-timer absolute inset-x-0 bottom-0 h-[3px] bg-[#F2B544]"
                  style={{ animationPlayState: paused || !inView ? "paused" : "running" }}
                  onAnimationEnd={() => setSelectedId(PILLARS[(index + 1) % PILLARS.length].id)}
                />
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section ref={sectionRef} aria-labelledby="great-app-heading" className="w-full overflow-hidden bg-white py-16 text-[#1F2C3C] sm:py-24">
      <style>{CSS}</style>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto w-fit rounded-2xl bg-[#1F2C3C] px-7 py-5 text-center shadow-[0_18px_38px_-14px_rgba(31,44,60,0.45)] sm:px-10">
          <h2 id="great-app-heading" style={FONT} className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            <span className="block text-sm font-semibold text-white/85 sm:text-base">What Makes a</span>
            Great App <span className="text-[#F2B544]">GREAT?</span>
          </h2>
        </div>

        <div
          className="mt-12 grid items-center gap-8 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_300px_minmax(0,1fr)] lg:gap-6 xl:gap-12"
          onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {/* Phone */}
          <div ref={phoneRef} className="relative mx-auto w-full max-w-[300px] md:col-span-2 lg:order-2 lg:col-span-1">
            <div aria-hidden="true" className="absolute inset-6 rounded-full blur-3xl transition-colors duration-700" style={{ backgroundColor: `${active.accent}55` }} />
            <div className="gm-float relative">
              {/* Side buttons */}
              <span className="absolute -left-[3px] top-24 h-8 w-1 rounded-l bg-[#455A65]" />
              <span className="absolute -left-[3px] top-36 h-14 w-1 rounded-l bg-[#455A65]" />
              <span className="absolute -right-[3px] top-32 h-20 w-1 rounded-r bg-[#455A65]" />

              <div className="rounded-[50px] bg-gradient-to-br from-[#8A9AA5] via-[#1F2C3C] to-[#455A65] p-[3px] shadow-[0_40px_70px_-25px_rgba(31,44,60,0.6)]">
                <div className="rounded-[47px] bg-[#0E1621] p-[9px]">
                  <div className="relative flex h-[600px] flex-col overflow-hidden rounded-[39px] bg-white">
                    {/* Status bar and island */}
                    <div className="flex items-center justify-between px-6 pt-3.5 text-[12px] font-bold">
                      <span className="w-12 tabular-nums">{time}</span>
                      <span className="absolute left-1/2 top-2.5 h-6 w-[86px] -translate-x-1/2 rounded-full bg-[#0E1621]" />
                      <svg viewBox="0 0 42 12" className="h-3 w-[42px]" fill={NAVY}>
                        <path d="M0 8h2v4H0zM4 6h2v6H4zM8 3h2v9H8zM12 0h2v12h-2z" />
                        <rect x="20" y="1" width="18" height="10" rx="3" fill="none" stroke={NAVY} />
                        <rect x="22" y="3" width="12" height="6" rx="1.5" />
                        <rect x="39" y="4" width="2" height="4" rx="1" />
                      </svg>
                    </div>

                    <div key={active.id} className="flex-1 px-4 pt-7" aria-live={paused ? "polite" : "off"}>
                      <p className="gm-pop text-[11px] font-bold text-[#C26445]">{active.metric}</p>
                      <h3 style={FONT} className="gm-pop mt-1 text-lg font-extrabold leading-tight">{active.headline}</h3>
                      <p className="gm-pop mb-4 mt-1.5 text-[11px] leading-relaxed text-[#455A65]">{active.detail}</p>
                      <Screen p={active} />
                    </div>

                    {/* Feedback dock */}
                    <div className="mx-3 flex items-center justify-between rounded-2xl bg-[#1F2C3C] p-2">
                      <div className="flex gap-1.5">
                        {(["up", "down"] as const).map((v) => (
                          <button
                            key={v}
                            type="button"
                            aria-label={v === "up" ? "Thumbs up" : "Thumbs down"}
                            aria-pressed={rating === v}
                            onClick={() => setRating(v)}
                            className={`flex size-9 items-center justify-center rounded-xl transition active:scale-90 ${
                              rating === v ? "bg-[#C26445] text-white" : "bg-white/10 text-white/70"
                            }`}
                          >
                            <svg viewBox="0 0 24 24" className={`size-4 ${v === "down" ? "rotate-180" : ""}`} fill="currentColor">
                              <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3v11zm2-11V9a5 5 0 0 1 5-5l1 4h5a2 2 0 0 1 2 2l-1.5 9a2 2 0 0 1-2 1.7H9V11z" />
                            </svg>
                          </button>
                        ))}
                      </div>
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button key={n} type="button" aria-label={`Rate ${n} stars`} onClick={() => setStars(n)} className="p-0.5 transition hover:scale-125 active:scale-90">
                            <svg viewBox="0 0 20 20" className="size-4 transition-colors" fill={n <= stars ? GOLD : SLATE}>
                              <path d="M10 1.8l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.4l-4.94 2.6.94-5.5-4-3.9 5.53-.8L10 1.8z" />
                            </svg>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Home indicator */}
                    <span className="mx-auto mb-2 mt-3 h-1 w-28 shrink-0 rounded-full bg-[#1F2C3C]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {renderColumn(PILLARS.slice(0, 5), "left")}
          {renderColumn(PILLARS.slice(5), "right")}
        </div>
      </div>
    </section>
  );
}