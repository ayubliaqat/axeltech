"use client";

import { useEffect, useRef, useState } from "react";

const challenges = [
  "Low Visibility",
  "Weak Digital Presence",
  "Marketing That Falls Flat",
  "Stalled Growth",
];

export default function BusinessChallenges() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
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
        @keyframes bcPing {
          0% { transform: scale(1); opacity: 0.5; }
          100% { transform: scale(2.6); opacity: 0; }
        }
        @keyframes bcQFloat {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(var(--r, 0deg)); }
          50% { transform: translate3d(0, -12px, 0) rotate(calc(var(--r, 0deg) + 8deg)); }
        }
        @keyframes bcBob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        @keyframes bcSweat {
          0% { transform: translateY(0); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateY(26px); opacity: 0; }
        }
        @keyframes bcDrift {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-8px) rotate(2deg); }
        }
        @keyframes bcBubble {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.06); }
        }
        @keyframes bcDraw {
          from { stroke-dashoffset: 120; }
          to { stroke-dashoffset: 0; }
        }

        .bc-reveal {
          opacity: 0;
          transform: translateY(24px);
          filter: blur(6px);
          transition:
            opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.8s cubic-bezier(0.22, 1, 0.36, 1),
            filter 0.8s cubic-bezier(0.22, 1, 0.36, 1);
          transition-delay: var(--d, 0s);
        }
        .bc-reveal-right {
          opacity: 0;
          transform: translateX(40px) scale(0.96);
          filter: blur(6px);
          transition:
            opacity 1s cubic-bezier(0.22, 1, 0.36, 1),
            transform 1s cubic-bezier(0.22, 1, 0.36, 1),
            filter 1s cubic-bezier(0.22, 1, 0.36, 1);
          transition-delay: var(--d, 0s);
        }
        .bc-in .bc-reveal,
        .bc-in .bc-reveal-right {
          opacity: 1;
          transform: none;
          filter: blur(0);
        }

        .bc-li { transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1); }
        .bc-li:hover { transform: translateX(6px); }
        .bc-dot { position: relative; }
        .bc-dot::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          background: inherit;
          animation: bcPing 2.4s ease-out infinite;
        }

        .bc-svg-el { transform-box: fill-box; transform-origin: center; }
        .bc-q { animation: bcQFloat 5s ease-in-out infinite; }
        .bc-q1 { --r: -12deg; }
        .bc-q2 { --r: 10deg; animation-delay: -1.2s; animation-duration: 6s; }
        .bc-q3 { --r: -6deg; animation-delay: -2.4s; animation-duration: 4.6s; }
        .bc-q4 { --r: 14deg; animation-delay: -0.6s; animation-duration: 5.6s; }
        .bc-char { animation: bcBob 4.5s ease-in-out infinite; }
        .bc-sweat { animation: bcSweat 2.6s ease-in infinite; }
        .bc-drift { animation: bcDrift 6s ease-in-out infinite; }
        .bc-bubble { animation: bcBubble 3.4s ease-in-out infinite; }
        .bc-line { stroke-dasharray: 120; stroke-dashoffset: 120; }
        .bc-in .bc-line { animation: bcDraw 1.4s ease-out 1s forwards; }

        @media (prefers-reduced-motion: reduce) {
          .bc-reveal, .bc-reveal-right {
            opacity: 1 !important;
            transform: none !important;
            filter: none !important;
            transition: none !important;
          }
          .bc-q, .bc-char, .bc-sweat, .bc-drift, .bc-bubble,
          .bc-dot::after { animation: none !important; }
          .bc-line { stroke-dashoffset: 0 !important; animation: none !important; }
          .bc-li, .bc-li:hover { transition: none !important; transform: none; }
        }
      `}</style>

      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-12 lg:px-12 xl:gap-16 xl:px-16">
        {/* Left: content */}
        <div className="text-left">
          <h2
            id="business-challenges-heading"
            className="bc-reveal text-burnt-orange"
            style={{ ["--d" as string]: "0s" }}
          >
            What stops businesses growing?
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

          <ul className="mt-5 flex flex-col gap-3">
            {challenges.map((title, i) => (
              <li
                key={title}
                className="bc-reveal"
                style={{ ["--d" as string]: `${0.3 + i * 0.1}s` }}
              >
                <div className="bc-li flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="bc-dot h-2 w-2 shrink-0 rounded-full bg-burnt-orange"
                    style={{ animationDelay: `${i * 0.3}s` }}
                  />
                  <span className="text-sm font-normal text-navy">{title}</span>
                </div>
              </li>
            ))}
          </ul>

          <p
            className="bc-reveal mt-5 text-sm font-normal text-slate"
            style={{ ["--d" as string]: "0.75s" }}
          >
            These challenges shouldn&apos;t hold your business back, and with
            the right strategy, they won&apos;t.
          </p>
        </div>

        {/* Right: illustration */}
        <div
          className="bc-reveal-right mx-auto w-full max-w-[440px] lg:ml-auto lg:mr-0"
          style={{ ["--d" as string]: "0.3s" }}
        >
          <svg
            viewBox="0 0 480 400"
            className="h-auto w-full"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Illustration of a businessman in a suit puzzled by his laptop, surrounded by question marks"
          >
            {/* Backdrop */}
            <circle cx="240" cy="190" r="165" fill="var(--amber)" opacity="0.12" />
            <circle cx="240" cy="190" r="115" fill="var(--burnt-orange)" opacity="0.07" />

            {/* Floating question marks */}
            <text className="bc-svg-el bc-q bc-q1" x="70" y="130" fontSize="52" fontWeight="800" fill="var(--amber)" fontFamily="inherit">?</text>
            <text className="bc-svg-el bc-q bc-q2" x="36" y="230" fontSize="34" fontWeight="800" fill="var(--slate)" fontFamily="inherit">?</text>
            <text className="bc-svg-el bc-q bc-q3" x="378" y="150" fontSize="56" fontWeight="800" fill="var(--burnt-orange)" fontFamily="inherit">?</text>
            <text className="bc-svg-el bc-q bc-q4" x="418" y="250" fontSize="32" fontWeight="800" fill="var(--amber)" fontFamily="inherit">?</text>
            <text className="bc-svg-el bc-q bc-q2" x="150" y="52" fontSize="30" fontWeight="800" fill="var(--burnt-orange)" fontFamily="inherit">?</text>

            {/* Declining chart card */}
            <g className="bc-svg-el bc-drift">
              <rect x="352" y="36" width="92" height="64" rx="10" fill="var(--white)" stroke="var(--slate)" strokeOpacity="0.25" strokeWidth="2" />
              <rect x="362" y="46" width="30" height="5" rx="2.5" fill="var(--slate)" opacity="0.35" />
              <polyline className="bc-line" points="364,64 382,74 398,68 414,86 432,90" fill="none" stroke="var(--burnt-orange)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </g>

            {/* Thought bubble */}
            <g className="bc-svg-el bc-bubble">
              <circle cx="190" cy="108" r="4.5" fill="var(--white)" stroke="var(--slate)" strokeOpacity="0.35" strokeWidth="2" />
              <circle cx="178" cy="92" r="7" fill="var(--white)" stroke="var(--slate)" strokeOpacity="0.35" strokeWidth="2" />
              <ellipse cx="142" cy="62" rx="40" ry="26" fill="var(--white)" stroke="var(--slate)" strokeOpacity="0.35" strokeWidth="2" />
            </g>

            {/* Desk */}
            <rect x="30" y="350" width="420" height="12" rx="6" fill="var(--navy)" />
            <rect x="70" y="362" width="10" height="36" rx="3" fill="var(--hero-middle)" />
            <rect x="400" y="362" width="10" height="36" rx="3" fill="var(--hero-middle)" />

            {/* Businessman */}
            <g className="bc-char">
              {/* Suit shoulders */}
              <path d="M130 352 C130 270 176 236 240 236 C304 236 350 270 350 352 Z" fill="var(--hero-middle)" />
              {/* Shirt and tie */}
              <path d="M220 236 L240 272 L260 236 Z" fill="var(--white)" />
              <polygon points="235,262 245,262 248,276 240,288 232,276" fill="var(--burnt-orange)" />
              {/* Lapels */}
              <path d="M220 236 L202 268 L232 276 Z" fill="var(--navy)" />
              <path d="M260 236 L278 268 L248 276 Z" fill="var(--navy)" />

              {/* Neck */}
              <rect x="228" y="206" width="24" height="30" rx="7" fill="#EBB88F" />
              {/* Ears */}
              <circle cx="198" cy="172" r="8" fill="#F6CFA8" />
              <circle cx="282" cy="172" r="8" fill="#F6CFA8" />
              {/* Head */}
              <circle cx="240" cy="170" r="42" fill="#F6CFA8" />
              {/* Hair */}
              <path d="M198 166 C194 118 286 118 282 166 C272 146 208 146 198 166 Z" fill="var(--navy)" />

              {/* Eyes looking down at the laptop */}
              <ellipse cx="224" cy="174" rx="7.5" ry="6.5" fill="var(--white)" />
              <ellipse cx="256" cy="174" rx="7.5" ry="6.5" fill="var(--white)" />
              <circle cx="225" cy="177" r="3.4" fill="var(--navy)" />
              <circle cx="257" cy="177" r="3.4" fill="var(--navy)" />
              {/* Furrowed brows */}
              <path d="M212 162 L232 156" stroke="var(--navy)" strokeWidth="3.6" strokeLinecap="round" />
              <path d="M268 162 L248 156" stroke="var(--navy)" strokeWidth="3.6" strokeLinecap="round" />
              {/* Mouth */}
              <path d="M229 195 Q240 189 251 195" fill="none" stroke="var(--navy)" strokeWidth="3.2" strokeLinecap="round" />

              {/* Hand on chin */}
              <path d="M330 346 C372 318 350 232 270 204" fill="none" stroke="var(--hero-middle)" strokeWidth="24" strokeLinecap="round" />
              <circle cx="266" cy="202" r="12" fill="#F6CFA8" />

              {/* Sweat drop */}
              <g className="bc-sweat">
                <path d="M292 132 C292 132 284 143 284 148 a8 8 0 0 0 16 0 C300 143 292 132 292 132 Z" fill="#BFE3F5" />
              </g>
            </g>

            {/* Laptop (back faces the viewer) */}
            <rect x="160" y="284" width="160" height="68" rx="8" fill="var(--slate)" />
            <rect x="160" y="284" width="160" height="68" rx="8" fill="none" stroke="var(--navy)" strokeOpacity="0.35" strokeWidth="2" />
            <circle cx="240" cy="318" r="8" fill="var(--amber)" />
            <rect x="142" y="350" width="196" height="8" rx="4" fill="var(--navy)" />
          </svg>
        </div>
      </div>
    </section>
  );
}