"use client";

import Link from "next/link";

const HEADING = "var(--font-manrope), Manrope, sans-serif";
const BODY = "var(--font-inter), Inter, system-ui, sans-serif";

const INK = "#1F2C3C";
const SLATE = "#455A65";
const AMBER = "#F2B544";
const RUST = "#C26445";

const MOTION_CSS = `
@keyframes as-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-6px); }
}
@keyframes as-arm {
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(-4deg); }
}
@keyframes as-blink {
  0%, 90%, 100% { transform: scaleY(1); }
  95% { transform: scaleY(0.12); }
}
@keyframes as-pulse {
  0%, 100% { opacity: 0.55; }
  50% { opacity: 1; }
}
@keyframes as-draw {
  0% { stroke-dashoffset: 240; }
  65%, 100% { stroke-dashoffset: 0; }
}
.as-float { animation: as-float 4.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.as-arm { animation: as-arm 3.8s ease-in-out infinite; transform-box: fill-box; transform-origin: 18px 18px; }
.as-blink { animation: as-blink 4.6s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.as-pulse { animation: as-pulse 2.6s ease-in-out infinite; }
.as-draw { stroke-dasharray: 240; animation: as-draw 4.2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) {
  .as-float, .as-arm, .as-blink, .as-pulse, .as-draw { animation: none !important; }
}
`;

const STRATEGIES = [
  "Intent-first keyword & audience mapping",
  "Funnel-matched ad copy & landing pages",
  "Smart bidding & negative keyword shielding",
  "Full-funnel call, form & CRM attribution",
  "Weekly budget shifts & creative scaling",
] as const;

function StudioBotScene() {
  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      <svg viewBox="0 0 540 420" className="h-auto w-full overflow-visible" aria-hidden="true">
        <path
          d="M110 86C165 36 285 26 378 58C468 90 512 178 492 272C472 362 384 404 268 398C152 392 64 342 54 246C46 176 66 126 110 86Z"
          fill="#2D4250"
        />
        <circle cx="445" cy="78" r="56" fill="#455A65" opacity="0.55" />
        <circle cx="62" cy="148" r="9" fill="none" stroke={INK} strokeWidth="3.5" />
        <circle cx="34" cy="242" r="4" fill={RUST} />
        <circle cx="516" cy="348" r="5" fill={SLATE} />

        <rect x="44" y="48" width="154" height="36" rx="18" fill="#FFFFFF" />
        <circle cx="66" cy="66" r="5" fill="#16A34A" className="as-pulse" />
        <text x="80" y="70" fill={INK} fontSize="10.5" fontWeight="700" letterSpacing="0.06em">
          LIVE CAMPAIGN LAB
        </text>

        <rect x="348" y="42" width="166" height="58" rx="14" fill="#FFFFFF" />
        <text x="364" y="62" fill={SLATE} fontSize="8.5" fontWeight="700" letterSpacing="0.08em">
          OUR AD PLAYBOOK
        </text>
        <text x="364" y="81" fill={INK} fontSize="12" fontWeight="800">
          Test. Scale. Profit.
        </text>

        <line x1="128" y1="168" x2="466" y2="168" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
        <rect x="362" y="114" width="76" height="44" rx="6" fill="#FEF7E6" stroke={AMBER} strokeWidth="1.5" />
        <line x1="374" y1="130" x2="424" y2="130" stroke={RUST} strokeWidth="3" strokeLinecap="round" />
        <line x1="374" y1="142" x2="408" y2="142" stroke={SLATE} strokeWidth="2.5" strokeLinecap="round" />

        <rect x="278" y="182" width="186" height="122" rx="10" fill={INK} stroke="#94A3B8" strokeWidth="4" />
        <rect x="288" y="192" width="166" height="96" rx="5" fill="#16202C" />
        <circle cx="302" cy="204" r="3" fill={RUST} />
        <circle cx="312" cy="204" r="3" fill={AMBER} />
        <circle cx="322" cy="204" r="3" fill="#38BDF8" />
        <text x="298" y="226" fill={AMBER} fontSize="8.5" fontWeight="700" letterSpacing="0.08em">
          ROAS &amp; CPL ENGINE
        </text>
        <text x="298" y="244" fill="#FFFFFF" fontSize="13.5" fontWeight="800">
          Lower CPL. Higher ROI.
        </text>
        <polyline
          points="298,278 334,264 366,272 406,246 444,220"
          fill="none"
          stroke={AMBER}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="as-draw"
        />
        <rect x="352" y="304" width="38" height="22" fill="#64748B" />
        <rect x="334" y="324" width="74" height="7" rx="3.5" fill="#94A3B8" />
        <rect x="312" y="334" width="118" height="10" rx="3" fill="#CBD5E1" />

        <rect x="116" y="344" width="346" height="16" rx="5" fill="#6D4C3D" />
        <rect x="134" y="360" width="10" height="44" rx="3" fill="#4E352B" />
        <rect x="434" y="360" width="10" height="44" rx="3" fill="#4E352B" />

        <rect x="412" y="318" width="24" height="26" rx="5" fill={RUST} />
        <path d="M436 324h6a5 5 0 0 1 0 10h-6" fill="none" stroke={RUST} strokeWidth="3" />

        <g className="as-float">
          <line x1="230" y1="92" x2="230" y2="122" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
          <circle cx="230" cy="88" r="9" fill={AMBER} />

          <rect x="180" y="122" width="100" height="76" rx="28" fill="#FFFFFF" stroke={INK} strokeWidth="4" />
          <rect x="166" y="144" width="14" height="32" rx="7" fill={INK} />
          <rect x="280" y="144" width="14" height="32" rx="7" fill={INK} />

          <rect x="196" y="138" width="68" height="44" rx="16" fill={INK} />
          <g className="as-blink">
            <circle cx="215" cy="157" r="6" fill="#FFFFFF" />
            <circle cx="245" cy="157" r="6" fill="#FFFFFF" />
          </g>
          <path d="M218 170q12 9 24 0" fill="none" stroke={AMBER} strokeWidth="3.5" strokeLinecap="round" />

          <rect x="186" y="204" width="88" height="106" rx="24" fill="#FFFFFF" stroke={INK} strokeWidth="4" />
          <circle cx="230" cy="248" r="18" fill="#F1F5F9" stroke={SLATE} strokeWidth="2.5" />
          <circle cx="230" cy="248" r="8" fill={RUST} />

          <path
            d="M186 226c-28 12-40 44-24 72l20-10c-8-18-2-36 14-44"
            fill="#FFFFFF"
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />

          <g className="as-arm">
            <path
              d="M274 228c24 14 42 36 56 54l-16 12c-12-14-26-30-46-42"
              fill="#FFFFFF"
              stroke={INK}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <circle cx="332" cy="286" r="9" fill="#FFFFFF" stroke={INK} strokeWidth="3.5" />
          </g>

          <rect x="196" y="308" width="68" height="36" rx="12" fill={INK} />
        </g>
      </svg>
    </div>
  );
}

export default function AdStrategiesSection() {
  return (
    <section
      aria-labelledby="ad-strategies-heading"
      style={{ fontFamily: BODY }}
      className="w-full overflow-hidden bg-white py-14 text-[#1F2C3C] sm:py-20"
    >
      <style>{MOTION_CSS}</style>
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h2
              id="ad-strategies-heading"
              style={{ fontFamily: HEADING }}
              className="text-3xl font-extrabold leading-tight tracking-tight text-[#1F2C3C] sm:text-4xl lg:text-[44px]"
            >
              What strategies we use to run{" "}
              <span className="text-[#C26445]">winning ads</span>?
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#455A65] sm:text-base">
              Plenty of agencies can boost a post. We focus on paid acquisition systems that attract high-intent buyers, protect your budget, and scale measurable revenue.
            </p>

            <ul className="mt-6 list-disc space-y-2.5 pl-5 marker:text-[#C26445]">
              {STRATEGIES.map((item) => (
                <li
                  key={item}
                  style={{ fontFamily: HEADING }}
                  className="text-sm font-semibold text-[#1F2C3C] sm:text-base"
                >
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center rounded-full bg-[#1F2C3C] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_24px_-10px_rgba(31,44,60,0.45)] transition hover:-translate-y-0.5 hover:bg-[#C26445]"
              >
                Plan your ad strategy
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <StudioBotScene />
          </div>
        </div>
      </div>
    </section>
  );
}