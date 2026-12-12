"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect, useState } from "react";

const FALLBACK_LINK = "ayubliaqat495/30min";

// Accepts "ayubliaqat495/30min" or a full "https://cal.com/ayubliaqat495/30min"
const CAL_LINK = (process.env.NEXT_PUBLIC_CAL_LINK || FALLBACK_LINK)
  .trim()
  .replace(/^https?:\/\/(www\.|app\.)?cal\.com\//i, "")
  .replace(/^\/+|\/+$/g, "");

const NAMESPACE = "axeltech-meeting";

const MESSAGES = [
  "Hiii! I'm your assistant.",
  "Let's select your meeting.",
  "Pick a date and time below.",
  "I'll see you there!",
];

export default function BookMeetingSection() {
  const [msg, setMsg] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setMsg((i) => (i + 1) % MESSAGES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: NAMESPACE });
      cal("ui", {
        theme: "light",
        hideEventTypeDetails: false,
        layout: "month_view",
        cssVarsPerTheme: {
          light: { "cal-brand": "#C26445" },
          dark: { "cal-brand": "#C26445" },
        },
      });
    })();
  }, []);

  return (
    <section
      id="book-a-meeting"
      aria-labelledby="book-meeting-heading"
      className="w-full bg-white px-4 py-8 text-[#1F2F40] sm:px-8 sm:py-12 lg:px-12"
    >
      <style>{`
        @keyframes bookFloat {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -6px, 0); }
        }
        @keyframes bookBlink {
          0%, 93%, 100% { transform: scaleY(1); }
          96% { transform: scaleY(.12); }
        }
        @keyframes bookPop {
          from { opacity: 0; transform: translateX(6px); }
          to { opacity: 1; transform: none; }
        }
        .book-float { animation: bookFloat 5s ease-in-out infinite; }
        .book-blink {
          transform-box: fill-box;
          transform-origin: center;
          animation: bookBlink 5s ease-in-out infinite;
        }
        .book-pop { animation: bookPop .45s cubic-bezier(.22,1,.36,1); }
        @media (prefers-reduced-motion: reduce) {
          .book-float, .book-blink, .book-pop { animation: none !important; }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1100px]">
        <h2 id="book-meeting-heading" className="sr-only">
          Book a meeting
        </h2>

        {/* Robot + card pointing at the robot */}
        <div className="mx-auto flex w-full max-w-[520px] items-center justify-center gap-3 sm:gap-5">
          <svg
            viewBox="0 0 240 240"
            className="block h-auto w-[110px] shrink-0 overflow-visible sm:w-[150px]"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="A friendly assistant robot inviting you to book a meeting"
          >
            <defs>
              <linearGradient id="bookBlobGrad" x1=".85" y1=".05" x2=".2" y2="1">
                <stop offset="0%" stopColor="#62787F" />
                <stop offset="50%" stopColor="#455A65" />
                <stop offset="100%" stopColor="#1F2C3C" />
              </linearGradient>
              <linearGradient id="bookMetal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="55%" stopColor="#e7edf1" />
                <stop offset="100%" stopColor="#9eafbd" />
              </linearGradient>
              <linearGradient id="bookDark" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#405767" />
                <stop offset="100%" stopColor="#172a39" />
              </linearGradient>
            </defs>

            <path
              d="M30 130 C20 60 90 18 160 30 C220 40 236 110 220 170 C204 224 130 238 78 218 C42 204 34 166 30 130Z"
              fill="url(#bookBlobGrad)"
            />

            <g className="book-float">
              <path d="M120 44V26" stroke="#9eafbd" strokeWidth="4" strokeLinecap="round" />
              <circle cx="120" cy="20" r="7" fill="#F2B544" />

              <path
                d="M78 226 Q78 150 120 144 Q162 150 162 226 Z"
                fill="url(#bookMetal)"
                stroke="#8295a4"
                strokeWidth="2"
              />
              <circle cx="120" cy="184" r="12" fill="url(#bookDark)" />
              <circle cx="120" cy="184" r="6" fill="#F2B544" />

              <rect x="70" y="44" width="100" height="90" rx="34" fill="url(#bookMetal)" stroke="#8295a4" strokeWidth="2" />
              <rect x="60" y="72" width="14" height="32" rx="7" fill="url(#bookDark)" />
              <rect x="166" y="72" width="14" height="32" rx="7" fill="url(#bookDark)" />

              <rect x="82" y="58" width="76" height="60" rx="22" fill="#172a39" stroke="#F2B544" strokeOpacity=".45" strokeWidth="1.5" />
              <ellipse className="book-blink" cx="104" cy="82" rx="6" ry="8" fill="#FFE7A8" />
              <ellipse className="book-blink" cx="136" cy="82" rx="6" ry="8" fill="#FFE7A8" />
              <path d="M107 100Q120 110 133 100" fill="none" stroke="#F2B544" strokeWidth="3" strokeLinecap="round" />
            </g>
          </svg>

          {/* Card with tail pointing left at the robot */}
          <div
            className="relative flex min-h-[60px] flex-1 items-center rounded-2xl border border-[#1F2F40]/10 bg-white px-4 py-3 shadow-[0_8px_24px_rgba(31,47,64,.1)] sm:px-5"
            aria-live="polite"
          >
            <span
              className="absolute -left-[7px] top-1/2 size-3.5 -translate-y-1/2 rotate-45 border-b border-l border-[#1F2F40]/10 bg-white"
              aria-hidden="true"
            />
            <p
              key={msg}
              className="book-pop text-sm font-semibold text-[#1F2F40] sm:text-base"
            >
              {MESSAGES[msg]}
            </p>
          </div>
        </div>

        {/* Calendar */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-[#1F2F40]/10 bg-white sm:mt-8">
          {/* Bottom clipped to hide the Cal.com branding line */}
          <div className="h-[700px] w-full overflow-hidden sm:h-[640px] lg:h-[600px]">
            <div className="h-[760px] w-full sm:h-[700px] lg:h-[660px]">
              <Cal
                key={CAL_LINK}
                namespace={NAMESPACE}
                calLink={CAL_LINK}
                style={{ width: "100%", height: "100%", overflow: "auto" }}
                config={{ layout: "month_view", theme: "light" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}