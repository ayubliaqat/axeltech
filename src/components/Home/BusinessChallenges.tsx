"use client";

import { useEffect, useId, useRef, useState } from "react";

const challenges = [
  "Customers can't find you",
  "Your website doesn't earn trust",
  "Marketing that doesn't convert",
  "Growth that has stalled",
];

/* What the robot says while pointing at each card */
const SPEECH = [
  ["We make this", "all possible!"],
  ["No website?", "We build it."],
  ["No clients?", "We bring them."],
  ["Stalled site?", "We restart it."],
  ["We are here", "for you!"],
];

/* One 24s storyboard: type -> point card 1 -> 2 -> 3 -> reply -> type */
const PH = [[0, 8], [8, 26], [26, 44], [44, 62], [62, 80], [80, 100]];
const kf = (name: string, vals: string[]) =>
  `@keyframes ${name} { ${vals
    .map((v, i) => `${i === 0 ? 0 : PH[i][0] + 3}%,${PH[i][1]}% { ${v} }`)
    .join(" ")} }`;
const LEN = [150, 118, 122, 126, 128, 150];
const hl = (i: number) =>
  kf(`bcHl${i}`, PH.map((_, p) => p === i
    ? "transform: scale(1.1); filter: drop-shadow(0 0 7px rgba(242,181,68,.95));"
    : "transform: scale(1); filter: none;"));
const sp = (k: number) =>
  kf(`bcSp${k}`, PH.map((_, p) => `opacity: ${(k === 0 ? p === 0 || p === 5 : p === k) ? 1 : 0};`));
const ANIM = [
  kf("bcArm", [61, -70, -39, -29, -20, 61].map((a) => `transform: rotate(${a}deg);`)),
  kf("bcLen", LEN.map((l) => `transform: scaleX(${(l / 70).toFixed(3)});`)),
  kf("bcHand", LEN.map((l) => `transform: translateX(${l - 70}px);`)),
  kf("bcHeadT", [6, -6, -4, -3, -2, 6].map((a) => `transform: rotate(${a}deg);`)),
  kf("bcKeys", [1, 0, 0, 0, 0, 1].map((o) => `opacity: ${o};`)),
  hl(1), hl(2), hl(3), hl(4), sp(0), sp(1), sp(2), sp(3), sp(4),
].join("\n");

/* Incoming "customer" messages: white chat cards with a tail */
const messages = [
  { x: 230, y: 10, w: 120, text: "No website?", d: "0s" },
  { x: 350, y: 46, w: 128, text: "No clients?", d: "-1.2s" },
  { x: 360, y: 92, w: 120, text: "Stalled site?", d: "-2.4s" },
];

const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

export default function BusinessChallenges() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const uid = useId().replace(/:/g, "");
  const id = (n: string) => `bc-${n}-${uid}`;
  const u = (n: string) => `url(#${id(n)})`;

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      const f = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(f);
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="business-challenges"
      aria-labelledby="business-challenges-heading"
      className={`bc-section relative isolate w-full overflow-hidden border-t border-slate/15 bg-white py-12 text-navy sm:py-16 ${
        inView ? "bc-in" : ""
      }`}
    >
      <style>{`
        @keyframes bcFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        @keyframes bcHover { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
        @keyframes bcTalk { 0%,100% { transform: scaleY(0.25); } 50% { transform: scaleY(1); } }
        @keyframes bcWave { 0% { opacity: 0; transform: translateX(-4px); } 40% { opacity: 0.9; } 100% { opacity: 0; transform: translateX(6px); } }
        @keyframes bcDots { 0%,80%,100% { opacity: 0.25; } 40% { opacity: 1; } }
        @keyframes bcBlink { 0%,92%,100% { transform: scaleY(1); } 96% { transform: scaleY(0.1); } }
        @keyframes bcScan { 0% { transform: translateY(0); opacity: 0; } 15%,85% { opacity: 0.5; } 100% { transform: translateY(92px); opacity: 0; } }
        @keyframes bcType { from { opacity: 0; transform: translateX(-6px); } to { opacity: 1; transform: none; } }
        @keyframes bcDraw { from { stroke-dashoffset: 140; } to { stroke-dashoffset: 0; } }
        @keyframes bcPing { 0% { transform: scale(1); opacity: .5; } 100% { transform: scale(2.4); opacity: 0; } }

        .bc-reveal { opacity: 0; transform: translateY(18px); transition: opacity .7s cubic-bezier(.22,1,.36,1), transform .7s cubic-bezier(.22,1,.36,1); transition-delay: var(--d,0s); }
        .bc-reveal-left { opacity: 0; transform: translateX(-28px); transition: opacity .9s cubic-bezier(.22,1,.36,1), transform .9s cubic-bezier(.22,1,.36,1); transition-delay: var(--d,0s); }
        .bc-in .bc-reveal, .bc-in .bc-reveal-left { opacity: 1; transform: none; }

        .bc-el { transform-box: fill-box; transform-origin: center; }
        .bc-hover { animation: bcHover 4.6s ease-in-out infinite; }
        .bc-float { animation: bcFloat 4.4s ease-in-out infinite; }
        .bc-talk { transform-box: fill-box; transform-origin: 50% 50%; animation: bcTalk .55s ease-in-out infinite; }
        .bc-wave { animation: bcWave 1.6s ease-out infinite; }
        .bc-dot3 { animation: bcDots 1.2s ease-in-out infinite; }
        .bc-eye { transform-box: fill-box; transform-origin: center; animation: bcBlink 5s ease-in-out infinite; }
        .bc-scan { animation: bcScan 3.4s ease-in-out infinite; }
        .bc-msg { opacity: 0; }
        .bc-in .bc-msg { animation: bcType .6s ease-out forwards; animation-delay: var(--d,0s); }
        .bc-line { stroke-dasharray: 140; stroke-dashoffset: 140; }
        .bc-in .bc-line { animation: bcDraw 1.4s ease-out 1.8s forwards; }

        .bc-item { transition: transform .3s cubic-bezier(.22,1,.36,1); }
        .bc-item:hover { transform: translateX(6px); }
        .bc-dot { position: relative; }
        .bc-dot::after { content: ""; position: absolute; inset: 0; border-radius: 9999px; background: inherit; animation: bcPing 2.4s ease-out infinite; }

        ${ANIM}
        .bc-arm { transform-box: view-box; transform-origin: 218px 218px; animation: bcArm 24s ease-in-out infinite; }
        .bc-len { transform-box: view-box; transform-origin: 218px 218px; animation: bcLen 24s ease-in-out infinite; }
        .bc-hand { animation: bcHand 24s ease-in-out infinite; }
        .bc-headm { transform-box: view-box; transform-origin: 170px 172px; animation: bcHeadT 24s ease-in-out infinite; }
        .bc-hl { transform-box: fill-box; transform-origin: center; }
        .bc-hl1 { animation: bcHl1 24s ease-in-out infinite; }
        .bc-hl2 { animation: bcHl2 24s ease-in-out infinite; }
        .bc-hl3 { animation: bcHl3 24s ease-in-out infinite; }
        .bc-hl4 { animation: bcHl4 24s ease-in-out infinite; }
        .bc-sp { opacity: 0; }
        .bc-sp0 { animation: bcSp0 24s ease-in-out infinite; }
        .bc-sp1 { animation: bcSp1 24s ease-in-out infinite; }
        .bc-sp2 { animation: bcSp2 24s ease-in-out infinite; }
        .bc-sp3 { animation: bcSp3 24s ease-in-out infinite; }
        .bc-sp4 { animation: bcSp4 24s ease-in-out infinite; }
        .bc-keys { animation: bcKeys 24s ease-in-out infinite; }
        .bc-key { opacity: 0; animation: bcKey .5s steps(1) infinite; }
        @keyframes bcKey { 0%,100% { opacity: 0; } 50% { opacity: 1; } }

        @media (prefers-reduced-motion: reduce) {
          .bc-reveal, .bc-reveal-left { opacity: 1 !important; transform: none !important; transition: none !important; }
          .bc-arm, .bc-len, .bc-hand, .bc-headm, .bc-hl, .bc-keys, .bc-key, .bc-hover, .bc-float, .bc-talk, .bc-wave, .bc-dot3, .bc-eye, .bc-scan, .bc-dot::after { animation: none !important; }
          .bc-msg { opacity: 1 !important; animation: none !important; }
          .bc-line { stroke-dashoffset: 0 !important; animation: none !important; }
          .bc-sp { animation: none !important; } .bc-sp0 { opacity: 1 !important; } .bc-keys { opacity: 0 !important; }
          .bc-item, .bc-item:hover { transition: none !important; transform: none !important; }
        }
      `}</style>

      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12 xl:px-16">
        {/* LEFT: scene */}
        <div
          className="bc-reveal-left relative mx-auto w-full max-w-[580px] lg:col-span-6"
          style={{ ["--d" as string]: "0.15s" }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[86%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-[44%] bg-[#f4e8e6]"
          />
          <svg
            viewBox="0 0 500 420"
            className="block h-auto w-full"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="A friendly AI robot speaking 'We make this all possible' beside a laptop showing business growth, with customer chat messages asking about websites and clients"
          >
            <defs>
              <linearGradient id={id("body")} x1="0.1" y1="0" x2="0.9" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="45%" stopColor="#eef2f7" />
                <stop offset="80%" stopColor="#c7d1de" />
                <stop offset="100%" stopColor="#8d9bad" />
              </linearGradient>
              <linearGradient id={id("dark")} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#455A65" />
                <stop offset="50%" stopColor="#2B424F" />
                <stop offset="100%" stopColor="#16222E" />
              </linearGradient>
              <linearGradient id={id("screen")} x1="0" y1="0" x2="0.6" y2="1">
                <stop offset="0%" stopColor="#26394c" />
                <stop offset="60%" stopColor="#1F2F40" />
                <stop offset="100%" stopColor="#15212d" />
              </linearGradient>
              <linearGradient id={id("alu")} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f4f7fa" />
                <stop offset="60%" stopColor="#c7d1de" />
                <stop offset="100%" stopColor="#8d9bad" />
              </linearGradient>
              <linearGradient id={id("gold")} x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#C26445" />
                <stop offset="50%" stopColor="#F2B544" />
                <stop offset="100%" stopColor="#FFE7A8" />
              </linearGradient>
              <radialGradient id={id("core")} cx="0.45" cy="0.4" r="0.6">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="35%" stopColor="#FFE7A8" />
                <stop offset="75%" stopColor="#F2B544" />
                <stop offset="100%" stopColor="#C26445" />
              </radialGradient>
              <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#F2B544" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#F2B544" stopOpacity="0" />
              </radialGradient>
              <filter id={id("blur")} x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="5" />
              </filter>
            </defs>

            <circle cx="250" cy="215" r="200" fill={u("glow")} />

            {/* ---------- Robot speech bubble ---------- */}
            <g className="bc-el bc-float">
              <rect x="8" y="18" width="150" height="50" rx="16" fill="#fff" stroke="#2B424F" strokeOpacity=".22" strokeWidth="1.6" />
              <path d="M120 67 L136 67 L142 84 Z" fill="#fff" stroke="#2B424F" strokeOpacity=".22" strokeWidth="1.6" strokeLinejoin="round" />
              <rect x="119" y="65.5" width="18" height="3" fill="#fff" />
              {SPEECH.map((t, k) => (
                <g key={k} className={`bc-sp bc-sp${k}`}>
                  <text x="83" y="39" fontSize="11" fontWeight="800" fill="#1F2F40" textAnchor="middle" fontFamily="inherit">{t[0]}</text>
                  <text x="83" y="55" fontSize="11.5" fontWeight="800" fill="#C26445" textAnchor="middle" fontFamily="inherit">{t[1]}</text>
                </g>
              ))}
            </g>

            {/* sound waves from the robot's mouth side */}
            {[0, 1, 2].map((i) => (
              <path
                key={i}
                className="bc-wave"
                d={`M${156 - i * 0} ${150 - 12 - i * 4} Q${146 - i * 6} 150 ${156} ${150 + 12 + i * 4}`}
                transform={`translate(${-i * 8} 0)`}
                fill="none"
                stroke="#C26445"
                strokeWidth="2.2"
                strokeLinecap="round"
                style={{ animationDelay: `${i * 0.35}s` }}
              />
            ))}

            {/* ---------- ROBOT ---------- */}
            <g className="bc-el bc-hover">
              {/* ground glow */}
              <ellipse cx="170" cy="396" rx="70" ry="8" fill="#1F2F40" opacity=".18" />

              {/* back arm (left, relaxed) */}
              <path d="M126 222 Q104 262 122 298" fill="none" stroke="#7d8d9f" strokeWidth="22" strokeLinecap="round" />
              <path d="M126 222 Q104 262 122 298" fill="none" stroke={u("body")} strokeWidth="18" strokeLinecap="round" />
              <circle cx="124" cy="302" r="11" fill={u("dark")} />

              {/* legs + feet */}
              {[-1, 1].map((d) => {
                const cx = 170 + d * 17;
                return (
                  <g key={d}>
                    {/* thigh */}
                    <rect x={cx - 11} y="300" width="22" height="42" rx="11" fill={u("body")} stroke="#7d8d9f" strokeWidth="1.5" />
                    <rect x={cx - 7} y="304" width="4" height="30" rx="2" fill="#fff" opacity=".7" />
                    {/* knee */}
                    <circle cx={cx} cy="342" r="9" fill={u("dark")} />
                    <circle cx={cx} cy="342" r="3" fill="#F2B544" opacity=".85" />
                    {/* shin */}
                    <rect x={cx - 10} y="346" width="20" height="30" rx="9" fill={u("body")} stroke="#7d8d9f" strokeWidth="1.5" />
                    <path d={`M${cx - 6} 352 V370`} stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
                    {/* ankle + foot */}
                    <rect x={cx - 8} y="372" width="16" height="8" rx="4" fill={u("dark")} />
                    <path
                      d={`M${cx - 13} 392 L${cx - 13} 382 Q${cx - 13} 376 ${cx - 6} 376 L${cx + 6} 376 Q${cx + 12} 376 ${cx + 20} 384 Q${cx + 24} 392 ${cx + 16} 392 Z`}
                      fill={u("dark")}
                      stroke="#16222E"
                      strokeWidth="1.4"
                      strokeLinejoin="round"
                    />
                    <path d={`M${cx - 11} 388 H${cx + 18}`} stroke="#F2B544" strokeOpacity=".75" strokeWidth="1.6" strokeLinecap="round" />
                  </g>
                );
              })}
              {/* pelvis */}
              <rect x="140" y="292" width="60" height="18" rx="9" fill={u("dark")} stroke="#16222E" strokeWidth="1.2" />

              {/* torso */}
              <path d="M122 214 C122 188 218 188 218 214 L212 296 C208 312 132 312 128 296 Z" fill={u("body")} stroke="#7d8d9f" strokeWidth="1.6" />
              <path d="M132 210 C136 198 150 196 156 196" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity=".85" />
              <rect x="142" y="222" width="56" height="44" rx="16" fill="#15212d" stroke="#F2B544" strokeOpacity=".55" strokeWidth="1.4" />
              <circle cx="170" cy="244" r="12" fill={u("core")} />
              <circle cx="170" cy="244" r="4" fill="#fff" opacity=".9" />
              <path d="M146 280 H194" stroke="#7d8d9f" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M152 288 H188" stroke="#F2B544" strokeOpacity=".7" strokeWidth="1.6" strokeLinecap="round" />

              {/* shoulders */}
              <circle cx="122" cy="218" r="16" fill={u("body")} stroke="#7d8d9f" strokeWidth="1.6" />
              <circle cx="218" cy="218" r="16" fill={u("body")} stroke="#7d8d9f" strokeWidth="1.6" />

              {/* pointing / typing arm (stretches and rotates on a storyboard) */}
              <g className="bc-arm">
                <g className="bc-len">
                  <rect x="218" y="209" width="70" height="18" rx="9" fill={u("body")} stroke="#7d8d9f" strokeWidth="1.5" />
                  <rect x="224" y="212" width="52" height="3" rx="1.5" fill="#fff" opacity=".8" />
                </g>
                <g className="bc-hand">
                  <rect x="292" y="215" width="16" height="6" rx="3" fill={u("dark")} />
                  <circle cx="288" cy="218" r="10" fill={u("dark")} />
                  <circle cx="288" cy="218" r="3.5" fill="#F2B544" />
                </g>
              </g>

              \1
              <rect x="158" y="170" width="24" height="26" rx="8" fill={u("dark")} />
              <rect x="158" y="170" width="24" height="7" fill="#0f172a" opacity=".3" />

              {/* head */}
              <g className="bc-headm">
                <line x1="170" y1="86" x2="170" y2="70" stroke="#1F2F40" strokeWidth="3" strokeLinecap="round" />
                <circle cx="170" cy="65" r="6" fill={u("core")} />
                {/* ear pods */}
                <rect x="124" y="118" width="14" height="38" rx="7" fill={u("dark")} />
                <rect x="202" y="118" width="14" height="38" rx="7" fill={u("dark")} />
                <rect x="127" y="130" width="8" height="14" rx="4" fill="#F2B544" />
                <rect x="205" y="130" width="8" height="14" rx="4" fill="#F2B544" />
                {/* shell */}
                <rect x="132" y="86" width="76" height="86" rx="34" fill={u("body")} stroke="#7d8d9f" strokeWidth="1.6" />
                <path d="M142 104 C152 90 188 90 198 104" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" opacity=".9" />
                {/* visor */}
                <rect x="141" y="104" width="58" height="42" rx="20" fill="#15212d" stroke="#F2B544" strokeOpacity=".7" strokeWidth="1.5" />
                <path d="M148 110 L164 140" stroke="#fff" strokeOpacity=".12" strokeWidth="4" strokeLinecap="round" />
                {/* eyes */}
                <g filter={u("blur")} opacity=".8">
                  <circle cx="157" cy="124" r="7" fill="#F2B544" />
                  <circle cx="183" cy="124" r="7" fill="#F2B544" />
                </g>
                <circle className="bc-eye" cx="157" cy="124" r="6" fill="#FFE7A8" />
                <circle className="bc-eye" cx="183" cy="124" r="6" fill="#FFE7A8" />
                <circle cx="155.5" cy="122.5" r="1.8" fill="#fff" />
                <circle cx="181.5" cy="122.5" r="1.8" fill="#fff" />
                {/* cheeks */}
                <circle cx="148" cy="136" r="2.6" fill="#C26445" opacity=".7" />
                <circle cx="192" cy="136" r="2.6" fill="#C26445" opacity=".7" />
                {/* speaking mouth */}
                <rect x="144" y="150" width="52" height="14" rx="7" fill="#15212d" />
                {[154, 162, 170, 178, 186].map((x, i) => (
                  <rect
                    key={x}
                    className="bc-talk"
                    x={x - 1.5}
                    y="152"
                    width="3"
                    height="10"
                    rx="1.5"
                    fill="#FFE7A8"
                    style={{ animationDelay: `${i * 0.09}s` }}
                  />
                ))}
              </g>
            </g>

            {/* ---------- Customer chat cards ---------- */}
            {messages.map((m, i) => (
              <g key={m.text} className="bc-msg" style={{ ["--d" as string]: `${0.5 + i * 0.3}s` }}>
                <g className={`bc-hl bc-hl${i + 1}`}>
                <g className="bc-el bc-float" style={{ animationDelay: m.d }}>
                  <rect x={m.x} y={m.y} width={m.w} height="30" rx="13" fill="#fff" stroke="#C26445" strokeOpacity=".5" strokeWidth="1.5" />
                  <path d={`M${m.x + 12} ${m.y + 29} L${m.x + 8} ${m.y + 39} L${m.x + 24} ${m.y + 29} Z`} fill="#fff" stroke="#C26445" strokeOpacity=".5" strokeWidth="1.5" strokeLinejoin="round" />
                  <rect x={m.x + 9} y={m.y + 27.5} width="16" height="3" fill="#fff" />
                  <circle cx={m.x + 16} cy={m.y + 15} r="4" fill="#D98243" />
                  <text x={m.x + 27} y={m.y + 19.5} fontSize="11" fontWeight="700" fill="#1F2F40" fontFamily="inherit">{m.text}</text>
                </g>
                </g>
              </g>
            ))}
            {/* typing indicator */}
            <g className="bc-msg" style={{ ["--d" as string]: "1.5s" }}>
              <rect x="430" y="134" width="46" height="24" rx="12" fill="#fff" stroke="#C26445" strokeOpacity=".5" strokeWidth="1.5" />
              {[444, 453, 462].map((x, i) => (
                <circle key={x} className="bc-dot3" cx={x} cy="146" r="2.6" fill="#C26445" style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </g>
            {/* reply card from the robot */}
            <g className="bc-msg" style={{ ["--d" as string]: "2s" }}>
              <g className="bc-hl bc-hl4">
                <g className="bc-el bc-float" style={{ animationDelay: "-0.6s" }}>
                <rect x="268" y="162" width="124" height="32" rx="14" fill={u("dark")} stroke="#F2B544" strokeOpacity=".8" strokeWidth="1.5" />
                <path d="M278 193 L270 205 L292 193 Z" fill="#1F2F40" stroke="#F2B544" strokeOpacity=".8" strokeWidth="1.5" strokeLinejoin="round" />
                <rect x="277" y="191.5" width="17" height="3" fill="#1F2F40" />
                <text x="330" y="182" fontSize="11.5" fontWeight="800" fill="#FFE7A8" textAnchor="middle" fontFamily="inherit">We are here!</text>
              </g>
                </g>
              </g>

            {/* ---------- LAPTOP ---------- */}
            <g className="bc-el bc-float" style={{ animationDelay: "-1.8s" }}>
              <ellipse cx="368" cy="392" rx="120" ry="9" fill="#1F2F40" opacity=".2" />
              {/* lid back edge */}
              <rect x="268" y="214" width="200" height="124" rx="10" fill={u("alu")} stroke="#7d8d9f" strokeWidth="1.5" />
              {/* bezel */}
              <rect x="274" y="219" width="188" height="114" rx="7" fill="#0f1822" />
              <circle cx="368" cy="224" r="1.8" fill="#455A65" />
              {/* screen */}
              <rect x="280" y="228" width="176" height="100" rx="4" fill={u("screen")} />
              <rect x="280" y="228" width="176" height="12" rx="4" fill="#15212d" />
              <circle cx="288" cy="234" r="2" fill="#C26445" />
              <circle cx="295" cy="234" r="2" fill="#F2B544" />
              <circle cx="302" cy="234" r="2" fill="#FFE7A8" />
              <text x="450" y="237" fontSize="6.5" fontWeight="700" fill="#FFE7A8" textAnchor="end" fontFamily={MONO}>THIS IS THE WAY</text>
              <g fontSize="8" fontFamily={MONO}>
                {["Website & ranking", "SEO & AEO Optimization" ,"Ad funnels", "Lead growth"].map((t, i) => (
                  <text key={t} className="bc-msg" x="290" y={256 + i * 14} style={{ ["--d" as string]: `${1 + i * 0.25}s` }}>
                    <tspan fill="#F2B544">✓ </tspan>
                    <tspan fill="#e2e8f0">{t}</tspan>
                  </text>
                ))}
              </g>
              <line x1="290" y1="296" x2="446" y2="296" stroke="#fff" strokeOpacity=".12" />
              <text x="290" y="315" fontSize="13" fontWeight="800" fill="#FFE7A8" fontFamily="inherit">+248%</text>
              <text x="290" y="324" fontSize="6.5" fill="#cbd5e1" fontFamily="inherit">Business growth</text>
              <polyline className="bc-line" points="370,320 386,314 402,309 418,300 434,291 448,280" fill="none" stroke={u("gold")} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <polygon points="451,277 441,278 448,286" fill="#FFE7A8" />
              <rect className="bc-scan" x="281" y="241" width="174" height="2" rx="1" fill="#F2B544" />
              {/* glass reflection */}
              <path d="M280 228 L340 228 L300 328 L280 328 Z" fill="#fff" opacity=".05" />
              {/* hinge */}
              <rect x="318" y="336" width="100" height="5" rx="2.5" fill="#7d8d9f" />
              {/* base */}
              <path d="M252 342 L484 342 L498 362 Q499 368 492 368 L244 368 Q237 368 238 362 Z" fill={u("alu")} stroke="#7d8d9f" strokeWidth="1.5" strokeLinejoin="round" />
              {/* keys */}
              {[0, 1].map((r) =>
                Array.from({ length: 11 }).map((_, c) => (
                  <rect key={`${r}-${c}`} x={268 + c * 17 + r * 4} y={346 + r * 7} width="13" height="4.5" rx="1.2" fill="#7d8d9f" opacity=".5" />
                ))
              )}
              <g className="bc-keys">
                {[[0, 1], [1, 2], [0, 4], [1, 5], [0, 7], [1, 8], [0, 9], [1, 0]].map(([r, c], i) => (
                  <rect key={i} className="bc-key" x={268 + c * 17 + r * 4} y={346 + r * 7} width="13" height="4.5" rx="1.2" fill="#F2B544" style={{ animationDelay: `${(i * 0.13) % 0.5}s` }} />
                ))}
              </g>
              {/* trackpad notch */}
              <path d="M338 368 Q368 374 398 368" fill="none" stroke="#7d8d9f" strokeWidth="1.5" strokeLinecap="round" />
            </g>
          </svg>
        </div>

        {/* RIGHT: copy */}
        <div className="lg:col-span-6">
          <h2
            id="business-challenges-heading"
            className="bc-reveal text-navy"
            style={{ ["--d" as string]: "0.05s" }}
          >
            We Turn Your Business Into the First Choice
          </h2>

          <p
            className="bc-reveal mt-3 max-w-lg text-sm leading-6 text-slate"
            style={{ ["--d" as string]: "0.15s" }}
          >
            You&apos;ve built something worth buying, but a great product or
            service isn&apos;t enough on its own. Without the right digital
            approach, the right audience never sees you and visitors leave
            without becoming customers.
          </p>

          <ul className="mt-6 flex flex-col gap-3.5">
            {challenges.map((title, i) => (
              <li key={title} className="bc-reveal" style={{ ["--d" as string]: `${0.25 + i * 0.1}s` }}>
                <div className="bc-item flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="bc-dot h-2 w-2 shrink-0 rounded-full bg-burnt-orange"
                    style={{ animationDelay: `${i * 0.3}s` }}
                  />
                  <span className="text-base font-normal leading-6 text-navy sm:text-[17px]">{title}</span>
                </div>
              </li>
            ))}
          </ul>

          <p
            className="bc-reveal mt-6 text-sm font-normal text-slate"
            style={{ ["--d" as string]: "0.7s" }}
          >
            These challenges shouldn&apos;t hold your business back, and with
            the right strategy, they won&apos;t.
          </p>

          <div className="bc-reveal mt-6" style={{ ["--d" as string]: "0.85s" }}>
            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-burnt-orange px-7 py-3 text-sm font-medium text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burnt-orange sm:w-auto"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="3" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
              Book a meeting
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}