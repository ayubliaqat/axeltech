"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";

const CODE_LINES = [
  {
    tokens: [
      { text: "export default ", color: "#C26445" },
      { text: "function ", color: "#DAAA7B" },
      { text: "AxelHero", color: "#FFFFFF" },
      { text: "() {", color: "#9EAFBD" },
    ],
  },
  {
    tokens: [
      { text: "  const ", color: "#C26445" },
      { text: "stack ", color: "#FFFFFF" },
      { text: "= ", color: "#9EAFBD" },
      { text: '["Next.js", "SEO"]', color: "#DAAA7B" },
    ],
  },
  {
    tokens: [
      { text: "  return ", color: "#C26445" },
      { text: "<", color: "#9EAFBD" },
      { text: "AgencyShowcase ", color: "#DAAA7B" },
      { text: "/>", color: "#9EAFBD" },
    ],
  },
  { tokens: [{ text: "}", color: "#9EAFBD" }] },
];

const FULL_CODE = CODE_LINES.map((l) => l.tokens.map((t) => t.text).join("")).join("\n");

function subscribeReducedMotion(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot() {
  return typeof window !== "undefined"
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;
}

export default function ServicesHeroSection() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );

  const [phase, setPhase] = useState<"typing" | "enter" | "site">("typing");
  const [typedChars, setTypedChars] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    if (phase === "typing") {
      if (typedChars < FULL_CODE.length) {
        const timer = setTimeout(() => setTypedChars((c) => c + 1), 36);
        return () => clearTimeout(timer);
      }
      const pause = setTimeout(() => setPhase("enter"), 550);
      return () => clearTimeout(pause);
    }

    if (phase === "enter") {
      const timer = setTimeout(() => setPhase("site"), 420);
      return () => clearTimeout(timer);
    }

    const reset = setTimeout(() => {
      setTypedChars(0);
      setPhase("typing");
    }, 4600);
    return () => clearTimeout(reset);
  }, [phase, typedChars, prefersReducedMotion]);

  const renderedLines = CODE_LINES.reduce<
    Array<{ lineNumber: number; text: string; remaining: number }>
  >((acc, line, idx) => {
    const prevRemaining = idx === 0 ? typedChars : acc[idx - 1].remaining;
    const lineText = line.tokens.map((t) => t.text).join("");
    const take = Math.max(0, Math.min(lineText.length, prevRemaining));
    const nextRemaining = Math.max(0, prevRemaining - lineText.length - 1);

    acc.push({
      lineNumber: idx + 1,
      text: lineText.slice(0, take),
      remaining: nextRemaining,
    });
    return acc;
  }, []);

  const activePhase = prefersReducedMotion ? "site" : phase;
  const showWebsite = activePhase === "site";

  return (
    <section className="relative isolate min-h-[650px] overflow-hidden bg-white">
      <style>{`
        @keyframes axelCodeFloat {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-9px) rotate(-1deg); }
        }
        @keyframes axelSparkle {
          0%, 100% { opacity: .4; transform: scale(.8); }
          50% { opacity: 1; transform: scale(1.15); }
        }
        @keyframes axelCursor {
          0%, 45%, 100% { opacity: 1; }
          50%, 95% { opacity: 0; }
        }
        @keyframes axelTypeLeft {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(5px, 6px); }
        }
        @keyframes axelTypeRight {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-5px, 5px); }
        }
        @keyframes axelHitEnter {
          0% { transform: translateY(0) scale(1); }
          50% { transform: translateY(8px) scale(0.97); }
          100% { transform: translateY(0) scale(1); }
        }
        @keyframes axelSiteReveal {
          from { opacity: 0; transform: translateY(8px) scale(0.985); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .axel-code { animation: axelCodeFloat 5.5s ease-in-out infinite; }
        .axel-sparkle { animation: axelSparkle 3s ease-in-out infinite; }
        .axel-cursor { animation: axelCursor 1s step-end infinite; }
        .axel-hand-l { animation: axelTypeLeft 0.42s ease-in-out infinite; }
        .axel-hand-r { animation: axelTypeRight 0.38s ease-in-out infinite; }
        .axel-enter-press { animation: axelHitEnter 0.38s ease-out; }
        .axel-site-in { animation: axelSiteReveal 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards; }

        @media (prefers-reduced-motion: reduce) {
          .axel-code, .axel-sparkle, .axel-cursor,
          .axel-hand-l, .axel-hand-r, .axel-enter-press, .axel-site-in {
            animation: none !important;
          }
        }
      `}</style>

      {/* Organic flowing background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <svg
          viewBox="0 0 1100 750"
          preserveAspectRatio="xMidYMid slice"
          className="absolute right-0 top-0 h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="axelWaveMain" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#455A65" />
              <stop offset="35%" stopColor="#1F2C3C" />
              <stop offset="70%" stopColor="#293B4A" />
              <stop offset="100%" stopColor="#C26445" />
            </linearGradient>
            <linearGradient id="axelWaveOrange" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#DAAA7B" />
              <stop offset="50%" stopColor="#C37952" />
              <stop offset="100%" stopColor="#C26445" />
            </linearGradient>
            <linearGradient id="axelWaveSlate" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#455A65" />
              <stop offset="100%" stopColor="#1F2C3C" />
            </linearGradient>
          </defs>

          <path
            d="M390 -80 C520 20 430 130 535 215 C650 310 560 395 665 475 C760 550 780 650 900 790 L1150 790 L1150 -80Z"
            fill="url(#axelWaveMain)"
          />
          <path
            d="M640 -80 C510 55 635 130 725 205 C810 275 770 365 860 420 C930 460 1010 445 1100 390 L1150 -80Z"
            fill="url(#axelWaveOrange)"
            opacity=".88"
          />
          <path
            d="M530 300 C660 230 730 335 800 420 C875 505 830 605 1010 700 L1150 750 L1150 250 C1000 310 920 250 840 275 C710 310 650 390 530 300Z"
            fill="url(#axelWaveSlate)"
            opacity=".9"
          />
          <path
            d="M760 550 C855 465 920 515 970 575 C1020 635 1035 685 1150 690 L1150 790 L730 790 C800 720 700 640 760 550Z"
            fill="url(#axelWaveOrange)"
            opacity=".85"
          />
          <path
            d="M435 -30 C530 80 470 165 580 250 C690 335 610 410 735 495"
            stroke="#DAAA7B"
            strokeWidth="2"
            fill="none"
            opacity=".55"
          />
          <path
            d="M720 -20 C625 110 745 180 830 265 C905 340 840 410 980 475"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            fill="none"
            opacity=".2"
          />
        </svg>

        <div className="absolute inset-y-0 left-[35%] w-[18%] bg-gradient-to-r from-white via-white/50 to-transparent lg:left-[39%]" />
      </div>

      <div className="relative mx-auto grid min-h-[650px] max-w-[1500px] items-center lg:grid-cols-[.88fr_1.12fr]">
        {/* LEFT CONTENT */}
        <div className="relative z-20 px-6 pb-8 pt-20 sm:px-10 lg:py-24 lg:pl-16 xl:pl-24">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#C26445]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#C26445]">
              Our Services
            </span>
          </div>

          <h1 className="max-w-[570px] font-[family-name:var(--font-heading)] text-[40px] font-bold leading-[1.13] tracking-[-0.045em] text-[#1F2C3C] sm:text-5xl lg:text-[58px] xl:text-[64px]">
            Digital solutions
            <span className="block">
              for a{" "}
              <span className="relative inline-block text-[#C26445]">
                bigger vision.
                <svg
                  viewBox="0 0 250 12"
                  className="absolute -bottom-2 left-0 w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8C65 1 170 1 247 7"
                    stroke="#DAAA7B"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          </h1>

          <p className="mt-7 max-w-[465px] text-[15px] leading-[1.9] text-[#455A65] sm:text-base">
            From high-performing websites and custom software to SEO and
            digital marketing, we bring creativity and technology together
            to build meaningful digital experiences for your business.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="#our-services"
              className="group inline-flex items-center gap-3 rounded-full bg-[#C26445] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_25px_rgba(194,100,69,.22)] transition duration-300 hover:-translate-y-1 hover:bg-[#A9533A] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C26445]"
            >
              Explore Our Services
              <svg
                viewBox="0 0 20 20"
                fill="none"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              >
                <path
                  d="M3 10H16M10 4L16 10L10 16"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            <Link
              href="/book-a-meeting"
              className="inline-flex items-center gap-2 rounded-full border border-[#1F2C3C]/20 bg-white/70 px-7 py-3.5 text-sm font-semibold text-[#1F2C3C] transition duration-300 hover:-translate-y-1 hover:border-[#C26445] hover:text-[#C26445] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C26445]"
            >
              Book a Meeting
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-medium text-[#455A65]">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#C26445]" />
              Creative Design
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#455A65]" />
              Smart Technology
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#DAAA7B]" />
              Digital Growth
            </span>
          </div>
        </div>

        {/* RIGHT ILLUSTRATION: Robot seated on chair facing monitor */}
        <div className="relative z-10 flex min-h-[390px] items-center justify-center px-1 pb-10 sm:min-h-[490px] lg:min-h-[650px] lg:pb-0">
          <svg
            viewBox="0 0 650 540"
            className="relative z-10 h-auto w-full max-w-[650px] overflow-visible"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="AxelTech robot seated on a chair typing code and pressing Enter to launch the website"
          >
            <defs>
              <linearGradient id="axelMetal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="55%" stopColor="#E5EBEF" />
                <stop offset="100%" stopColor="#9EAFBD" />
              </linearGradient>
              <linearGradient id="axelDark" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#455A65" />
                <stop offset="100%" stopColor="#142333" />
              </linearGradient>
              <linearGradient id="axelOrange" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#DAAA7B" />
                <stop offset="100%" stopColor="#C26445" />
              </linearGradient>
              <filter id="axelShadow">
                <feGaussianBlur stdDeviation="10" />
              </filter>
            </defs>

            <circle cx="350" cy="235" r="185" fill="#FFFFFF" opacity=".035" />
            <circle cx="350" cy="235" r="145" stroke="#FFFFFF" opacity=".12" strokeDasharray="4 9" />

            <ellipse cx="420" cy="378" rx="155" ry="12" fill="#000000" opacity=".22" filter="url(#axelShadow)" />

            <rect x="275" y="96" width="320" height="236" rx="16" fill="#101E2D" stroke="#9EAFBD" strokeWidth="2" />
            <rect x="286" y="107" width="298" height="214" rx="10" fill="#14212E" />

            <path d="M286 117Q286 107 296 107H574Q584 107 584 117V132H286Z" fill="#1F2C3C" />
            <circle cx="301" cy="120" r="3.2" fill="#C26445" />
            <circle cx="312" cy="120" r="3.2" fill="#DAAA7B" />
            <circle cx="323" cy="120" r="3.2" fill="#455A65" />
            <text x="342" y="123" fontSize="7.5" fill="#DCE4E9" fontFamily="monospace">
              {showWebsite ? "axeltech.agency — live" : "HeroSection.tsx — VS Code"}
            </text>

            {!showWebsite && (
              <g>
                <rect x="286" y="132" width="24" height="189" fill="#1A2634" />
                <rect x="292" y="144" width="12" height="12" rx="2" fill="#C26445" opacity=".85" />
                <rect x="292" y="166" width="12" height="12" rx="2" fill="#455A65" />

                {renderedLines.map((line) => (
                  <g key={line.lineNumber}>
                    <text
                      x="320"
                      y={156 + (line.lineNumber - 1) * 24}
                      fontSize="9"
                      fill="#5D7385"
                      fontFamily="monospace"
                    >
                      {line.lineNumber}
                    </text>
                    <text
                      x="338"
                      y={156 + (line.lineNumber - 1) * 24}
                      fontSize="9.5"
                      fill="#DAAA7B"
                      fontFamily="monospace"
                    >
                      {line.text}
                    </text>
                  </g>
                ))}

                <rect x="338" y="246" width="6" height="12" rx="1" fill="#F2B544" className="axel-cursor" />

                <rect x="466" y="284" width="102" height="22" rx="6" fill="#1F2C3C" stroke="#DAAA7B" strokeOpacity=".6" />
                <text x="480" y="298" fontSize="8" fill="#DAAA7B" fontFamily="monospace">
                  {activePhase === "enter" ? "⏎ RUNNING..." : "Press ⏎ to ship"}
                </text>
              </g>
            )}

            {showWebsite && (
              <g className="axel-site-in">
                <rect x="286" y="132" width="298" height="189" fill="#1F2C3C" />
                <text x="306" y="168" fontSize="17" fill="#FFFFFF" fontWeight="bold">
                  Ideas deserve
                </text>
                <text x="306" y="189" fontSize="17" fill="#DAAA7B" fontWeight="bold">
                  better technology.
                </text>
                <rect x="306" y="201" width="116" height="4" rx="2" fill="#FFFFFF" opacity=".6" />
                <rect x="306" y="210" width="88" height="4" rx="2" fill="#FFFFFF" opacity=".35" />
                <rect x="306" y="228" width="68" height="20" rx="6" fill="#C26445" />
                <text x="321" y="241" fontSize="7.5" fill="#FFFFFF" fontWeight="bold">
                  Explore
                </text>

                <path d="M446 292L484 162L552 292Z" fill="#455A65" />
                <path d="M458 282L488 184L534 282Z" fill="url(#axelOrange)" />
                <circle cx="526" cy="168" r="15" fill="#DAAA7B" opacity=".9" />
              </g>
            )}

            <path d="M406 332V374H464V332" fill="url(#axelMetal)" stroke="#8295A4" strokeWidth="1.5" />
            <path d="M368 374H502L513 388H357Z" fill="url(#axelMetal)" stroke="#8295A4" strokeWidth="1.5" />

            <path d="M105 395L575 395L624 426L155 426Z" fill="#E5EBEF" stroke="#9EAFBD" strokeWidth="2" />
            <path d="M155 426H624V445H155Z" fill="#9EAFBD" />
            <path d="M174 445V486H192V445M584 445V486H602V445" fill="#455A65" />

            <g className={activePhase === "enter" ? "axel-enter-press" : undefined}>
              <path d="M322 396L466 396L486 416L342 416Z" fill="#455A65" />
              <path d="M335 399H458L474 413H351Z" fill="#DCE4E9" />
              <rect
                x="434"
                y="401"
                width="26"
                height="10"
                rx="2"
                fill={activePhase === "enter" ? "#C26445" : "#DAAA7B"}
              />
              <text x="441" y="408.5" fontSize="6" fill="#FFFFFF" fontWeight="bold">
                ⏎
              </text>
            </g>

            <g>
              <rect x="92" y="275" width="18" height="106" rx="8" fill="#1F2C3C" />
              <rect x="108" y="372" width="106" height="16" rx="7" fill="#455A65" />
              <path d="M161 388V458" stroke="#1F2C3C" strokeWidth="8" strokeLinecap="round" />
              <path d="M161 458L118 486M161 458L204 486M161 458V488" stroke="#455A65" strokeWidth="6" strokeLinecap="round" />
            </g>

            <g>
              <path d="M196 144V123" stroke="#9EAFBD" strokeWidth="4" strokeLinecap="round" />
              <circle cx="196" cy="115" r="7" fill="#C26445" />

              <rect x="138" y="144" width="116" height="100" rx="35" fill="url(#axelMetal)" stroke="#8295A4" strokeWidth="2" />
              <rect x="127" y="178" width="14" height="34" rx="7" fill="#455A65" />
              <rect x="251" y="178" width="14" height="34" rx="7" fill="#455A65" />

              <rect x="152" y="159" width="88" height="68" rx="22" fill="#172A3A" stroke="#C26445" strokeOpacity=".6" strokeWidth="1.5" />
              <ellipse cx="184" cy="187" rx="6" ry="8" fill="#FFE7B0" />
              <ellipse cx="218" cy="187" rx="6" ry="8" fill="#FFE7B0" />
              <path d="M185 206Q201 216 217 206" stroke="#DAAA7B" strokeWidth="3" fill="none" strokeLinecap="round" />

              <path d="M138 372Q138 282 196 270Q254 282 254 372Z" fill="url(#axelMetal)" stroke="#8295A4" strokeWidth="2" />
              <circle cx="196" cy="322" r="13" fill="url(#axelDark)" />
              <circle cx="196" cy="322" r="5.5" fill="#C26445" />

              <path d="M214 368H298" stroke="#455A65" strokeWidth="22" strokeLinecap="round" />
              <rect x="292" y="357" width="24" height="22" rx="8" fill="#1F2C3C" />

              <g className="axel-hand-l">
                <path d="M168 304Q238 340 342 404" fill="none" stroke="#A9BBC7" strokeWidth="17" strokeLinecap="round" />
                <circle cx="346" cy="406" r="10" fill="#455A65" />
              </g>

              <g className={activePhase === "enter" ? "axel-enter-press" : "axel-hand-r"}>
                <path d="M234 304Q315 342 444 405" fill="none" stroke="#A9BBC7" strokeWidth="17" strokeLinecap="round" />
                <circle cx="447" cy="406" r="10" fill="#C26445" />
              </g>
            </g>

            <g className="axel-code">
              <rect x="34" y="138" width="112" height="84" rx="12" fill="#FFFFFF" />
              <path d="M34 150Q34 138 46 138H134Q146 138 146 150V159H34Z" fill="#E9EEF1" />
              <circle cx="47" cy="148" r="3" fill="#C26445" />
              <circle cx="57" cy="148" r="3" fill="#DAAA7B" />
              <circle cx="67" cy="148" r="3" fill="#455A65" />
              <text x="47" y="177" fontSize="8" fill="#C26445" fontWeight="bold">npm run</text>
              <text x="47" y="193" fontSize="8.5" fill="#1F2C3C" fontFamily="monospace">build --ship</text>
              <rect x="47" y="204" width="54" height="3" rx="1.5" fill="#DAAA7B" />
            </g>

            <g className="axel-sparkle" fill="#DAAA7B">
              <path d="M596 168V154M589 161H603" stroke="#DAAA7B" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="272" cy="94" r="3" />
              <circle cx="608" cy="296" r="3" />
            </g>
          </svg>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#1F2C3C]/10 to-transparent" />
    </section>
  );
}