"use client";

import { useEffect, useId, useRef, useState } from "react";

const challenges = [
  {
    title: "Customers can't find you",
    subtitle: "Missing search and local demand",
    icon: "visibility" as const,
  },
  {
    title: "Your website doesn't earn trust",
    subtitle: "Weak UX and low conversion proof",
    icon: "trust" as const,
  },
  {
    title: "Marketing that doesn't convert",
    subtitle: "Unqualified clicks and ad waste",
    icon: "conversion" as const,
  },
  {
    title: "Growth that has stalled",
    subtitle: "Disconnected funnels and bottlenecks",
    icon: "growth" as const,
  },
];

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
  `@keyframes ${name} { ${vals.map((v, i) => `${i === 0 ? 0 : PH[i][0] + 3}%,${PH[i][1]}% { ${v} }`).join(" ")} }`;
const LEN = [125, 150, 190, 165, 108, 125];
const hl = (i: number) =>
  kf(`bcHl${i}`, PH.map((_, p) => (p === i ? "transform: scale(1.1); filter: drop-shadow(0 0 7px rgba(242,181,68,.95));" : "transform: scale(1); filter: none;")));
const sp = (k: number) => kf(`bcSp${k}`, PH.map((_, p) => `opacity: ${(k === 0 ? p === 0 || p === 5 : p === k) ? 1 : 0};`));
const ANIM = [
  kf("bcArm", [61, -70, -39, -29, -16, 61].map((a) => `transform: rotate(${a}deg);`)),
  kf("bcLen", LEN.map((l) => `transform: scaleX(${(l / 70).toFixed(3)});`)),
  kf("bcHand", LEN.map((l) => `transform: translateX(${l - 70}px);`)),
  kf("bcHeadT", [6, -6, -4, -3, -2, 6].map((a) => `transform: rotate(${a}deg);`)),
  kf("bcKeys", [1, 0, 0, 0, 0, 1].map((o) => `opacity: ${o};`)),
  hl(1), hl(2), hl(3), hl(4), sp(0), sp(1), sp(2), sp(3), sp(4),
].join("\n");

const messages = [
  { x: 230, y: 10, w: 120, text: "No website?", d: "0s" },
  { x: 350, y: 46, w: 128, text: "No clients?", d: "-1.2s" },
  { x: 360, y: 92, w: 120, text: "Stalled site?", d: "-2.4s" },
];

const SANS = "var(--font-inter), Inter, sans-serif";
const HEADING_FONT = "var(--font-manrope), Manrope, sans-serif";
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const LINE = "#455A65";

function ChallengeCardGraphic({ kind }: { kind: "visibility" | "trust" | "conversion" | "growth" }) {
  return (
    <div className="bc-badge-3d grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#455A65]/20 bg-[#FFFFFF]">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-6 w-6"
        fill="none"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {kind === "visibility" && (
          <>
            <circle cx="11" cy="11" r="6" stroke="#1F2C3C" />
            <path d="m20 20-3.5-3.5" stroke="#C26445" />
            <path d="M9 11h4M11 9v4" stroke="#F2B544" />
          </>
        )}
        {kind === "trust" && (
          <>
            <path d="M12 22s7-3.5 7-9V6l-7-3-7 3v7c0 5.5 7 9 7 9z" stroke="#1F2C3C" />
            <path d="m9 12 2 2 4-4" stroke="#C26445" />
          </>
        )}
        {kind === "conversion" && (
          <>
            <path d="M3 4h18l-7 8v6l-4 2v-8L3 4z" stroke="#1F2C3C" />
            <path d="M8 8h8" stroke="#F2B544" />
          </>
        )}
        {kind === "growth" && (
          <>
            <path d="M3 3v18h18" stroke="#1F2C3C" />
            <path d="m7 15 4-4 3 3 5-6" stroke="#C26445" />
            <circle cx="19" cy="8" r="1.5" fill="#F2B544" stroke="#F2B544" />
          </>
        )}
      </svg>
    </div>
  );
}

export default function BusinessChallenges() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [stageTilt, setStageTilt] = useState({ rx: 0, ry: 0, active: false });
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const uid = useId().replace(/:/g, "");
  const id = (n: string) => `bc-${n}-${uid}`;
  const u = (n: string) => `url(#${id(n)})`;
  const delay = (d: string) => ({ ["--d" as string]: d });
  const grad = (n: string, stops: string[][], x2 = "0", y2 = "1") => (
    <linearGradient id={id(n)} x1="0" y1="0" x2={x2} y2={y2}>
      {stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}
    </linearGradient>
  );

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      const f = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(f);
    }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true);
        obs.disconnect();
      }
    }, { threshold: 0.15 });
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  function handleStageMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setStageTilt({ rx: -py * 8, ry: px * 10, active: true });
  }

  function handleCardMove(e: React.MouseEvent<HTMLDivElement>, idx: number) {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform = `perspective(900px) rotateX(${(-py * 9).toFixed(2)}deg) rotateY(${(px * 10).toFixed(2)}deg) translate3d(0, -5px, 14px)`;
    setActiveCard(idx);
  }

  function handleCardLeave(e: React.MouseEvent<HTMLDivElement>) {
    e.currentTarget.style.transform = "";
    setActiveCard(null);
  }

  return (
    <section
      ref={sectionRef}
      id="business-challenges"
      aria-labelledby="business-challenges-heading"
      style={{ fontFamily: SANS }}
      className={`relative isolate w-full overflow-hidden border-t border-[#455A65]/15 bg-[#FFFFFF] py-12 text-[#1F2C3C] sm:py-16 ${inView ? "bc-in" : ""}`}
    >
      <style>{`
        @keyframes bcFloat { 50% { transform: translateY(-6px); } }
        @keyframes bcHover { 50% { transform: translateY(-2px); } }
        @keyframes bcTalk { 0%,100% { transform: scaleY(.25); } 50% { transform: scaleY(1); } }
        @keyframes bcWave { 0% { opacity: 0; } 40% { opacity: .9; } 100% { opacity: 0; } }
        @keyframes bcDots { 0%,80%,100% { opacity: .25; } 40% { opacity: 1; } }
        @keyframes bcBlink { 0%,92%,100% { transform: scaleY(1); } 96% { transform: scaleY(.1); } }
        @keyframes bcScan { 0% { transform: translateY(0); opacity: 0; } 15%,85% { opacity: .5; } 100% { transform: translateY(92px); opacity: 0; } }
        @keyframes bcType { from { opacity: 0; transform: translateX(-6px); } to { opacity: 1; transform: none; } }
        @keyframes bcDraw { to { stroke-dashoffset: 0; } }
        @keyframes bcPing { 0% { transform: scale(1); opacity: .5; } 100% { transform: scale(2.4); opacity: 0; } }
        @keyframes bcKey { 0%,100% { opacity: 0; } 50% { opacity: 1; } }

        .bc-reveal, .bc-reveal-left { opacity: 0; transform: translateY(18px); transition: opacity .7s ease, transform .7s ease; transition-delay: var(--d,0s); }
        .bc-reveal-left { transform: translateX(-28px); }
        .bc-in .bc-reveal, .bc-in .bc-reveal-left { opacity: 1; transform: none; }
        .bc-el, .bc-eye, .bc-hl, .bc-talk { transform-box: fill-box; transform-origin: center; }
        .bc-hover { animation: bcHover 4.6s ease-in-out infinite; }
        .bc-float { animation: bcFloat 4.4s ease-in-out infinite; }
        .bc-talk { animation: bcTalk .55s ease-in-out infinite; }
        .bc-wave { animation: bcWave 1.6s ease-out infinite; }
        .bc-dot3 { animation: bcDots 1.2s ease-in-out infinite; }
        .bc-eye { animation: bcBlink 5s ease-in-out infinite; }
        .bc-scan { animation: bcScan 3.4s ease-in-out infinite; }
        .bc-msg { opacity: 0; }
        .bc-in .bc-msg { animation: bcType .6s ease-out forwards; animation-delay: var(--d,0s); }
        .bc-line { stroke-dasharray: 140; stroke-dashoffset: 140; }
        .bc-in .bc-line { animation: bcDraw 1.4s ease-out 1.8s forwards; }

        .bc-stage-3d {
          transform-style: preserve-3d;
          transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .bc-item {
          transform-style: preserve-3d;
          background: linear-gradient(165deg, #FFFFFF 0%, #F7F8FA 72%, #EEF1F4 100%);
          box-shadow:
            inset 0 1.5px 0 rgba(255, 255, 255, 0.98),
            inset 0 -2px 0 rgba(31, 44, 60, 0.08),
            0 2px 0 #CBD3DA,
            0 10px 24px -6px rgba(31, 44, 60, 0.16),
            0 20px 36px -18px rgba(31, 44, 60, 0.22);
          transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms ease, box-shadow 220ms ease;
        }
        .bc-item:hover,
        .bc-item[data-active="true"] {
          border-color: rgba(194, 100, 69, 0.45);
          box-shadow:
            inset 0 1.5px 0 rgba(255, 255, 255, 1),
            inset 0 -2px 0 rgba(194, 100, 69, 0.18),
            0 3px 0 #C26445,
            0 16px 32px -8px rgba(31, 44, 60, 0.22),
            0 24px 42px -18px rgba(194, 100, 69, 0.28);
        }

        .bc-badge-3d {
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 1),
            inset 0 -2px 0 rgba(31, 44, 60, 0.1),
            0 2px 0 #CFD6DD,
            0 6px 12px rgba(31, 44, 60, 0.1);
        }

        .bc-dot { position: relative; }
        .bc-dot::after { content: ""; position: absolute; inset: 0; border-radius: 9999px; background: inherit; animation: bcPing 2.4s ease-out infinite; }

        ${ANIM}
        .bc-arm, .bc-len { transform-box: view-box; transform-origin: 218px 218px; }
        .bc-arm { animation: bcArm 24s ease-in-out infinite; }
        .bc-len { animation: bcLen 24s ease-in-out infinite; }
        .bc-hand { animation: bcHand 24s ease-in-out infinite; }
        .bc-headm { transform-box: view-box; transform-origin: 170px 172px; animation: bcHeadT 24s ease-in-out infinite; }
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

        @media (prefers-reduced-motion: reduce) {
          .bc-reveal, .bc-reveal-left, .bc-msg { opacity: 1 !important; transform: none !important; transition: none !important; animation: none !important; }
          .bc-arm, .bc-len, .bc-hand, .bc-headm, .bc-hl, .bc-keys, .bc-key, .bc-hover, .bc-float, .bc-talk, .bc-wave, .bc-dot3, .bc-eye, .bc-scan, .bc-sp, .bc-dot::after { animation: none !important; }
          .bc-stage-3d, .bc-item { transform: none !important; transition: none !important; }
          .bc-line { stroke-dashoffset: 0 !important; animation: none !important; }
          .bc-sp0 { opacity: 1 !important; }
          .bc-keys { opacity: 0 !important; }
        }
      `}</style>

      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12 xl:px-16">
        <div
          className="bc-reveal-left relative mx-auto w-full max-w-[580px] lg:col-span-6"
          style={{ ...delay("0.15s"), perspective: "1200px" }}
          onMouseMove={handleStageMove}
          onMouseLeave={() => setStageTilt({ rx: 0, ry: 0, active: false })}
        >
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[86%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-[44%] bg-[#F7F8FA]" />
          <div
            className="bc-stage-3d"
            style={{
              transform: stageTilt.active
                ? `rotateX(${stageTilt.rx.toFixed(2)}deg) rotateY(${stageTilt.ry.toFixed(2)}deg) translateZ(12px)`
                : "rotateX(0deg) rotateY(0deg) translateZ(0px)",
            }}
          >
            <svg
              viewBox="0 0 500 420"
              className="block h-auto w-full"
              role="img"
              aria-label="A friendly robot pointing at customer questions beside a laptop showing business growth"
            >
              <defs>
                {grad("body", [["0%", "#FFFFFF"], ["45%", "#F7F8FA"], ["80%", "#455A65"], ["100%", "#1F2C3C"]], "0.8")}
                {grad("dark", [["0%", "#455A65"], ["55%", "#1F2C3C"], ["100%", "#1F2C3C"]], "1")}
                {grad("screen", [["0%", "#455A65"], ["55%", "#1F2C3C"], ["100%", "#1F2C3C"]], "0.6")}
                {grad("alu", [["0%", "#FFFFFF"], ["60%", "#F7F8FA"], ["100%", "#455A65"]])}
                {grad("gold", [["0%", "#C26445"], ["55%", "#F2B544"], ["100%", "#F2B544"]], "1", "0")}
                {grad("cardFace", [["0%", "#FFFFFF"], ["72%", "#F7F8FA"], ["100%", "#E9EEF2"]], "0.2", "1")}
                <radialGradient id={id("core")} cx="0.45" cy="0.4" r="0.6">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="35%" stopColor="#F2B544" />
                  <stop offset="75%" stopColor="#F2B544" />
                  <stop offset="100%" stopColor="#C26445" />
                </radialGradient>
                <filter id={id("emboss")} x="-25%" y="-25%" width="155%" height="165%">
                  <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#1F2C3C" floodOpacity="0.22" />
                  <feDropShadow dx="0" dy="2" stdDeviation="0" floodColor="#C5CFD8" floodOpacity="0.7" />
                </filter>
              </defs>

              {/* speech bubble */}
              <g className="bc-el bc-float">
                <rect x="8" y="18" width="150" height="50" rx="16" fill={u("cardFace")} stroke="#455A65" strokeOpacity=".36" strokeWidth="1.8" filter={u("emboss")} />
                <path d="M120 67 L136 67 L142 84 Z" fill="#FFFFFF" stroke="#455A65" strokeOpacity=".36" strokeWidth="1.8" />
                <rect x="119" y="65.5" width="18" height="3" fill="#FFFFFF" />
                {SPEECH.map((t, k) => (
                  <g key={k} className={`bc-sp bc-sp${k}`} fontSize="11.5" fontWeight="600" fontFamily={HEADING_FONT} textAnchor="middle">
                    <text x="83" y="39" fill="#1F2C3C">{t[0]}</text>
                    <text x="83" y="55" fill="#C26445">{t[1]}</text>
                  </g>
                ))}
              </g>

              {[0, 1, 2].map((i) => (
                <path
                  key={i}
                  className="bc-wave"
                  d={`M156 ${138 - i * 4} Q${146 - i * 6} 150 156 ${162 + i * 4}`}
                  transform={`translate(${-i * 8} 0)`}
                  fill="none"
                  stroke="#C26445"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  style={{ animationDelay: `${i * 0.35}s` }}
                />
              ))}

              {/* robot */}
              <g className="bc-el bc-hover">
                <ellipse cx="170" cy="396" rx="70" ry="8" fill="#1F2C3C" opacity=".18" />
                <path d="M126 222 Q104 262 122 298" fill="none" stroke={LINE} strokeWidth="22" strokeLinecap="round" />
                <path d="M126 222 Q104 262 122 298" fill="none" stroke={u("body")} strokeWidth="18" strokeLinecap="round" />
                <circle cx="124" cy="302" r="11" fill={u("dark")} />
                {[153, 187].map((cx) => (
                  <g key={cx}>
                    <rect x={cx - 11} y="300" width="22" height="42" rx="11" fill={u("body")} stroke={LINE} strokeWidth="1.5" />
                    <circle cx={cx} cy="342" r="9" fill={u("dark")} />
                    <circle cx={cx} cy="342" r="3" fill="#F2B544" />
                    <rect x={cx - 10} y="346" width="20" height="30" rx="9" fill={u("body")} stroke={LINE} strokeWidth="1.5" />
                    <rect x={cx - 8} y="372" width="16" height="8" rx="4" fill={u("dark")} />
                    <path d={`M${cx - 13} 392 V382 Q${cx - 13} 376 ${cx - 6} 376 H${cx + 6} Q${cx + 12} 376 ${cx + 20} 384 Q${cx + 24} 392 ${cx + 16} 392 Z`} fill={u("dark")} />
                    <path d={`M${cx - 11} 388 H${cx + 18}`} stroke="#F2B544" strokeWidth="1.6" strokeLinecap="round" />
                  </g>
                ))}
                <rect x="140" y="292" width="60" height="18" rx="9" fill={u("dark")} />
                <path d="M122 214 C122 188 218 188 218 214 L212 296 C208 312 132 312 128 296 Z" fill={u("body")} stroke={LINE} strokeWidth="1.6" />
                <rect x="142" y="222" width="56" height="44" rx="16" fill="#1F2C3C" stroke="#F2B544" strokeOpacity=".55" strokeWidth="1.4" />
                <circle cx="170" cy="244" r="12" fill={u("core")} />
                <path d="M152 288 H188" stroke="#F2B544" strokeWidth="1.6" strokeLinecap="round" />
                {[122, 218].map((cx) => <circle key={cx} cx={cx} cy="218" r="16" fill={u("body")} stroke={LINE} strokeWidth="1.6" />)}

                {/* pointing arm with index finger */}
                <g className="bc-arm">
                  <g className="bc-len">
                    <rect x="218" y="209" width="70" height="18" rx="9" fill={u("body")} stroke={LINE} strokeWidth="1.5" />
                  </g>
                  <g className="bc-hand" fill={u("dark")}>
                    <rect x="290" y="213" width="30" height="7" rx="3.5" />
                    <rect x="284" y="198" width="7" height="18" rx="3.5" transform="rotate(20 288 214)" />
                    <rect x="290" y="221" width="12" height="6" rx="3" />
                    <rect x="288" y="227" width="10" height="5" rx="2.5" />
                    <circle cx="288" cy="218" r="11" />
                    <circle cx="288" cy="218" r="3.5" fill="#F2B544" />
                    <circle cx="318" cy="216.5" r="3.5" fill="#F2B544" />
                  </g>
                </g>

                <rect x="158" y="170" width="24" height="26" rx="8" fill={u("dark")} />
                <g className="bc-headm">
                  <path d="M170 86 V70" stroke="#1F2C3C" strokeWidth="3" />
                  <circle cx="170" cy="65" r="6" fill={u("core")} />
                  {[124, 202].map((x) => (
                    <g key={x}>
                      <rect x={x} y="118" width="14" height="38" rx="7" fill={u("dark")} />
                      <rect x={x + 3} y="130" width="8" height="14" rx="4" fill="#F2B544" />
                    </g>
                  ))}
                  <rect x="132" y="86" width="76" height="86" rx="34" fill={u("body")} stroke={LINE} strokeWidth="1.6" />
                  <rect x="141" y="104" width="58" height="42" rx="20" fill="#1F2C3C" stroke="#F2B544" strokeOpacity=".7" strokeWidth="1.5" />
                  {[157, 183].map((x) => <circle key={x} className="bc-eye" cx={x} cy="124" r="6" fill="#F2B544" />)}
                  <rect x="144" y="150" width="52" height="14" rx="7" fill="#1F2C3C" />
                  {[154, 162, 170, 178, 186].map((x, i) => (
                    <rect key={x} className="bc-talk" x={x - 1.5} y="152" width="3" height="10" rx="1.5" fill="#F2B544" style={{ animationDelay: `${i * 0.09}s` }} />
                  ))}
                </g>
              </g>

              {/* embossed white customer chat cards */}
              {messages.map((m, i) => (
                <g key={m.text} className="bc-msg" style={delay(`${0.5 + i * 0.3}s`)}>
                  <g className={`bc-hl bc-hl${i + 1}`}>
                    <g className="bc-el bc-float" style={{ animationDelay: m.d }} filter={u("emboss")}>
                      <rect x={m.x} y={m.y + 3} width={m.w} height="30" rx="13" fill="#C4CED6" opacity=".65" />
                      <rect x={m.x} y={m.y} width={m.w} height="30" rx="13" fill={u("cardFace")} stroke="#FFFFFF" strokeWidth="1.2" />
                      <rect x={m.x} y={m.y} width={m.w} height="30" rx="13" fill="none" stroke="#C26445" strokeOpacity=".6" strokeWidth="1.6" />
                      <path d={`M${m.x + 12} ${m.y + 29} L${m.x + 8} ${m.y + 39} L${m.x + 24} ${m.y + 29}`} fill="#FFFFFF" stroke="#C26445" strokeOpacity=".6" strokeWidth="1.6" />
                      <circle cx={m.x + 16} cy={m.y + 15} r="4.2" fill="#C26445" />
                      <text x={m.x + 27} y={m.y + 19} fontSize="11" fontWeight="600" fontFamily={SANS} fill="#1F2C3C">{m.text}</text>
                    </g>
                  </g>
                </g>
              ))}
              <g className="bc-msg" style={delay("1.5s")} filter={u("emboss")}>
                <rect x="430" y="137" width="46" height="24" rx="12" fill="#C4CED6" opacity=".65" />
                <rect x="430" y="134" width="46" height="24" rx="12" fill={u("cardFace")} stroke="#C26445" strokeOpacity=".6" strokeWidth="1.6" />
                {[444, 453, 462].map((x, i) => <circle key={x} className="bc-dot3" cx={x} cy="146" r="2.6" fill="#C26445" style={{ animationDelay: `${i * 0.2}s` }} />)}
              </g>
              <g className="bc-msg" style={delay("2s")}>
                <g transform="translate(90 0)">
                  <g className="bc-hl bc-hl4" filter={u("emboss")}>
                    <rect x="268" y="165" width="124" height="32" rx="14" fill="#0F1720" opacity=".55" />
                    <rect x="268" y="162" width="124" height="32" rx="14" fill={u("dark")} stroke="#F2B544" strokeWidth="1.6" />
                    <text x="330" y="182" fontSize="11.5" fontWeight="600" fontFamily={HEADING_FONT} fill="#F2B544" textAnchor="middle">We are here!</text>
                  </g>
                </g>
              </g>

              {/* laptop */}
              <g className="bc-el bc-float" style={{ animationDelay: "-1.8s" }}>
                <ellipse cx="368" cy="392" rx="120" ry="9" fill="#1F2C3C" opacity=".2" />
                <rect x="268" y="214" width="200" height="124" rx="10" fill={u("alu")} stroke={LINE} strokeWidth="1.5" />
                <rect x="274" y="219" width="188" height="114" rx="7" fill="#1F2C3C" />
                <rect x="280" y="228" width="176" height="100" rx="4" fill={u("screen")} />
                {["#C26445", "#F2B544", "#FFFFFF"].map((c, i) => <circle key={c} cx={288 + i * 7} cy="234" r="2" fill={c} />)}
                <text x="450" y="237" fontSize="6.5" fill="#F2B544" textAnchor="end" fontFamily={MONO}>THIS IS THE WAY</text>
                <g fontSize="8" fontFamily={MONO}>
                  {["Website & ranking", "SEO & AEO Optimization", "Ad funnels", "Lead growth"].map((t, i) => (
                    <text key={t} className="bc-msg" x="290" y={256 + i * 14} style={delay(`${1 + i * 0.25}s`)}>
                      <tspan fill="#F2B544">✓ </tspan>
                      <tspan fill="#F7F8FA">{t}</tspan>
                    </text>
                  ))}
                </g>
                <path d="M290 296 H446" stroke="#FFFFFF" strokeOpacity=".15" />
                <text x="290" y="315" fontSize="13" fontWeight="600" fontFamily={MONO} fill="#F2B544">+248%</text>
                <text x="290" y="324" fontSize="6.5" fontFamily={MONO} fill="#F7F8FA">Business growth</text>
                <polyline className="bc-line" points="370,320 386,314 402,309 418,300 434,291 448,280" fill="none" stroke={u("gold")} strokeWidth="3" strokeLinecap="round" />
                <polygon points="451,277 441,278 448,286" fill="#F2B544" />
                <rect className="bc-scan" x="281" y="241" width="174" height="2" rx="1" fill="#F2B544" />
                <rect x="318" y="336" width="100" height="5" rx="2.5" fill={LINE} />
                <path d="M252 342 H484 L498 362 Q499 368 492 368 H244 Q237 368 238 362 Z" fill={u("alu")} stroke={LINE} strokeWidth="1.5" />
                {[0, 1].map((r) =>
                  Array.from({ length: 11 }).map((_, c) => (
                    <rect key={`${r}-${c}`} x={268 + c * 17 + r * 4} y={346 + r * 7} width="13" height="4.5" rx="1.2" fill={LINE} opacity=".5" />
                  ))
                )}
                <g className="bc-keys">
                  {[[0, 1], [1, 2], [0, 4], [1, 5], [0, 7], [1, 8], [0, 9], [1, 0]].map(([r, c], i) => (
                    <rect key={i} className="bc-key" x={268 + c * 17 + r * 4} y={346 + r * 7} width="13" height="4.5" rx="1.2" fill="#F2B544" style={{ animationDelay: `${(i * 0.13) % 0.5}s` }} />
                  ))}
                </g>
                <path d="M338 368 Q368 374 398 368" fill="none" stroke={LINE} strokeWidth="1.5" />
              </g>
            </svg>
          </div>
        </div>

        <div className="lg:col-span-6">
          <h2
            id="business-challenges-heading"
            className="bc-reveal text-3xl font-bold tracking-tight text-[#1F2C3C] sm:text-4xl"
            style={{ ...delay("0.05s"), fontFamily: HEADING_FONT }}
          >
            Business challenges we help you overcome
          </h2>
          <p className="bc-reveal mt-3 max-w-lg text-sm leading-6 text-[#455A65]" style={delay("0.15s")}>
            You&apos;ve built something worth buying, but a great product or service isn&apos;t enough on its own. Without the right
            digital approach, the right audience never sees you and visitors leave without becoming customers.
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {challenges.map((item, i) => (
              <li key={item.title} className="bc-reveal" style={delay(`${0.25 + i * 0.1}s`)}>
                <div
                  data-active={activeCard === i}
                  onMouseMove={(e) => handleCardMove(e, i)}
                  onMouseLeave={handleCardLeave}
                  className="bc-item flex h-full items-start gap-3.5 rounded-2xl border border-[#455A65]/20 p-4"
                >
                  <ChallengeCardGraphic kind={item.icon} />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="bc-dot h-1.5 w-1.5 shrink-0 rounded-full bg-[#C26445]"
                        style={{ animationDelay: `${i * 0.3}s` }}
                      />
                      <p
                        className="text-sm font-bold leading-5 text-[#1F2C3C]"
                        style={{ fontFamily: HEADING_FONT }}
                      >
                        {item.title}
                      </p>
                    </div>
                    <p className="mt-1 text-xs leading-5 text-[#455A65]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}