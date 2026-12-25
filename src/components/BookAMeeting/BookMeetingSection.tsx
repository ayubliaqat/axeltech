"use client";

import { useEffect, useState } from "react";

const CAL_LINK = (process.env.NEXT_PUBLIC_CAL_LINK || "ayubliaqat495/30min")
  .trim()
  .replace(/^https?:\/\/(www\.|app\.)?cal\.com\//i, "")
  .replace(/^\/+|\/+$/g, "");

const HEADING_FONT = "var(--font-manrope), Manrope, sans-serif";
const LIMB = "#8FA3AE";

const LINES = [
  "Hi there! Ready for our meeting?",
  "Pick a date and time that suits you.",
  "We'll take it from there.",
];

function CallingRobot() {
  return (
    <svg viewBox="-10 0 140 140" className="h-full w-full" fill="none" aria-hidden>
      {/* antenna and ears */}
      <line x1="60" y1="11" x2="60" y2="25" stroke={LIMB} strokeWidth="3" strokeLinecap="round" />
      <circle cx="60" cy="8" r="4.5" fill="#F2B544" className="motion-safe:animate-pulse" />
      <rect x="21" y="40" width="8" height="16" rx="4" fill="#C26445" />
      <rect x="91" y="40" width="8" height="16" rx="4" fill="#C26445" />

      {/* head and face */}
      <rect x="28" y="24" width="64" height="48" rx="15" fill="#E7ECF0" />
      <rect x="34" y="31" width="52" height="33" rx="11" fill="#1F2C3C" />
      <g className="motion-safe:animate-[bm-blink_4s_infinite]" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
        <circle cx="49" cy="46" r="5.5" fill="#F2B544" />
        <circle cx="71" cy="46" r="5.5" fill="#F2B544" />
      </g>
      <path d="M52 56 Q60 62 68 56" stroke="#F2B544" strokeWidth="2.6" strokeLinecap="round" />

      {/* body and legs */}
      <rect x="36" y="76" width="48" height="38" rx="12" fill="#C26445" />
      <rect x="47" y="87" width="26" height="14" rx="5" fill="#1F2C3C" opacity="0.2" />
      <circle cx="60" cy="94" r="5" fill="#F2B544" />
      <rect x="43" y="114" width="11" height="14" rx="4" fill={LIMB} />
      <rect x="66" y="114" width="11" height="14" rx="4" fill={LIMB} />
      <rect x="39" y="125" width="19" height="8" rx="4" fill="#1F2C3C" />
      <rect x="62" y="125" width="19" height="8" rx="4" fill="#1F2C3C" />

      {/* arms and ringing phone */}
      <path d="M36 86 L24 100" stroke={LIMB} strokeWidth="8" strokeLinecap="round" />
      <path d="M84 86 L99 70" stroke={LIMB} strokeWidth="8" strokeLinecap="round" />
      <g className="motion-safe:animate-[bm-ring_1.6s_ease-in-out_infinite]" style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}>
        <rect x="97" y="43" width="13" height="27" rx="3.5" fill="#1F2C3C" />
        <rect x="99.5" y="46" width="8" height="17" rx="2" fill="#F2B544" />
        <circle cx="103.5" cy="66.5" r="1.2" fill={LIMB} />
      </g>
      <circle cx="100" cy="70" r="4.5" fill={LIMB} />

      {/* signal arcs */}
      <g stroke="#C26445" strokeWidth="2.2" strokeLinecap="round">
        <path d="M114.5 50 Q118.5 56.5 114.5 63" className="motion-safe:animate-[bm-wave_1.2s_ease-in-out_infinite]" />
        <path d="M119 45.5 Q125.5 56.5 119 67.5" className="motion-safe:animate-[bm-wave_1.2s_ease-in-out_0.25s_infinite]" />
      </g>
    </svg>
  );
}

export default function BookMeetingSection() {
  const [line, setLine] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setLine((l) => (l + 1) % LINES.length), 3400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="book-a-meeting"
      aria-labelledby="book-meeting-heading"
      className="w-full bg-white px-4 pb-10 pt-4 sm:px-8"
    >
      <style>{`
        @keyframes bm-bob { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-6px) } }
        @keyframes bm-blink { 0%,94%,100% { transform: scaleY(1) } 97% { transform: scaleY(.1) } }
        @keyframes bm-ring { 0%,50%,100% { transform: rotate(0) } 10%,30% { transform: rotate(-9deg) } 20%,40% { transform: rotate(9deg) } }
        @keyframes bm-wave { 0%,100% { opacity: .2 } 50% { opacity: 1 } }
        @keyframes bm-pop { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: none } }
      `}</style>

      <div className="mx-auto max-w-4xl">
        {/* Robot left, text right, kept close */}
        <div className="flex items-center justify-center gap-3 sm:gap-5">
          <div className="h-28 w-28 shrink-0 motion-safe:animate-[bm-bob_3.2s_ease-in-out_infinite] sm:h-40 sm:w-40">
            <CallingRobot />
          </div>

          <div className="min-w-0 max-w-md">
            <p style={{ fontFamily: HEADING_FONT }} className="text-xs font-bold uppercase tracking-widest text-[#C26445]">
              Let&apos;s talk
            </p>
            <h2 id="book-meeting-heading" style={{ fontFamily: HEADING_FONT }} className="mt-1 text-2xl font-bold text-[#1F2C3C] sm:text-4xl">
              Book a meeting
            </h2>
            <div className="relative mt-3 flex min-h-[56px] items-center rounded-2xl bg-[#1F2C3C] px-4 py-2.5 text-sm font-medium text-white">
              <span className="absolute -left-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 bg-[#1F2C3C]" aria-hidden />
              <p key={line} className="motion-safe:animate-[bm-pop_0.4s_ease-out]">
                {LINES[line]}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4">
          {/* Cal.com calendar, below */}
          <div className="w-full overflow-hidden rounded-2xl bg-white p-2 shadow-[0_24px_64px_-16px_rgba(31,44,60,0.22)] ring-1 ring-[#455A65]/20">
            {/* Fixed-height frame: its contents scroll inside it */}
            <iframe
              src={`https://cal.com/${CAL_LINK}?layout=month_view&theme=light`}
              title="Choose a date and time for your meeting"
              className="block h-[650px] max-h-[85svh] w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}