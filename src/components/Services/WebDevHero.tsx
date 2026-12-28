"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";

const HEADING_FONT = "var(--font-manrope), Manrope, sans-serif";

// K keyword, S string, F function or tag, P plain text
const K = "#F2B544",
  S = "#9BD0A5",
  F = "#E8925A",
  P = "#E7ECF0";

const BASE_CODE: [string, string][][] = [
  [["import", K], [" Image ", P], ["from", K], [' "next/image"', S], [";", P]],
  [["export default function", K], [" Home", F], ["() {", P]],
  [["  const", K], [" title = ", P], ['"Your Business"', S], [";", P]],
  [["  return", K], [" (", P]],
  [["    <main", F], [" className=", P], ['"hero"', S], [">", F]],
  [["      <h1>", F], ["{title}", P], ["</h1>", F]],
  [["      <Image", F], [" src=", P], ['"/hero.png"', S], [" priority />", F]],
  [["    </main>", F]],
  [["  );", P]],
  [["}", P]],
];

const EXTRA_BLOCKS: [string, string][][][] = [
  [
    [["export async function", K], [" getMetrics", F], ["() {", P]],
    [["  const", K], [" seo = ", P], ["100", K], [", ", P], ["speed = ", P], ['"99ms"', S], [";", P]],
    [["  return", K], [" { ", P], ["seo", F], [", ", P], ["speed", F], [" };", P]],
    [["}", P]],
  ],
  [
    [["export function", K], [" AgentManifest", F], ["() {", P]],
    [["  return", K], [" { ", P], ["schema", F], [": ", P], ['"json-ld"', S], [", ", P], ["ready: true", K], [" };", P]],
    [["}", P]],
  ],
  [
    [["export const", K], [" layout = ", P], ["{ ", P], ["fluid: true", K], [", ", P], ["grid: ", P], ['"12-col"', S], [" };", P]],
    [["export const", K], [" theme = ", P], ['"axeltech-dark"', S], [";", P]],
  ],
];

function getLineTokens(index: number): [string, string][] {
  if (index < BASE_CODE.length) return BASE_CODE[index];
  const offset = index - BASE_CODE.length;
  const block = EXTRA_BLOCKS[Math.floor(offset / 6) % EXTRA_BLOCKS.length];
  const line = block[offset % block.length];
  if (offset % 6 === 4) {
    return [["  // pass #", P], [String(Math.floor(offset / 6) + 1), K], [" verified", S]];
  }
  if (offset % 6 === 5) {
    return [["", P]];
  }
  return line;
}

const VISIBLE_LINES = 10;
const CHARS_PER_LINE = 34;

interface RingBadge {
  label: string;
  cx: number;
  cy: number;
  w: number;
  h: number;
  bg: string;
  stroke: string;
  text: string;
  unlockAt: number;
  anim: string;
}

const RING_BADGES: RingBadge[] = [
  {
    label: "100% SEO",
    cx: 320,
    cy: 4,
    w: 126,
    h: 36,
    bg: "#17212D",
    stroke: "#F2B544",
    text: "#F2B544",
    unlockAt: 0.14,
    anim: "wd-float 4.2s ease-in-out 0s infinite",
  },
  {
    label: "Agentic Ready",
    cx: 76,
    cy: 108,
    w: 140,
    h: 36,
    bg: "#1F2C3C",
    stroke: "#9BD0A5",
    text: "#9BD0A5",
    unlockAt: 0.34,
    anim: "wd-float 4.8s ease-in-out 0.4s infinite",
  },
  {
    label: "100% Responsive",
    cx: 76,
    cy: 222,
    w: 148,
    h: 36,
    bg: "#2B424F",
    stroke: "#E8925A",
    text: "#E8925A",
    unlockAt: 0.54,
    anim: "wd-float 5.1s ease-in-out 0.8s infinite",
  },
  {
    label: "Fast Speed",
    cx: 564,
    cy: 108,
    w: 128,
    h: 36,
    bg: "#17212D",
    stroke: "#7EC8E3",
    text: "#7EC8E3",
    unlockAt: 0.74,
    anim: "wd-float 4.5s ease-in-out 0.3s infinite",
  },
  {
    label: "Clean Code",
    cx: 564,
    cy: 222,
    w: 130,
    h: 36,
    bg: "#1F2C3C",
    stroke: "#C26445",
    text: "#F4A286",
    unlockAt: 0.9,
    anim: "wd-float 5.3s ease-in-out 0.7s infinite",
  },
];

const REDUCED = "(prefers-reduced-motion: reduce)";
function subscribeReduced(onChange: () => void) {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function TypingScene() {
  const [tick, setTick] = useState(0);

  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED).matches,
    () => false
  );

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 50);
    return () => window.clearInterval(id);
  }, [reduced]);

  const activeLine = reduced
    ? BASE_CODE.length - 1
    : Math.floor(tick / CHARS_PER_LINE);
  const charsInLine = reduced ? 999 : tick % CHARS_PER_LINE;
  const firstLine = Math.max(0, activeLine - (VISIBLE_LINES - 1));
  const revealProgress = reduced ? 1 : Math.min(1, tick / 220);

  return (
    <div className="relative mx-auto w-full max-w-[440px]">
      <svg
        viewBox="0 -28 640 608"
        className="h-auto w-full drop-shadow-xl"
        role="img"
        aria-label="A robot sitting at a desk continuously typing and scrolling website code"
      >
        <defs>
          <linearGradient id="wd-screen-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B2836" />
            <stop offset="100%" stopColor="#111A24" />
          </linearGradient>
          <linearGradient id="wd-desk-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F0F4F7" />
            <stop offset="100%" stopColor="#D4DDE3" />
          </linearGradient>
          <linearGradient id="wd-accent-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D47452" />
            <stop offset="100%" stopColor="#A94E33" />
          </linearGradient>
          <clipPath id="wd-code-clip">
            <rect x="146" y="76" width="348" height="174" rx="4" />
          </clipPath>
          <filter id="wd-badge-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#17212D" floodOpacity="0.22" />
          </filter>
        </defs>

        <ellipse
          cx="320"
          cy="148"
          rx="270"
          ry="144"
          fill="none"
          stroke="#455A65"
          strokeOpacity="0.2"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />

        <g transform="translate(0, 12)">
          <path d="M298 248h44l10 52h-64Z" fill="#7C919D" />
          <rect x="268" y="294" width="104" height="10" rx="5" fill="#B9C6CE" />
          <rect x="136" y="36" width="368" height="226" rx="18" fill="#E7ECF0" />
          <rect
            x="146"
            y="46"
            width="348"
            height="206"
            rx="10"
            fill="url(#wd-screen-grad)"
          />

          <rect x="146" y="46" width="348" height="28" rx="10" fill="#223244" />
          <rect x="146" y="64" width="348" height="10" fill="#223244" />
          <circle cx="166" cy="60" r="4.5" fill="#C26445" />
          <circle cx="182" cy="60" r="4.5" fill="#F2B544" />
          <circle cx="198" cy="60" r="4.5" fill="#9BD0A5" />
          <text
            x="320"
            y="64"
            textAnchor="middle"
            fill="#8FA3AE"
            fontSize="11"
            fontFamily="ui-monospace, Menlo, Consolas, monospace"
          >
            app/page.tsx · live
          </text>

          <g
            clipPath="url(#wd-code-clip)"
            fontFamily="ui-monospace, Menlo, Consolas, monospace"
            fontSize="11.5"
          >
            {Array.from({ length: VISIBLE_LINES + 1 }, (_, row) => {
              const lineIndex = firstLine + row;
              const tokens = getLineTokens(lineIndex);
              const isCurrent = lineIndex === activeLine;
              const limit = lineIndex < activeLine ? Infinity : isCurrent ? charsInLine : 0;

              let used = 0;
              const parts = tokens.map(([t, color]) => {
                const allowed = Math.max(0, Math.min(t.length, limit - used));
                used += t.length;
                return { text: t.slice(0, allowed), color };
              });

              return (
                <g key={lineIndex}>
                  <text
                    x="164"
                    y={96 + row * 15.5}
                    fill="#4A6070"
                    textAnchor="end"
                    fontSize="10"
                  >
                    {lineIndex + 1}
                  </text>
                  <text x="176" y={96 + row * 15.5} style={{ whiteSpace: "pre" }}>
                    {parts.map((p, j) => (
                      <tspan key={j} fill={p.color}>
                        {p.text}
                      </tspan>
                    ))}
                    {isCurrent && (
                      <tspan
                        fill="#F2B544"
                        className="motion-safe:animate-[wd-blink_0.8s_step-end_infinite]"
                      >
                        ▌
                      </tspan>
                    )}
                  </text>
                </g>
              );
            })}
          </g>
        </g>

        {RING_BADGES.map((b) => {
          const revealed = reduced || revealProgress >= b.unlockAt;
          return (
            <g key={b.label} transform={`translate(${b.cx}, ${b.cy})`}>
              <g
                style={{
                  opacity: revealed ? 1 : 0,
                  transform: revealed ? "scale(1)" : "scale(0.7)",
                  transformBox: "fill-box",
                  transformOrigin: "center",
                  visibility: revealed ? "visible" : "hidden",
                  transition:
                    "opacity 420ms ease-out, transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <g
                  filter="url(#wd-badge-shadow)"
                  style={{ animation: reduced ? undefined : b.anim }}
                >
                  <rect
                    x={-b.w / 2}
                    y={-b.h / 2}
                    width={b.w}
                    height={b.h}
                    rx={b.h / 2}
                    fill={b.bg}
                    stroke={b.stroke}
                    strokeOpacity="0.92"
                    strokeWidth="1.6"
                  />
                  <circle cx={-b.w / 2 + 16} cy={0} r="4" fill={b.stroke} />
                  <text
                    x={-b.w / 2 + 27}
                    y={4}
                    fill={b.text}
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="ui-monospace, Menlo, Consolas, monospace"
                  >
                    {b.label}
                  </text>
                </g>
              </g>
            </g>
          );
        })}

        <ellipse cx="320" cy="560" rx="285" ry="15" fill="#1F2C3C" opacity="0.18" />
        <path d="M108 298H532L578 358H62Z" fill="url(#wd-desk-grad)" />
        <path d="M62 358H578V375H62Z" fill="#B0BEC7" />
        <path
          d="M96 375v182M544 375v182"
          stroke="#96A8B3"
          strokeWidth="14"
          strokeLinecap="round"
        />

        <g transform="translate(486, 304)">
          <path
            d="M28 10h6a6 6 0 0 1 0 12h-6"
            fill="none"
            stroke="#8FA3AE"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect x="0" y="2" width="28" height="32" rx="4" fill="#F2B544" />
          <ellipse cx="14" cy="4" rx="14" ry="4" fill="#455A65" />
          <path
            d="M9 -4c-2-5 2-8 0-12M19 -5c-2-4 2-7 0-11"
            fill="none"
            stroke="#8FA3AE"
            strokeOpacity="0.65"
            strokeWidth="2"
            strokeLinecap="round"
            className="motion-safe:animate-[wd-float_2.8s_ease-in-out_infinite]"
          />
        </g>

        <path d="M204 312H436L452 348H188Z" fill="#7C919D" />
        <path
          d="M214 320H426M208 330H432M202 340H438"
          stroke="#1B2836"
          strokeWidth="6"
          strokeDasharray="13 4"
        />

        <path
          d="M265 422L204 415L235 340M375 422L436 415L405 340"
          stroke="#8FA3AE"
          strokeWidth="24"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="204" cy="415" r="15" fill="#455A65" />
        <circle cx="436" cy="415" r="15" fill="#455A65" />

        <g className="motion-safe:animate-[wd-type_0.34s_ease-in-out_0s_infinite]">
          <ellipse
            cx="235"
            cy="336"
            rx="20"
            ry="13"
            fill="#E7ECF0"
            stroke="#96A8B3"
            strokeWidth="2"
          />
          <path
            d="M221 330v-11M230 328v-14M240 328v-14M249 330v-11"
            stroke="#96A8B3"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </g>
        <g className="motion-safe:animate-[wd-type_0.34s_ease-in-out_0.17s_infinite]">
          <ellipse
            cx="405"
            cy="336"
            rx="20"
            ry="13"
            fill="#E7ECF0"
            stroke="#96A8B3"
            strokeWidth="2"
          />
          <path
            d="M391 330v-11M400 328v-14M410 328v-14M419 330v-11"
            stroke="#96A8B3"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </g>

        <g className="motion-safe:animate-[wd-bob_3.2s_ease-in-out_infinite]">
          <path d="M320 294V316" stroke="#8FA3AE" strokeWidth="6" />
          <circle cx="320" cy="288" r="9" fill="#F2B544" />
          <rect x="250" y="340" width="18" height="38" rx="9" fill="#C26445" />
          <rect x="372" y="340" width="18" height="38" rx="9" fill="#C26445" />
          <rect
            x="262"
            y="314"
            width="116"
            height="90"
            rx="30"
            fill="#E7ECF0"
            stroke="#8FA3AE"
            strokeWidth="4"
          />
        </g>

        <rect x="302" y="402" width="36" height="16" fill="#455A65" />
        <rect
          x="252"
          y="414"
          width="136"
          height="88"
          rx="28"
          fill="url(#wd-accent-grad)"
        />

        <path
          d="M320 506v34M255 552L320 536L385 552M320 536v20"
          stroke="#8FA3AE"
          strokeWidth="11"
          fill="none"
          strokeLinecap="round"
        />
        <g fill="#17212D">
          <circle cx="255" cy="556" r="9" />
          <circle cx="320" cy="560" r="9" />
          <circle cx="385" cy="556" r="9" />
        </g>
        <rect x="232" y="492" width="176" height="22" rx="11" fill="#17212D" />
        <rect
          x="264"
          y="440"
          width="112"
          height="58"
          rx="20"
          fill="#17212D"
          stroke="#8FA3AE"
          strokeWidth="4"
        />
      </svg>
    </div>
  );
}

export default function WebDevHero() {
  return (
    <section className="relative isolate flex w-full items-center overflow-hidden bg-white px-6 py-8 sm:px-8 lg:py-10">
      <style>{`
        @keyframes wd-type { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        @keyframes wd-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-6px) } }
        @keyframes wd-bob { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-2px) } }
        @keyframes wd-blink { 0%,100% { opacity: 1 } 50% { opacity: 0 } }
      `}</style>

      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
        aria-hidden
      >
        <defs>
          <linearGradient id="wd-slate-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#455A65" />
            <stop offset="55%" stopColor="#2B424F" />
            <stop offset="100%" stopColor="#1F2C3C" />
          </linearGradient>
          <linearGradient id="wd-amber-corner" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F7C96B" />
            <stop offset="100%" stopColor="#F2B544" />
          </linearGradient>
        </defs>

        {/* Circular amber cut in the bottom-right corner */}
        <path
          d="M1440 430 A330 330 0 0 0 1110 760 L1440 760 Z"
          fill="url(#wd-amber-corner)"
        />
        <path
          d="M1440 416 A344 344 0 0 0 1096 760"
          fill="none"
          stroke="#C26445"
          strokeWidth="5"
          strokeOpacity="0.65"
        />

        {/* Reduced slate sweep on the left */}
        <path
          d="M0 0H595C710 155 460 265 585 435C685 575 645 675 725 760H0Z"
          fill="url(#wd-slate-bg)"
        />
        <path
          d="M595 0C710 155 460 265 585 435C685 575 645 675 725 760"
          fill="none"
          stroke="#F2B544"
          strokeWidth="12"
          strokeOpacity="0.85"
        />
        <path
          d="M619 0C734 155 484 265 609 435C709 575 669 675 749 760"
          fill="none"
          stroke="#C26445"
          strokeWidth="6"
          strokeOpacity="0.7"
        />
      </svg>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 md:grid-cols-[1fr_1.15fr] lg:gap-10">
        <div className="text-center md:text-left">
          <h1
            style={{ fontFamily: HEADING_FONT }}
            className="text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
          >
            Website Development{" "}
            <span className="text-[#F2B544]">Services</span>
          </h1>

          <p className="mx-auto mt-3.5 max-w-md text-sm leading-relaxed text-slate-200 sm:text-[15px] md:mx-0">
            We design and build fast, search-friendly websites that look sharp
            on every screen and turn visitors into loyal customers.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <Link
              href="/contact-us"
              className="inline-flex h-10 items-center justify-center rounded-md bg-[#F2B544] px-6 text-sm font-bold text-[#1F2C3C] shadow-md shadow-[#1F2C3C]/25 transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B544]"
            >
              Get Started
            </Link>
            <Link
              href="/book-a-meeting"
              className="inline-flex h-10 items-center justify-center rounded-md border border-white/35 bg-[#1F2C3C]/40 px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#1F2C3C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Book a Meeting
            </Link>
          </div>
        </div>

        <TypingScene />
      </div>
    </section>
  );
}