"use client";

import type { ReactNode } from "react";

const HEADING = "var(--font-manrope), Manrope, sans-serif";
const BODY = "var(--font-inter), Inter, system-ui, sans-serif";

const MOTION_CSS = `
@keyframes ac-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-5px); }
}
@keyframes ac-pulse-ring {
  0% { transform: scale(0.88); opacity: 0.7; }
  100% { transform: scale(1.38); opacity: 0; }
}
@keyframes ac-wave {
  0%, 100% { transform: translateX(0px); }
  50% { transform: translateX(4px); }
}
@keyframes ac-scan {
  0%, 100% { transform: translateY(0px); opacity: 0.55; }
  50% { transform: translateY(22px); opacity: 1; }
}
@keyframes ac-blink {
  0%, 90%, 100% { transform: scaleY(1); }
  95% { transform: scaleY(0.12); }
}
.ac-float { animation: ac-float 4.2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.ac-pulse-ring { animation: ac-pulse-ring 2.4s ease-out infinite; transform-box: fill-box; transform-origin: center; }
.ac-wave { animation: ac-wave 3.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.ac-scan { animation: ac-scan 3.6s ease-in-out infinite; }
.ac-blink { animation: ac-blink 4.5s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
@media (prefers-reduced-motion: reduce) {
  .ac-float, .ac-pulse-ring, .ac-wave, .ac-scan, .ac-blink { animation: none !important; }
}
`;

const CARD =
  "group relative flex flex-col items-start rounded-2xl border border-[#DCE3EA] bg-white p-6 shadow-[inset_0_1.5px_0_rgba(255,255,255,1),inset_0_-2px_5px_rgba(31,44,60,0.05),0_14px_30px_-14px_rgba(31,44,60,0.18),0_2px_6px_rgba(31,44,60,0.04)] transition duration-300 hover:-translate-y-1.5 hover:border-[#C26445]/45 hover:shadow-[inset_0_1.5px_0_rgba(255,255,255,1),0_22px_38px_-14px_rgba(31,44,60,0.24)]";

const VISUAL_BOX =
  "relative mb-4 flex h-32 w-full items-center justify-center overflow-hidden rounded-xl border border-[#DCE3EA] bg-white p-3 shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_2px_6px_rgba(31,44,60,0.04)]";

function MiniBot({
  x,
  y,
  scale = 1,
  accent = "#1F2C3C",
}: {
  x: number | string;
  y: number | string;
  scale?: number;
  accent?: string;
}) {
  return (
    <g transform={`translate(${Number(x)}, ${Number(y)}) scale(${scale})`} className="ac-float">
      {/* Antenna */}
      <line x1="18" y1="2" x2="18" y2="8" stroke={accent} strokeWidth="2" strokeLinecap="round" />
      <circle cx="18" cy="2" r="2.6" fill="#F2B544" />
      {/* Head */}
      <rect x="6" y="8" width="24" height="19" rx="7" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" />
      {/* Visor eyes */}
      <rect x="10.5" y="14" width="15" height="7" rx="3.5" fill={accent} />
      <g className="ac-blink">
        <circle cx="14.5" cy="17.5" r="1.6" fill="#F2B544" />
        <circle cx="21.5" cy="17.5" r="1.6" fill="#F2B544" />
      </g>
      {/* Shoulders */}
      <path d="M9 32c0-3 3.5-5 9-5s9 2 9 5" fill="none" stroke="#C26445" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

type Channel = {
  name: string;
  description: string;
  svg: ReactNode;
};

const CHANNELS: Channel[] = [
  {
    name: "Google Search & Maps",
    description: "Reach customers actively searching for your services on Google.",
    svg: (
      <svg viewBox="0 0 240 104" className="h-full w-full" aria-hidden="true">
        <rect x="10" y="10" width="220" height="84" rx="12" fill="#FFFFFF" stroke="#DCE3EA" strokeWidth="1.5" />
        <rect x="22" y="20" width="152" height="26" rx="13" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
        <g transform="translate(30, 25) scale(0.033)">
          <path fill="#4285F4" d="M256 204.8v107.5h149.6c-6.5 34.4-26.2 63.5-55.8 83l90.2 70c52.7-48.6 83.2-120.2 83.2-205 0-19.8-1.8-38.8-5.1-57.1H256z" />
          <path fill="#34A853" d="M256 512c75.2 0 138.3-24.9 184.4-67.5l-90.2-70c-25 16.8-57 26.7-94.2 26.7-72.4 0-133.7-48.9-155.6-114.6l-93.2 72.1C52.6 452.9 147.6 512 256 512z" />
          <path fill="#FBBC05" d="M100.4 326.6c-5.6-16.8-8.8-34.7-8.8-53.2s3.2-36.4 8.8-53.2l-93.2-72.1C2.6 186.4 0 223.7 0 273.4s2.6 87 7.2 125.3l93.2-72.1z" />
          <path fill="#EA4335" d="M256 101.6c40.9 0 77.6 14.1 106.5 41.7l79.9-79.9C394.1 18.2 331.1 0 256 0 147.6 0 52.6 59.1 7.2 148.1l93.2 72.1c21.9-65.7 83.2-118.6 155.6-118.6z" />
        </g>
        <rect x="56" y="30" width="96" height="6" rx="3" fill="#CBD5E1" />
        <rect x="22" y="56" width="28" height="15" rx="5" fill="#1F2C3C" />
        <text x="36" y="66.5" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700">Ad</text>
        <rect x="58" y="57" width="106" height="6" rx="3" fill="#C26445" />
        <rect x="58" y="68" width="76" height="5" rx="2.5" fill="#CBD5E1" />
        <circle cx="200" cy="64" r="14" fill="#FEF7E6" className="ac-pulse-ring" />
        <circle cx="200" cy="64" r="10" fill="#FEF7E6" stroke="#F2B544" strokeWidth="1.5" />
        <path d="M200 58a4 4 0 0 0-4 4c0 3 4 7.5 4 7.5s4-4.5 4-7.5a4 4 0 0 0-4-4Z" fill="#C26445" />
        <MiniBot x={180} y={12} scale={0.95} accent="#1F2C3C" />
      </svg>
    ),
  },
  {
    name: "Meta (Facebook & Instagram)",
    description: "Run targeted visual ads and lead forms inside social feeds.",
    svg: (
      <svg viewBox="0 0 240 104" className="h-full w-full" aria-hidden="true">
        <rect x="14" y="10" width="212" height="84" rx="12" fill="#FFFFFF" stroke="#DCE3EA" strokeWidth="1.5" />
        <path
          d="M58 37c-6.8 0-12.5 6.6-12.5 15s5.7 15 12.5 15c5.5 0 9.6-4.2 13.6-11l3.7-6.3 3.7 6.3c4 6.8 8.1 11 13.6 11 6.8 0 12.5-6.6 12.5-15S96.4 37 89.6 37c-5.5 0-9.6 4.2-13.6 11l-3.7 6.3-3.7-6.3c-4-6.8-8.1-11-12.6-11Z"
          fill="none"
          stroke="#0668E1"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="ac-wave"
        />
        <rect x="116" y="24" width="70" height="6.5" rx="3.25" fill="#1F2C3C" />
        <rect x="116" y="36" width="52" height="5" rx="2.5" fill="#CBD5E1" />
        <rect x="116" y="50" width="96" height="28" rx="8" fill="#FFFFFF" stroke="#DCE3EA" strokeWidth="1.2" />
        <rect x="126" y="60" width="46" height="7" rx="3.5" fill="#C26445" />
        <rect x="178" y="60" width="24" height="7" rx="3.5" fill="#F2B544" />
        <MiniBot x={184} y={12} scale={0.92} accent="#0668E1" />
      </svg>
    ),
  },
  {
    name: "YouTube Ads",
    description: "Show video ads to viewers watching content related to your business.",
    svg: (
      <svg viewBox="0 0 240 104" className="h-full w-full" aria-hidden="true">
        <rect x="14" y="10" width="212" height="84" rx="12" fill="#FFFFFF" stroke="#DCE3EA" strokeWidth="1.5" />
        <rect x="26" y="18" width="188" height="54" rx="8" fill="#1F2C3C" />
        <rect x="94" y="29" width="52" height="33" rx="9" fill="#FF0000" className="ac-float" />
        <polygon points="114,37 130,45.5 114,54" fill="#FFFFFF" />
        <rect x="26" y="79" width="188" height="4.5" rx="2.25" fill="#E2E8F0" />
        <rect x="26" y="79" width="76" height="4.5" rx="2.25" fill="#F2B544" />
        <circle cx="102" cy="81.25" r="4.5" fill="#F2B544" />
        <rect x="168" y="54" width="38" height="12" rx="4" fill="#FFFFFF" fillOpacity="0.94" />
        <text x="187" y="62.5" textAnchor="middle" fill="#1F2C3C" fontSize="7" fontWeight="700">Skip</text>
      </svg>
    ),
  },
  {
    name: "TikTok Ads",
    description: "Capture attention with short-form vertical video ads.",
    svg: (
      <svg viewBox="0 0 240 104" className="h-full w-full" aria-hidden="true">
        <rect x="82" y="8" width="76" height="88" rx="14" fill="#FFFFFF" stroke="#1F2C3C" strokeWidth="2.5" />
        <rect x="89" y="15" width="62" height="74" rx="9" fill="#1F2C3C" />
        <line x1="92" y1="22" x2="148" y2="22" stroke="#F2B544" strokeWidth="2" className="ac-scan" />
        <path
          d="M120 27h6.5a8.5 8.5 0 0 0 8.5 8.5v6.5a15 15 0 0 1-8.5-2.7V58a10.5 10.5 0 1 1-10.5-10.5c1.2 0 2.4.2 3.5.6v6.8a4.4 4.4 0 1 0 3 4.1V27Z"
          fill="#25F4EE"
          transform="translate(-2, -1.2)"
        />
        <path
          d="M120 27h6.5a8.5 8.5 0 0 0 8.5 8.5v6.5a15 15 0 0 1-8.5-2.7V58a10.5 10.5 0 1 1-10.5-10.5c1.2 0 2.4.2 3.5.6v6.8a4.4 4.4 0 1 0 3 4.1V27Z"
          fill="#FE2C55"
          transform="translate(2, 1.2)"
        />
        <path
          d="M120 27h6.5a8.5 8.5 0 0 0 8.5 8.5v6.5a15 15 0 0 1-8.5-2.7V58a10.5 10.5 0 1 1-10.5-10.5c1.2 0 2.4.2 3.5.6v6.8a4.4 4.4 0 1 0 3 4.1V27Z"
          fill="#FFFFFF"
        />
        <MiniBot x={168} y={34} scale={1.05} accent="#C26445" />
      </svg>
    ),
  },
  {
    name: "LinkedIn Ads",
    description: "Target decision-makers by job title, industry, and company size.",
    svg: (
      <svg viewBox="0 0 240 104" className="h-full w-full" aria-hidden="true">
        <rect x="14" y="10" width="212" height="84" rx="12" fill="#FFFFFF" stroke="#DCE3EA" strokeWidth="1.5" />
        <rect x="26" y="22" width="36" height="36" rx="8" fill="#0A66C2" />
        <path
          fill="#FFFFFF"
          d="M37.5 36h4v13.6h-4V36Zm2-6.5a2.35 2.35 0 1 1 0 4.7 2.35 2.35 0 0 1 0-4.7Zm4.6 6.5h3.9v1.9h.1c.5-1 1.9-2.2 3.9-2.2 4.1 0 4.9 2.7 4.9 6.2v7.1h-4v-6.3c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3v6.4h-4.4V36Z"
        />
        <rect x="74" y="25" width="96" height="7" rx="3.5" fill="#1F2C3C" />
        <rect x="74" y="38" width="70" height="5.5" rx="2.75" fill="#CBD5E1" />
        <rect x="26" y="66" width="52" height="14" rx="7" fill="#FFFFFF" stroke="#DCE3EA" strokeWidth="1.2" />
        <rect x="84" y="66" width="52" height="14" rx="7" fill="#FEF7E6" stroke="#F2B544" strokeWidth="1" />
        <rect x="142" y="66" width="56" height="14" rx="7" fill="#C26445" />
        <MiniBot x={182} y={14} scale={0.92} accent="#455A65" />
      </svg>
    ),
  },
  {
    name: "Display & Retargeting",
    description: "Re-engage past website visitors with reminder ads across the web.",
    svg: (
      <svg viewBox="0 0 240 104" className="h-full w-full" aria-hidden="true">
        <rect x="14" y="16" width="84" height="72" rx="10" fill="#FFFFFF" stroke="#DCE3EA" strokeWidth="1.5" />
        <rect x="24" y="26" width="64" height="9" rx="3.5" fill="#F1F5F9" />
        <rect x="24" y="42" width="30" height="36" rx="5" fill="#F8FAFC" stroke="#E2E8F0" />
        <rect x="60" y="42" width="28" height="16" rx="4" fill="#F2B544" />
        <rect x="60" y="62" width="28" height="16" rx="4" fill="#CBD5E1" />

        <path d="M104 40 C116 24, 126 24, 136 40" fill="none" stroke="#C26445" strokeWidth="2.4" strokeLinecap="round" className="ac-wave" />
        <path d="M136 64 C126 80, 116 80, 104 64" fill="none" stroke="#1F2C3C" strokeWidth="2.4" strokeLinecap="round" className="ac-wave" />
        <polygon points="136,40 130,32 139,31" fill="#C26445" />
        <polygon points="104,64 110,72 101,73" fill="#1F2C3C" />

        <rect x="142" y="16" width="84" height="72" rx="10" fill="#FFFFFF" stroke="#DCE3EA" strokeWidth="1.5" />
        <rect x="152" y="26" width="64" height="26" rx="5" fill="#FDF1EC" stroke="#C26445" strokeWidth="1.1" />
        <rect x="162" y="36" width="44" height="6" rx="3" fill="#C26445" />
        <rect x="152" y="60" width="64" height="6" rx="3" fill="#CBD5E1" />
        <rect x="152" y="70" width="42" height="6" rx="3" fill="#E2E8F0" />
      </svg>
    ),
  },
];

export default function AdChannelsSection() {
  return (
    <section
      aria-labelledby="ad-channels-heading"
      style={{ fontFamily: BODY }}
      className="w-full bg-white py-14 text-[#1F2C3C] sm:py-20"
    >
      <style>{MOTION_CSS}</style>
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <h2
          id="ad-channels-heading"
          style={{ fontFamily: HEADING }}
          className="text-center text-3xl font-extrabold tracking-tight text-[#1F2C3C] sm:text-4xl"
        >
          What channels we use to run ads
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CHANNELS.map((ch) => (
            <article key={ch.name} className={CARD}>
              <div className={VISUAL_BOX}>{ch.svg}</div>
              <h3 style={{ fontFamily: HEADING }} className="text-base font-bold text-[#1F2C3C]">
                {ch.name}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#455A65]">
                {ch.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}