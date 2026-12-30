"use client";

import { useEffect, useState, type ReactNode } from "react";

const HEADING = "var(--font-manrope), Manrope, sans-serif";
const INK = "#1F2C3C";
const SLATE = "#455A65";
const RUST = "#C26445";
const AMBER = "#F2B544";

const FRAMEWORKS = [
  { name: "React Native", text: "One codebase for iOS and Android, so you launch on both sooner." },
  { name: "Flutter", text: "Custom, smooth interfaces that look consistent on every device." },
  { name: "Swift and SwiftUI", text: "Native iOS apps that make full use of Apple hardware." },
  { name: "Kotlin and Jetpack Compose", text: "Native Android apps built for a wide range of phones." },
  { name: "Next.js and PWA", text: "Web apps that load quickly and can be installed from the browser." },
];

const CSS = `
@keyframes fw-float { 50% { transform: translateY(-8px) } }
.fw-float { animation: fw-float 6s ease-in-out infinite }
@media (prefers-reduced-motion: reduce) { .fw-float { animation: none } .fw-dot { display: none } }
`;

const LINES = ["M320 272V316Q320 330 306 330H124Q110 330 110 344V392", "M320 272V420", "M320 272V316Q320 330 334 330H516Q530 330 530 344V392"];

function Phone() {
  const [time, setTime] = useState("9:41");

  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M/i, ""));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <g className="fw-float">
      <defs>
        <linearGradient id="fw-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D5DCE2" />
          <stop offset=".25" stopColor="#5C6B76" />
          <stop offset=".75" stopColor="#2B3742" />
          <stop offset="1" stopColor="#AEB9C3" />
        </linearGradient>
        <clipPath id="fw-glass">
          <rect x="256" y="16" width="128" height="260" rx="21" />
        </clipPath>
      </defs>

      {/* Side buttons, metal frame, bezel and screen */}
      <path d="M249 70v18M249 100v30M249 138v30M391 108v46" stroke="#5C6B76" strokeWidth="4" strokeLinecap="round" />
      <rect x="250" y="10" width="140" height="272" rx="27" fill="url(#fw-metal)" />
      <rect x="252.5" y="12.5" width="135" height="267" rx="24.5" fill="#05080C" />

      <g clipPath="url(#fw-glass)">
        <rect x="256" y="16" width="128" height="260" fill="#F7F4EE" />
        <rect x="256" y="16" width="128" height="86" fill={INK} />

        {/* Status bar */}
        <text x="276" y="30" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="700">{time}</text>
        <path d="M351 30v-2M354 30v-4M357 30v-6" stroke="#fff" strokeWidth="2" />
        <rect x="362" y="23" width="13" height="7" rx="2" fill="none" stroke="#fff" />
        <rect x="364" y="25" width="8" height="3" fill="#fff" />

        {/* App header */}
        <text x="268" y="60" fill="#fff" fontSize="8" opacity=".75">Good morning</text>
        <text x="268" y="76" fill="#fff" fontSize="14" fontWeight="800" style={{ fontFamily: HEADING }}>Your orders</text>
        <circle cx="362" cy="67" r="12" fill={AMBER} />
        <text x="362" y="71" textAnchor="middle" fill={INK} fontSize="11" fontWeight="800">A</text>

        {/* Delivery card */}
        <rect x="265" y="90" width="110" height="62" rx="12" fill={RUST} />
        <text x="275" y="108" fill="#fff" fontSize="8">Arriving in</text>
        <text x="275" y="127" fill="#fff" fontSize="17" fontWeight="800">12 min</text>
        <rect x="275" y="138" width="90" height="4" rx="2" fill="#fff" opacity=".35" />
        <rect x="275" y="138" width="62" height="4" rx="2" fill="#fff" />

        {/* List */}
        {[
          ["Lunch box", "Delivered", SLATE],
          ["Groceries", "Packing", AMBER],
          ["Pharmacy", "Confirmed", INK],
        ].map(([title, status, color], i) => (
          <g key={title} transform={`translate(265 ${160 + i * 29})`}>
            <rect width="110" height="25" rx="8" fill="#fff" />
            <rect x="5" y="4" width="17" height="17" rx="5" fill={color} />
            <text x="28" y="11" fill={INK} fontSize="8" fontWeight="700">{title}</text>
            <text x="28" y="20" fill={SLATE} fontSize="6.5">{status}</text>
          </g>
        ))}

        {/* Tab bar */}
        <rect x="256" y="248" width="128" height="28" fill="#fff" />
        {[284, 308, 332, 356].map((x, i) => (
          <circle key={x} cx={x} cy="258" r="4" fill={i === 0 ? RUST : "#AEB9C3"} />
        ))}
        <rect x="298" y="269" width="44" height="3" rx="1.5" fill={INK} />

        {/* Glass reflection */}
        <path d="M322 16H384V190Z" fill="#fff" opacity=".07" />
      </g>

      {/* Dynamic island with camera lens */}
      <rect x="298" y="20" width="44" height="13" rx="6.5" fill="#05080C" />
      <circle cx="334" cy="26.5" r="3" fill="#16283F" />
    </g>
  );
}

function Platform({ x, y, label, delay, children }: { x: number; y: number; label: string; delay: number; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cy="40" rx="92" ry="34" fill={INK} opacity=".1" />
      <path d="M-86 0L0 43V59L-86 16Z" fill="#D8D1C6" />
      <path d="M86 0L0 43V59L86 16Z" fill="#C9C1B4" />
      <path d="M0-43L86 0L0 43L-86 0Z" fill="#fff" />
      <g className="fw-float" style={{ animationDelay: `${delay}s` }}>{children}</g>
      <rect x="-76" y="72" width="152" height="34" rx="17" fill={INK} />
      <text y="94" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="700">{label}</text>
    </g>
  );
}

function Illustration() {
  return (
    <svg viewBox="0 0 640 540" className="h-auto w-full" role="img" aria-label="A phone connected to native, cross-platform and web development">
      <style>{CSS}</style>
      <circle cx="320" cy="230" r="215" fill="#F7F4EE" />

      {LINES.map((d, i) => (
        <g key={d}>
          <path d={d} fill="none" stroke={RUST} strokeWidth="3" opacity=".45" />
          <circle className="fw-dot" r="6" fill={AMBER}>
            <animateMotion dur="3s" begin={`${i * 0.6}s`} repeatCount="indefinite" path={d} />
          </circle>
        </g>
      ))}

      <Phone />

      <Platform x={110} y={392} label="Native" delay={-1}>
        <rect x="-52" y="-92" width="50" height="94" rx="10" fill={INK} />
        <text x="-27" y="-40" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="700">iOS</text>
        <rect x="4" y="-72" width="58" height="88" rx="10" fill="#fff" stroke={SLATE} strokeWidth="3" />
        <text x="33" y="-24" textAnchor="middle" fill={INK} fontSize="12" fontWeight="700">Android</text>
        <circle cx="-22" cy="12" r="15" fill="none" stroke={RUST} strokeWidth="10" />
        <circle cx="-22" cy="12" r="23" fill="none" stroke={RUST} strokeWidth="7" strokeDasharray="9 9" />
      </Platform>

      <Platform x={320} y={420} label="Cross-platform" delay={-3}>
        <rect x="-60" y="-84" width="104" height="82" rx="10" fill="#fff" stroke={INK} strokeWidth="3" />
        <path d="M-60-64H44" stroke={INK} strokeWidth="3" />
        <path d="M-25-48L-39-35L-25-22M9-48L23-35L9-22M-2-52L-14-18" fill="none" stroke={RUST} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M46-24L72-11L46 2L20-11Z" fill={AMBER} />
        <path d="M20-11L46 2V28L20 15Z" fill={RUST} />
        <path d="M72-11L46 2V28L72 15Z" fill="#A24F35" />
      </Platform>

      <Platform x={530} y={392} label="Web" delay={-5}>
        <rect x="-44" y="-92" width="100" height="80" rx="10" fill="#fff" stroke={INK} strokeWidth="3" />
        <path d="M-44-72H56M-30-56H40M-30-42H20" stroke={SLATE} strokeWidth="4" strokeLinecap="round" />
        <g transform="translate(-26 -10)" fill="none" stroke="#fff" strokeWidth="2.5">
          <circle r="30" fill={SLATE} stroke="none" />
          <ellipse rx="13" ry="30" />
          <path d="M-30 0H30M-26-15H26M-26 15H26" />
        </g>
      </Platform>
    </svg>
  );
}

export default function AppFrameworksSection() {
  return (
    <section aria-labelledby="frameworks-heading" className="w-full bg-white pb-16 pt-6 text-[#1F2C3C] sm:pb-20 sm:pt-8">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-12">
        <div className="order-2 lg:order-1">
          <Illustration />
        </div>

        <div className="order-1 lg:order-2">
          <h2 id="frameworks-heading" style={{ fontFamily: HEADING }} className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            The right framework gets your app to market sooner
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#455A65]">
            Your budget, timeline and users should decide the technology. We build native, cross-platform and web apps, and recommend the one that fits your goals, so you pay for what your product needs.
          </p>

          <ul className="mt-6 space-y-4">
            {FRAMEWORKS.map((f) => (
              <li key={f.name} className="flex gap-3">
                <svg viewBox="0 0 24 24" className="mt-0.5 size-6 shrink-0" aria-hidden="true">
                  <circle cx="12" cy="12" r="12" fill={RUST} />
                  <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p className="text-[15px] leading-relaxed">
                  <strong style={{ fontFamily: HEADING }} className="font-extrabold">{f.name}.</strong>{" "}
                  <span className="text-[#455A65]">{f.text}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}