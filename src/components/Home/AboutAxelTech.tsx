"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type RevealStyle = CSSProperties & {
  "--delay"?: string;
};

type ReasonGraphicKind = "strategy" | "team" | "speed" | "clarity" | "support";

const reasons: {
  title: string;
  icon: ReasonGraphicKind;
}[] = [
  {
    title: "Strategy first, so every choice has a purpose",
    icon: "strategy",
  },
  {
    title: "Design, tech and marketing in one team",
    icon: "team",
  },
  {
    title: "Fast, clean, search-ready websites",
    icon: "speed",
  },
  {
    title: "Honest advice, no jargon",
    icon: "clarity",
  },
  {
    title: "Support after launch, as you grow",
    icon: "support",
  },
];

function ReasonCardGraphic({ kind }: { kind: ReasonGraphicKind }) {
  return (
    <svg
      viewBox="0 0 112 72"
      aria-hidden="true"
      className="h-16 w-24 shrink-0 select-none sm:h-20 sm:w-28"
    >
      <defs>
        <linearGradient id={`wu-glass-${kind}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="55%" stopColor="#F7F8FA" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#1F2C3C" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id={`wu-accent-${kind}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F2B544" />
          <stop offset="100%" stopColor="#C26445" />
        </linearGradient>
      </defs>

      <ellipse cx="62" cy="64" rx="34" ry="4.5" fill="#1F2C3C" opacity="0.1" />

      {kind === "strategy" && (
        <g transform="rotate(-5 56 36)">
          <rect
            x="14"
            y="13"
            width="84"
            height="46"
            rx="11"
            fill={`url(#wu-glass-${kind})`}
            stroke="#1F2C3C"
            strokeOpacity="0.14"
            strokeWidth="1.2"
          />
          <circle
            cx="38"
            cy="36"
            r="15"
            fill="none"
            stroke="#455A65"
            strokeOpacity="0.28"
            strokeWidth="2.4"
          />
          <circle
            cx="38"
            cy="36"
            r="9"
            fill="none"
            stroke="#C26445"
            strokeWidth="2.2"
          />
          <circle cx="38" cy="36" r="3.5" fill="#F2B544" />
          <path
            d="M59 26 H86"
            stroke="#1F2C3C"
            strokeOpacity="0.45"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M59 36 H79"
            stroke="#C26445"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M59 46 H83"
            stroke="#F2B544"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>
      )}

      {kind === "team" && (
        <g transform="rotate(-5 56 36)">
          <rect
            x="13"
            y="16"
            width="38"
            height="40"
            rx="9"
            fill={`url(#wu-glass-${kind})`}
            stroke="#1F2C3C"
            strokeOpacity="0.14"
            strokeWidth="1.2"
          />
          <circle cx="32" cy="31" r="6" fill="#1F2C3C" fillOpacity="0.75" />
          <path d="M22 47 Q32 39 42 47" fill="#C26445" />
          <rect
            x="45"
            y="13"
            width="38"
            height="40"
            rx="9"
            fill="#FFFFFF"
            stroke="#455A65"
            strokeOpacity="0.2"
            strokeWidth="1.2"
          />
          <circle cx="64" cy="28" r="6" fill="#C26445" />
          <path d="M54 44 Q64 36 74 44" fill="#F2B544" />
          <rect
            x="66"
            y="24"
            width="34"
            height="34"
            rx="8"
            fill="#F7F8FA"
            stroke="#1F2C3C"
            strokeOpacity="0.14"
          />
          <rect
            x="73"
            y="34"
            width="20"
            height="4"
            rx="2"
            fill="#1F2C3C"
            fillOpacity="0.55"
          />
          <rect x="73" y="43" width="14" height="4" rx="2" fill="#F2B544" />
        </g>
      )}

      {kind === "speed" && (
        <g transform="rotate(-5 56 36)">
          <rect
            x="14"
            y="14"
            width="84"
            height="44"
            rx="11"
            fill={`url(#wu-glass-${kind})`}
            stroke="#1F2C3C"
            strokeOpacity="0.14"
            strokeWidth="1.2"
          />
          <rect
            x="22"
            y="21"
            width="68"
            height="7"
            rx="3.5"
            fill="#1F2C3C"
            fillOpacity="0.12"
          />
          <circle cx="28" cy="24.5" r="1.5" fill="#C26445" />
          <circle cx="33" cy="24.5" r="1.5" fill="#F2B544" />
          <path
            d="M42 33 L35 44 H41 L39 53 L49 41 H43 Z"
            fill={`url(#wu-accent-${kind})`}
          />
          <rect
            x="57"
            y="36"
            width="28"
            height="4.5"
            rx="2.25"
            fill="#455A65"
            fillOpacity="0.4"
          />
          <rect
            x="57"
            y="45"
            width="20"
            height="4.5"
            rx="2.25"
            fill="#1F2C3C"
            fillOpacity="0.65"
          />
        </g>
      )}

      {kind === "clarity" && (
        <g transform="rotate(-5 56 36)">
          <rect
            x="14"
            y="14"
            width="84"
            height="44"
            rx="11"
            fill={`url(#wu-glass-${kind})`}
            stroke="#1F2C3C"
            strokeOpacity="0.14"
            strokeWidth="1.2"
          />
          <path
            d="M24 25 H56 C60 25 63 28 63 32 V37 C63 41 60 44 56 44 H36 L27 51 V44 H24 C21 44 19 41 19 37 V32 C19 28 21 25 24 25 Z"
            fill="#FFFFFF"
            stroke="#455A65"
            strokeOpacity="0.3"
            strokeWidth="1.3"
          />
          <path
            d="M34 34.5 L39 39.5 L49 29.5"
            fill="none"
            stroke={`url(#wu-accent-${kind})`}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="70"
            y="27"
            width="20"
            height="4.5"
            rx="2.25"
            fill="#1F2C3C"
            fillOpacity="0.45"
          />
          <rect
            x="70"
            y="36"
            width="15"
            height="4.5"
            rx="2.25"
            fill="#F2B544"
          />
        </g>
      )}

      {kind === "support" && (
        <g transform="rotate(-5 56 36)">
          <rect
            x="14"
            y="14"
            width="84"
            height="44"
            rx="11"
            fill={`url(#wu-glass-${kind})`}
            stroke="#1F2C3C"
            strokeOpacity="0.14"
            strokeWidth="1.2"
          />
          <path
            d="M38 22 L49 27 V37 C49 44 44 49 38 52 C32 49 27 44 27 37 V27 Z"
            fill={`url(#wu-accent-${kind})`}
          />
          <path
            d="M34 36.5 L37 39.5 L43.5 32.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="57,46 67,39 75,42 89,29"
            fill="none"
            stroke="#1F2C3C"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="89"
            cy="29"
            r="3.2"
            fill="#F2B544"
            stroke="#1F2C3C"
            strokeWidth="1.5"
          />
        </g>
      )}
    </svg>
  );
}

export default function WhyUsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (inView) return;
    const node = sectionRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => setInView(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [inView]);

  const reveal = (delay: string): RevealStyle => ({
    "--delay": delay,
  });

  return (
    <section
      ref={sectionRef}
      id="why-us"
      aria-labelledby="why-us-heading"
      className={`about-section relative isolate w-full overflow-hidden bg-white px-5 py-10 text-[#1F2C3C] sm:px-8 sm:py-12 lg:px-12 lg:py-16 xl:px-16 ${
        inView ? "about-in" : ""
      }`}
    >
      <style>{`
        @keyframes aboutFloatA {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -12px, 0); }
        }

        @keyframes aboutFloatB {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(8px, 10px, 0); }
        }

        @keyframes aboutFloatC {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-7px, -8px, 0) scale(1.04); }
        }

        @keyframes aboutBlob {
          0%, 100% { transform: scale(1) rotate(0deg); }
          50% { transform: scale(1.02) rotate(-1deg); }
        }

        @keyframes aboutTwinkle {
          0%, 100% {
            opacity: .08;
            transform: scale(.7);
          }
          50% {
            opacity: .85;
            transform: scale(1.5);
          }
        }

        @keyframes aboutBlink {
          0%, 93%, 100% { transform: scaleY(1); }
          96% { transform: scaleY(.12); }
        }

        @keyframes aboutSignal {
          0% {
            transform: scale(.8);
            opacity: .5;
          }
          100% {
            transform: scale(1.7);
            opacity: 0;
          }
        }

        .about-reveal {
          opacity: 0;
          transform: translateY(22px);
          transition:
            opacity .8s cubic-bezier(.22,1,.36,1),
            transform .8s cubic-bezier(.22,1,.36,1);
          transition-delay: var(--delay, 0s);
        }

        .about-in .about-reveal {
          opacity: 1;
          transform: none;
        }

        .about-card {
          transition: transform .3s ease, border-color .3s ease, box-shadow .3s ease;
        }

        .about-card:hover {
          transform: translateY(-2px);
          border-color: rgba(194, 100, 69, 0.35);
          box-shadow: 0 10px 24px rgba(31, 44, 60, 0.08);
        }

        .about-blob {
          transform-box: fill-box;
          transform-origin: center;
          animation: aboutBlob 9s ease-in-out infinite;
        }

        .about-f1 {
          animation: aboutFloatA 7s ease-in-out infinite;
        }

        .about-f2 {
          animation: aboutFloatB 9s ease-in-out infinite;
        }

        .about-f3 {
          animation: aboutFloatC 8s ease-in-out infinite;
        }

        .about-twinkle {
          transform-box: fill-box;
          transform-origin: center;
        }

        .about-tw1 { animation: aboutTwinkle 3.2s ease-in-out infinite; }
        .about-tw2 { animation: aboutTwinkle 4.1s ease-in-out .8s infinite; }
        .about-tw3 { animation: aboutTwinkle 3.6s ease-in-out 1.6s infinite; }
        .about-tw4 { animation: aboutTwinkle 4.6s ease-in-out .4s infinite; }
        .about-tw5 { animation: aboutTwinkle 3.8s ease-in-out 2.2s infinite; }
        .about-tw6 { animation: aboutTwinkle 5s ease-in-out 1.2s infinite; }

        .about-robot-float {
          animation: aboutFloatA 5s ease-in-out infinite;
        }

        .about-robot-secondary {
          animation: aboutFloatB 6s ease-in-out infinite;
        }

        .about-blink {
          transform-box: fill-box;
          transform-origin: center;
          animation: aboutBlink 5s ease-in-out infinite;
        }

        .about-signal {
          animation: aboutSignal 2.4s ease-out infinite;
        }

        .about-visual {
          transition: transform .5s cubic-bezier(.22,1,.36,1);
        }

        .about-visual:hover {
          transform: translateY(-4px);
        }

        @media (prefers-reduced-motion: reduce) {
          .about-reveal {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }

          .about-card,
          .about-card:hover {
            transform: none !important;
            transition: none !important;
          }

          .about-blob,
          .about-f1,
          .about-f2,
          .about-f3,
          .about-twinkle,
          .about-robot-float,
          .about-robot-secondary,
          .about-blink,
          .about-signal {
            animation: none !important;
          }

          .about-visual,
          .about-visual:hover {
            transform: none !important;
          }
        }
      `}</style>

      {/* PURE WHITE BACKGROUND WITH SPARKLES */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <svg
          viewBox="0 0 1600 843"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect width="1600" height="843" fill="#FFFFFF" />
          <circle
            className="about-twinkle about-tw1"
            cx="180"
            cy="160"
            r="2.5"
            fill="#62787F"
          />
          <circle
            className="about-twinkle about-tw2"
            cx="470"
            cy="90"
            r="2"
            fill="#2B424F"
          />
          <circle
            className="about-twinkle about-tw3"
            cx="900"
            cy="120"
            r="2.5"
            fill="#62787F"
          />
          <circle
            className="about-twinkle about-tw4"
            cx="150"
            cy="700"
            r="2"
            fill="#2B424F"
          />
          <circle
            className="about-twinkle about-tw5"
            cx="150"
            cy="430"
            r="2"
            fill="#62787F"
          />
          <circle
            className="about-twinkle about-tw6"
            cx="620"
            cy="770"
            r="2.5"
            fill="#2B424F"
          />
        </svg>
      </div>

      {/* CONTENT */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] items-center gap-8 lg:grid-cols-12 lg:gap-8">
        {/* LEFT: Why us text */}
        <div className="relative z-10 lg:col-span-6">
          <h2
            id="why-us-heading"
            className="about-reveal max-w-xl font-[family-name:var(--font-manrope)] text-[clamp(2rem,3.4vw,3.5rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-[#1F2C3C]"
            style={reveal(".12s")}
          >
            Why choose <span className="text-[#C26445]">AxelTech</span> for your
            business?
          </h2>
          <p
            className="about-reveal mt-2.5 max-w-lg font-[family-name:var(--font-inter)] text-sm font-normal leading-6 text-[#455A65]"
            style={reveal(".2s")}
          >
            Plenty of agencies can build a website. We focus on the work that
            actually helps your business grow, with a team that listens first
            and delivers results you can be proud of.
          </p>

          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {reasons.map((item, index) => (
              <li
                key={item.title}
                className={`about-reveal ${
                  index === reasons.length - 1 ? "sm:col-span-2" : ""
                }`}
                style={reveal(`${0.28 + index * 0.07}s`)}
              >
                <div className="about-card flex h-full items-center justify-between gap-3 rounded-2xl border border-[#455A65]/15 bg-gradient-to-br from-[#FFFFFF] via-[#F7F8FA] to-[#F7F8FA] px-4 py-3 shadow-[0_6px_20px_rgba(31,44,60,0.05)]">
                  <p className="min-w-0 pr-1 font-[family-name:var(--font-manrope)] text-sm font-bold leading-5 text-[#1F2C3C] sm:text-[15px]">
                    {item.title}
                  </p>
                  <ReasonCardGraphic kind={item.icon} />
                </div>
              </li>
            ))}
          </ul>

          <div className="about-reveal mt-6" style={reveal(".7s")}>
            <Link
              href="/contact-us"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#C26445] px-7 py-3 font-[family-name:var(--font-manrope)] text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1F2C3C]"
            >
              Let&apos;s talk about your business
            </Link>
          </div>
        </div>

        {/* RIGHT: Robot on slate organic shape */}
        <div
          className="about-reveal about-visual relative mx-auto w-full max-w-[720px] lg:col-span-6"
          style={reveal(".2s")}
        >
          <div className="relative w-full">
            {/* SLATE ORGANIC SHAPE */}
            <div className="pointer-events-none absolute -inset-x-6 -inset-y-6 z-0 sm:-inset-x-10 sm:-inset-y-8">
              <svg
                viewBox="0 0 760 640"
                preserveAspectRatio="xMidYMid meet"
                className="h-full w-full overflow-visible"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="aboutBlobGrad"
                    x1=".85"
                    y1=".05"
                    x2=".2"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#62787F" />
                    <stop offset="40%" stopColor="#455A65" />
                    <stop offset="75%" stopColor="#2B424F" />
                    <stop offset="100%" stopColor="#1F2C3C" />
                  </linearGradient>

                  <linearGradient
                    id="aboutBlobLight"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#8DA0A8" />
                    <stop offset="100%" stopColor="#62787F" />
                  </linearGradient>

                  <filter
                    id="aboutBlobShadow"
                    x="-20%"
                    y="-20%"
                    width="140%"
                    height="140%"
                  >
                    <feDropShadow
                      dx="0"
                      dy="14"
                      stdDeviation="14"
                      floodColor="#1F2C3C"
                      floodOpacity=".2"
                    />
                  </filter>
                </defs>

                {/* Light slate secondary blob, top right */}
                <g className="about-f1">
                  <path
                    d="M560 40 C620 10 700 30 725 90 C750 150 715 205 655 215 C595 225 540 195 530 135 C522 90 530 55 560 40Z"
                    fill="url(#aboutBlobLight)"
                    opacity=".55"
                  />
                </g>

                {/* Main slate blob */}
                <g className="about-blob">
                  <path
                    d="M130 95 C215 15 360 25 450 70 C520 105 560 85 620 120 C705 170 745 280 715 390 C685 500 590 585 440 600 C300 614 205 585 120 520 C45 462 20 350 40 250 C55 175 85 130 130 95Z"
                    fill="url(#aboutBlobGrad)"
                    filter="url(#aboutBlobShadow)"
                  />
                </g>

                {/* Small ring and dots */}
                <g transform="translate(55 130)">
                  <g className="about-f2">
                    <circle
                      r="11"
                      fill="none"
                      stroke="#62787F"
                      strokeWidth="5"
                    />
                  </g>
                </g>
                <circle cx="22" cy="330" r="4" fill="#455A65" />
                <circle cx="742" cy="470" r="5" fill="#62787F" />
                <g className="about-f3">
                  <circle
                    cx="660"
                    cy="300"
                    r="6"
                    fill="#FFFFFF"
                    opacity=".25"
                  />
                </g>
                <g className="about-f2">
                  <circle
                    cx="110"
                    cy="210"
                    r="5"
                    fill="#FFFFFF"
                    opacity=".22"
                  />
                </g>
              </svg>
            </div>

            {/* Studio label */}
            <div className="absolute left-2 top-3 z-10 flex items-center gap-2 rounded-full border border-[#1F2C3C]/12 bg-white/85 px-3 py-2 shadow-sm backdrop-blur-sm sm:left-4 sm:top-5">
              <span className="relative flex size-2">
                <span className="about-signal absolute inset-0 rounded-full bg-emerald-500" />
                <span className="relative size-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-[family-name:var(--font-inter)] text-[10px] font-semibold tracking-wide text-[#1F2C3C]">
                INSIDE THE STUDIO
              </span>
            </div>

            <div className="absolute right-2 top-3 z-10 rounded-xl border border-[#1F2C3C]/12 bg-white/85 px-3 py-2 shadow-sm backdrop-blur-sm sm:right-4 sm:top-5">
              <p className="font-[family-name:var(--font-inter)] text-[9px] uppercase tracking-[.16em] text-[#455A65]">
                Our approach
              </p>
              <p className="mt-0.5 font-[family-name:var(--font-manrope)] text-xs font-semibold text-[#1F2C3C]">
                Think. Create. Improve.
              </p>
            </div>

            {/* Robot illustration */}
            <svg
              viewBox="0 0 620 500"
              className="relative z-[1] block h-auto w-full overflow-visible"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="A friendly robot working at a creative studio desk with a computer, notebook and ideas"
            >
              <defs>
                <linearGradient
                  id="aboutRobotMetal"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="55%" stopColor="#e7edf1" />
                  <stop offset="100%" stopColor="#9eafbd" />
                </linearGradient>

                <linearGradient id="aboutRobotDark" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#405767" />
                  <stop offset="100%" stopColor="#172a39" />
                </linearGradient>

                <linearGradient
                  id="aboutRobotScreen"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#344d60" />
                  <stop offset="100%" stopColor="#172a39" />
                </linearGradient>

                <linearGradient
                  id="aboutRobotAccent"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#f8ce77" />
                  <stop offset="100%" stopColor="#C26445" />
                </linearGradient>

                <filter
                  id="aboutRobotShadow"
                  x="-50%"
                  y="-50%"
                  width="200%"
                  height="200%"
                >
                  <feGaussianBlur stdDeviation="10" />
                </filter>
              </defs>

              {/* Ambient highlights */}
              <circle cx="320" cy="220" r="175" fill="#F2B544" opacity=".08" />
              <circle
                cx="320"
                cy="220"
                r="140"
                fill="none"
                stroke="#C26445"
                strokeOpacity=".22"
                strokeDasharray="3 8"
              />

              {/* Shelf */}
              <path
                d="M55 145H565"
                stroke="#8295a4"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M80 145V161M540 145V161"
                stroke="#8295a4"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* Books */}
              <g>
                <rect
                  x="105"
                  y="105"
                  width="17"
                  height="39"
                  rx="3"
                  fill="#C26445"
                />
                <rect
                  x="125"
                  y="113"
                  width="15"
                  height="31"
                  rx="3"
                  fill="#9eafbd"
                />
                <rect
                  x="143"
                  y="98"
                  width="18"
                  height="46"
                  rx="3"
                  fill="#F2B544"
                />
                <path
                  d="M111 113H116M149 108H155"
                  stroke="#fff"
                  strokeOpacity=".7"
                  strokeWidth="2"
                />
              </g>

              {/* Plant */}
              <g>
                <path
                  d="M484 145V102"
                  stroke="#789879"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M484 123Q454 110 458 91Q481 91 484 123Z"
                  fill="#789879"
                />
                <path
                  d="M484 113Q504 88 519 100Q513 122 484 113Z"
                  fill="#9ab18e"
                />
                <path
                  d="M484 135Q462 119 449 133Q461 151 484 135Z"
                  fill="#52715f"
                />
                <path d="M465 145H503L498 165H470Z" fill="#C26445" />
              </g>

              {/* Floating note */}
              <g className="about-robot-secondary">
                <rect
                  x="390"
                  y="74"
                  width="94"
                  height="55"
                  rx="8"
                  fill="#fff9e9"
                  stroke="#F2B544"
                  strokeOpacity=".4"
                  transform="rotate(5 390 74)"
                />
                <path
                  d="M407 91L459 95M405 101L449 105"
                  stroke="#2B424F"
                  strokeOpacity=".3"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M410 115L428 116"
                  stroke="#C26445"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </g>

              {/* Desk shadow */}
              <ellipse
                cx="316"
                cy="427"
                rx="245"
                ry="19"
                fill="#1F2C3C"
                opacity=".2"
                filter="url(#aboutRobotShadow)"
              />

              {/* Desk */}
              <path d="M45 361H575L551 388H67Z" fill="#8c6755" />
              <path d="M67 388H551V414H67Z" fill="#705344" />
              <path
                d="M95 414V477M525 414V477"
                stroke="#705344"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M85 477H105M515 477H535"
                stroke="#172a39"
                strokeWidth="5"
                strokeLinecap="round"
              />

              {/* Monitor */}
              <g>
                <rect
                  x="278"
                  y="179"
                  width="245"
                  height="164"
                  rx="13"
                  fill="#9eafbd"
                />
                <rect
                  x="285"
                  y="186"
                  width="231"
                  height="150"
                  rx="9"
                  fill="#172a39"
                />
                <rect
                  x="292"
                  y="193"
                  width="217"
                  height="136"
                  rx="5"
                  fill="url(#aboutRobotScreen)"
                />

                <rect
                  x="292"
                  y="193"
                  width="217"
                  height="17"
                  rx="5"
                  fill="#253b4d"
                />
                <circle cx="301" cy="201" r="2" fill="#C26445" />
                <circle cx="308" cy="201" r="2" fill="#F2B544" />
                <circle cx="315" cy="201" r="2" fill="#86a88d" />

                <text
                  x="305"
                  y="228"
                  fill="#F2B544"
                  fontSize="8"
                  fontWeight="700"
                  letterSpacing="1.2"
                  fontFamily="var(--font-manrope), Manrope, sans-serif"
                >
                  THE BIG PICTURE
                </text>
                <text
                  x="305"
                  y="247"
                  fill="#fff"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="var(--font-manrope), Manrope, sans-serif"
                >
                  Make it matter.
                </text>

                <rect
                  x="305"
                  y="258"
                  width="105"
                  height="4"
                  rx="2"
                  fill="#fff"
                  opacity=".25"
                />
                <rect
                  x="305"
                  y="267"
                  width="80"
                  height="4"
                  rx="2"
                  fill="#fff"
                  opacity=".16"
                />

                <path
                  d="M305 310L328 299L349 303L371 283L391 290L413 270L435 276L460 250L488 239"
                  fill="none"
                  stroke="#F2B544"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <path
                  d="M305 310L328 299L349 303L371 283L391 290L413 270L435 276L460 250L488 239V317H305Z"
                  fill="#F2B544"
                  opacity=".08"
                />

                <circle cx="488" cy="239" r="4" fill="#F2B544" />
                <circle
                  cx="488"
                  cy="239"
                  r="8"
                  fill="none"
                  stroke="#F2B544"
                  strokeOpacity=".4"
                />

                <path d="M380 343V360H420V343" fill="#9eafbd" />
                <path d="M365 360H435L445 369H355Z" fill="#8799a8" />
              </g>

              {/* Robot */}
              <g className="about-robot-float">
                <rect
                  x="171"
                  y="276"
                  width="44"
                  height="28"
                  rx="10"
                  fill="url(#aboutRobotDark)"
                />

                {/* Antenna */}
                <path
                  d="M193 100V83"
                  stroke="#9eafbd"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cx="193" cy="77" r="7" fill="#F2B544" />
                <circle
                  cx="193"
                  cy="77"
                  r="12"
                  fill="none"
                  stroke="#F2B544"
                  strokeOpacity=".35"
                />

                {/* Head */}
                <rect
                  x="135"
                  y="108"
                  width="116"
                  height="112"
                  rx="39"
                  fill="url(#aboutRobotMetal)"
                  stroke="#8295a4"
                  strokeWidth="2"
                />
                <path
                  d="M151 125Q165 110 184 111"
                  stroke="#fff"
                  strokeWidth="5"
                  strokeLinecap="round"
                  opacity=".8"
                />

                {/* Ears */}
                <rect
                  x="124"
                  y="142"
                  width="16"
                  height="44"
                  rx="8"
                  fill="url(#aboutRobotDark)"
                />
                <rect
                  x="246"
                  y="142"
                  width="16"
                  height="44"
                  rx="8"
                  fill="url(#aboutRobotDark)"
                />
                <circle cx="132" cy="164" r="3" fill="#F2B544" />
                <circle cx="254" cy="164" r="3" fill="#F2B544" />

                {/* Face */}
                <rect
                  x="151"
                  y="137"
                  width="84"
                  height="58"
                  rx="22"
                  fill="#172a39"
                  stroke="#F2B544"
                  strokeOpacity=".45"
                  strokeWidth="1.5"
                />

                <ellipse
                  className="about-blink"
                  cx="177"
                  cy="159"
                  rx="6"
                  ry="8"
                  fill="#FFE7A8"
                />
                <ellipse
                  className="about-blink"
                  cx="210"
                  cy="159"
                  rx="6"
                  ry="8"
                  fill="#FFE7A8"
                />
                <circle cx="175" cy="156" r="2" fill="#fff" />
                <circle cx="208" cy="156" r="2" fill="#fff" />

                <path
                  d="M180 178Q193 188 207 178"
                  fill="none"
                  stroke="#F2B544"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* Body */}
                <path
                  d="M139 232Q139 215 158 215H229Q247 215 247 234L257 351H129Z"
                  fill="url(#aboutRobotMetal)"
                  stroke="#8295a4"
                  strokeWidth="2"
                />

                <path
                  d="M151 231Q160 221 174 221"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                {/* Chest */}
                <rect
                  x="169"
                  y="249"
                  width="50"
                  height="46"
                  rx="14"
                  fill="url(#aboutRobotDark)"
                />
                <circle
                  cx="194"
                  cy="271"
                  r="10"
                  fill="url(#aboutRobotAccent)"
                />
                <circle cx="194" cy="271" r="4" fill="#fff" />
                <path
                  d="M158 315H228"
                  stroke="#9eafbd"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M172 324H214"
                  stroke="#C26445"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Left arm */}
                <path
                  d="M143 240Q110 252 105 294L123 311Q149 287 163 266"
                  fill="none"
                  stroke="#8295a4"
                  strokeWidth="21"
                  strokeLinecap="round"
                />
                <path
                  d="M143 240Q110 252 105 294L123 311Q149 287 163 266"
                  fill="none"
                  stroke="url(#aboutRobotMetal)"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <circle cx="119" cy="303" r="11" fill="url(#aboutRobotDark)" />

                {/* Right arm */}
                <path
                  d="M243 242Q270 251 282 281L307 299"
                  fill="none"
                  stroke="#8295a4"
                  strokeWidth="22"
                  strokeLinecap="round"
                />
                <path
                  d="M243 242Q270 251 282 281L307 299"
                  fill="none"
                  stroke="url(#aboutRobotMetal)"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <circle cx="307" cy="299" r="11" fill="url(#aboutRobotDark)" />
                <path
                  d="M307 299L323 311"
                  stroke="#8295a4"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                <path
                  d="M307 299L323 311"
                  stroke="url(#aboutRobotMetal)"
                  strokeWidth="7"
                  strokeLinecap="round"
                />

                {/* Lower body */}
                <path
                  d="M147 351H240L237 378H151Z"
                  fill="url(#aboutRobotDark)"
                />
                <rect
                  x="158"
                  y="376"
                  width="22"
                  height="13"
                  rx="6"
                  fill="#172a39"
                />
                <rect
                  x="207"
                  y="376"
                  width="22"
                  height="13"
                  rx="6"
                  fill="#172a39"
                />
              </g>

              {/* Keyboard */}
              <g>
                <path
                  d="M281 349H407L424 368H265Z"
                  fill="#d8e0e5"
                  stroke="#8295a4"
                  strokeWidth="1.5"
                />
                {Array.from({ length: 3 }).map((_, row) =>
                  Array.from({ length: 10 }).map((_, col) => (
                    <rect
                      key={`${row}-${col}`}
                      x={278 + col * 12 + row * 3}
                      y={353 + row * 5}
                      width="8"
                      height="3"
                      rx="1"
                      fill="#8295a4"
                    />
                  )),
                )}
              </g>

              {/* Coffee mug */}
              <g className="about-robot-secondary">
                <rect
                  x="466"
                  y="325"
                  width="34"
                  height="35"
                  rx="7"
                  fill="#C26445"
                />
                <path
                  d="M500 334H507Q519 334 514 348Q512 354 500 352"
                  fill="none"
                  stroke="#C26445"
                  strokeWidth="5"
                />
                <path
                  d="M474 333H492"
                  stroke="#fff"
                  strokeOpacity=".55"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M479 319Q474 313 480 307M490 319Q485 313 491 307"
                  fill="none"
                  stroke="#fff"
                  strokeOpacity=".7"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
