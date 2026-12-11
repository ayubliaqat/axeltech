"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type RevealStyle = CSSProperties & {
  "--delay"?: string;
};

export default function AboutSection() {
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
      { threshold: 0.15 }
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
      id="about"
      aria-labelledby="about-heading"
      className={`about-section relative isolate w-full overflow-hidden bg-white px-5 py-16 text-[#1F2F40] sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16 ${
        inView ? "about-in" : ""
      }`}
    >
      <style>{`
        @keyframes aboutReveal {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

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

        @keyframes aboutSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes aboutWave {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(1.025); }
        }

        @keyframes aboutGlowPulse {
          0%, 100% { opacity: .55; }
          50% { opacity: 1; }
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

        @keyframes aboutArrow {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(4px); }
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

        .about-wave {
          transform-origin: 50% 100%;
          animation: aboutWave 7s ease-in-out infinite;
        }

        .about-glow {
          animation: aboutGlowPulse 5s ease-in-out infinite;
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

        .about-f4 {
          animation: aboutFloatB 11s ease-in-out infinite;
        }

        .about-f5 {
          animation: aboutFloatA 10s ease-in-out infinite;
        }

        .about-spin {
          animation: aboutSpin 40s linear infinite;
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

        .about-arrow {
          animation: aboutArrow 1.4s ease-in-out infinite;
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

          .about-wave,
          .about-glow,
          .about-f1,
          .about-f2,
          .about-f3,
          .about-f4,
          .about-f5,
          .about-spin,
          .about-twinkle,
          .about-robot-float,
          .about-robot-secondary,
          .about-blink,
          .about-signal,
          .about-arrow {
            animation: none !important;
          }

          .about-visual,
          .about-visual:hover {
            transform: none !important;
          }
        }
      `}</style>

      {/* PURE WHITE BACKGROUND ARTWORK WITH SLATE WAVE */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <svg
          viewBox="0 0 1600 843"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="aboutSlateBase" x1="0" y1="0" x2=".35" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>

            {/* Wave gradient in slate */}
            <linearGradient id="aboutWaveGrad" x1=".85" y1=".3" x2=".25" y2="1">
              <stop offset="0%" stopColor="#62787F" />
              <stop offset="40%" stopColor="#455A65" />
              <stop offset="75%" stopColor="#2B424F" />
              <stop offset="100%" stopColor="#1F2C3C" />
            </linearGradient>

            <radialGradient id="aboutWaveGlow" cx=".95" cy=".4" r=".4">
              <stop offset="0%" stopColor="#62787F" stopOpacity=".45" />
              <stop offset="100%" stopColor="#62787F" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="aboutBottomBand" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2B424F" stopOpacity="0" />
              <stop offset="100%" stopColor="#2B424F" stopOpacity=".22" />
            </linearGradient>

            <linearGradient id="aboutBottomFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity=".22" />
            </linearGradient>

            <linearGradient id="aboutSlateRingGrad" x1=".1" y1="0" x2=".9" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#F3EFEA" />
              <stop offset="100%" stopColor="#E6DFD7" />
            </linearGradient>

            <linearGradient id="aboutCoralRingGrad" x1=".1" y1="0" x2=".9" y2="1">
              <stop offset="0%" stopColor="#F2B544" />
              <stop offset="55%" stopColor="#D98243" />
              <stop offset="100%" stopColor="#C26445" />
            </linearGradient>

            <radialGradient id="aboutDotGrad" cx="30%" cy="28%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E2D9CE" />
            </radialGradient>

            <filter id="aboutSoftDrop" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow
                dx="0"
                dy="10"
                stdDeviation="9"
                floodColor="#1F2F40"
                floodOpacity=".14"
              />
            </filter>

            <filter id="aboutWaveShadow" x="-10%" y="-20%" width="120%" height="140%">
              <feDropShadow
                dx="0"
                dy="-6"
                stdDeviation="8"
                floodColor="#1F2F40"
                floodOpacity=".15"
              />
            </filter>
          </defs>

          <rect width="1600" height="843" fill="url(#aboutSlateBase)" />

          {/* Twinkling sparkles */}
          <circle className="about-twinkle about-tw1" cx="180" cy="160" r="2.5" fill="#F2B544" />
          <circle className="about-twinkle about-tw2" cx="470" cy="90" r="2" fill="#C26445" />
          <circle className="about-twinkle about-tw3" cx="900" cy="120" r="2.5" fill="#F2B544" />
          <circle className="about-twinkle about-tw4" cx="1180" cy="120" r="2" fill="#C26445" />
          <circle className="about-twinkle about-tw5" cx="150" cy="430" r="2" fill="#F2B544" />
          <circle className="about-twinkle about-tw6" cx="1020" cy="240" r="2.5" fill="#C26445" />

          {/* Faint decorative shapes */}
          <g transform="translate(285 633) rotate(20)" opacity=".75">
            <g className="about-f1">
              <path
                d="M22 -20 A30 30 0 1 0 26 14"
                fill="none"
                stroke="#F1EAE2"
                strokeWidth="13"
                strokeLinecap="round"
              />
            </g>
          </g>

          <g transform="translate(373 720)" opacity=".8">
            <g className="about-f2">
              <circle r="9" fill="none" stroke="#EBE2D8" strokeWidth="4" />
            </g>
          </g>

          <circle cx="325" cy="548" r="2.5" fill="#D9CBBF" opacity=".8" />

          <g transform="translate(1012 328) rotate(10)" opacity=".8">
            <g className="about-f3">
              <path
                d="M24 -20 A32 32 0 1 0 28 14"
                fill="none"
                stroke="#F1EAE2"
                strokeWidth="11"
                strokeLinecap="round"
              />
            </g>
          </g>

          <g transform="translate(1091 303)" filter="url(#aboutSoftDrop)">
            <g className="about-f4">
              <circle r="9" fill="none" stroke="#FFFFFF" strokeWidth="4" />
            </g>
          </g>

          <circle cx="1097" cy="335" r="4" fill="url(#aboutDotGrad)" />

          <g transform="translate(1367 373) rotate(-20)" filter="url(#aboutSoftDrop)">
            <g className="about-f5">
              <path
                d="M14 -10 A18 18 0 1 0 17 6"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </g>
          </g>

          {/* Slate wave in original shape */}
          <g className="about-wave">
            <path
              d="M1600 318 C1500 366 1410 428 1300 460 C1200 482 1120 497 1050 532 C960 577 900 640 800 695 C720 738 640 760 520 768 C380 778 240 790 100 843 L1600 843 Z"
              fill="url(#aboutWaveGrad)"
              filter="url(#aboutWaveShadow)"
            />
            <path
              className="about-glow"
              d="M1600 318 C1500 366 1410 428 1300 460 C1200 482 1120 497 1050 532 C960 577 900 640 800 695 C720 738 640 760 520 768 C380 778 240 790 100 843 L1600 843 Z"
              fill="url(#aboutWaveGlow)"
            />
          </g>

          <rect x="0" y="743" width="1600" height="100" fill="url(#aboutBottomBand)" />
          <rect x="0" y="783" width="1600" height="60" fill="url(#aboutBottomFade)" />

          {/* White decorative ring */}
          <g transform="translate(1245 398) rotate(8)" filter="url(#aboutSoftDrop)">
            <g className="about-spin">
              <path
                d="M45 -26 A52 52 0 1 0 51 9"
                fill="none"
                stroke="url(#aboutSlateRingGrad)"
                strokeWidth="30"
                strokeLinecap="round"
              />
            </g>
          </g>

          {/* Upper-right amber and orange arch */}
          <g transform="translate(1452 245) rotate(-8)" filter="url(#aboutSoftDrop)">
            <g className="about-f1">
              <path
                d="M-48 40 A62 62 0 1 1 62 30"
                fill="none"
                stroke="url(#aboutCoralRingGrad)"
                strokeWidth="30"
                strokeLinecap="round"
              />
            </g>
          </g>

          {/* Far-right decorative ring */}
          <g transform="translate(1545 398)" filter="url(#aboutSoftDrop)">
            <g className="about-f3">
              <circle
                r="88"
                fill="none"
                stroke="url(#aboutCoralRingGrad)"
                strokeWidth="52"
              />
            </g>
          </g>
        </svg>
      </div>

      {/* ABOUT CONTENT */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] items-center gap-10 lg:grid-cols-12 lg:gap-8">

        {/* LEFT: About text */}
        <div className="relative z-10 lg:col-span-5">
          <div className="about-reveal mb-6 flex items-center gap-3" style={reveal(".05s")}>
          </div>

          <h2
            id="about-heading"
            className="about-reveal max-w-xl text-[clamp(2.35rem,4.5vw,4.25rem)] font-semibold leading-[1.08] tracking-[-.055em] text-[#1F2F40]"
            style={reveal(".12s")}
          >
            We believe good businesses deserve to be{" "}
            <span className="relative inline-block text-[#C26445]">
              noticed.
              <svg
                aria-hidden="true"
                viewBox="0 0 220 13"
                className="absolute -bottom-2 left-0 w-full"
                fill="none"
              >
                <path
                  d="M3 9C53 2 150 1 216 6"
                  stroke="#F2B544"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p
            className="about-reveal mt-8 max-w-lg text-[12px] leading-7 text-[#455A65] sm:text-base"
            style={reveal(".2s")}
          >
            Behind every business is someone who has put real effort into
            making it work. We think that effort deserves more than a
            website that simply exists or marketing that makes a lot of noise.
          </p>

          <p
            className="about-reveal mt-4 max-w-lg text-[12px] leading-7 text-[#455A65] sm:text-base"
            style={reveal(".28s")}
          >
            We&apos;re a digital team that brings thoughtful design, technology
            and marketing together. We look at what your business needs,
            figure out what&apos;s getting in the way, and build a better way
            forward.
          </p>

          <p
            className="about-reveal mt-4 max-w-lg text-[15px] leading-7 text-[#455A65] sm:text-base"
            style={reveal(".36s")}
          >
            No unnecessary complexity. No one-size-fits-all solutions.
            Just good work, clear thinking and a genuine interest in
            helping businesses move forward.
          </p>

          <div className="about-reveal mt-9 flex flex-wrap items-center gap-5" style={reveal(".44s")}>
            <Link
              href="/contact-us"
              className="group inline-flex min-h-12 items-center gap-3 rounded-md bg-[#C26445] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(194,100,69,.28)] transition duration-300 hover:-translate-y-1 hover:bg-[#1F2F40] hover:shadow-[0_10px_25px_rgba(31,47,64,.25)]"
            >
              Let&apos;s talk about your business
              <svg
                viewBox="0 0 24 24"
                className="about-arrow size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>

        {/* RIGHT: Robot directly on the background, NO CARD */}
        <div
          className="about-reveal about-visual relative mx-auto w-full max-w-[720px] lg:col-span-7"
          style={reveal(".2s")}
        >
          <div className="relative w-full">

            {/* Studio label */}
            <div className="absolute left-2 top-3 z-10 flex items-center gap-2 rounded-full border border-[#1F2F40]/12 bg-white/85 px-3 py-2 shadow-sm backdrop-blur-sm sm:left-4 sm:top-5">
              <span className="relative flex size-2">
                <span className="about-signal absolute inset-0 rounded-full bg-emerald-500" />
                <span className="relative size-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-[10px] font-semibold tracking-wide text-[#1F2F40]">
                INSIDE THE STUDIO
              </span>
            </div>

            <div className="absolute right-2 top-3 z-10 rounded-xl border border-[#1F2F40]/12 bg-white/85 px-3 py-2 shadow-sm backdrop-blur-sm sm:right-4 sm:top-5">
              <p className="text-[9px] uppercase tracking-[.16em] text-[#455A65]">
                Our approach
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#1F2F40]">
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
                <linearGradient id="aboutRobotMetal" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="55%" stopColor="#e7edf1" />
                  <stop offset="100%" stopColor="#9eafbd" />
                </linearGradient>

                <linearGradient id="aboutRobotDark" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#405767" />
                  <stop offset="100%" stopColor="#172a39" />
                </linearGradient>

                <linearGradient id="aboutRobotScreen" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#344d60" />
                  <stop offset="100%" stopColor="#172a39" />
                </linearGradient>

                <linearGradient id="aboutRobotAccent" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#f8ce77" />
                  <stop offset="100%" stopColor="#C26445" />
                </linearGradient>

                <filter id="aboutRobotShadow" x="-50%" y="-50%" width="200%" height="200%">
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
              <path d="M55 145H565" stroke="#8295a4" strokeWidth="5" strokeLinecap="round" />
              <path d="M80 145V161M540 145V161" stroke="#8295a4" strokeWidth="4" strokeLinecap="round" />

              {/* Books */}
              <g>
                <rect x="105" y="105" width="17" height="39" rx="3" fill="#C26445" />
                <rect x="125" y="113" width="15" height="31" rx="3" fill="#9eafbd" />
                <rect x="143" y="98" width="18" height="46" rx="3" fill="#F2B544" />
                <path d="M111 113H116M149 108H155" stroke="#fff" strokeOpacity=".7" strokeWidth="2" />
              </g>

              {/* Plant */}
              <g>
                <path d="M484 145V102" stroke="#789879" strokeWidth="3" strokeLinecap="round" />
                <path d="M484 123Q454 110 458 91Q481 91 484 123Z" fill="#789879" />
                <path d="M484 113Q504 88 519 100Q513 122 484 113Z" fill="#9ab18e" />
                <path d="M484 135Q462 119 449 133Q461 151 484 135Z" fill="#52715f" />
                <path d="M465 145H503L498 165H470Z" fill="#C26445" />
              </g>

              {/* Floating note */}
              <g className="about-robot-secondary">
                <rect x="390" y="74" width="94" height="55" rx="8" fill="#fff9e9" stroke="#F2B544" strokeOpacity=".4" transform="rotate(5 390 74)" />
                <path d="M407 91L459 95M405 101L449 105" stroke="#2B424F" strokeOpacity=".3" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M410 115L428 116" stroke="#C26445" strokeWidth="3" strokeLinecap="round" />
              </g>

              {/* Desk shadow */}
              <ellipse
                cx="316"
                cy="427"
                rx="245"
                ry="19"
                fill="#1F2F40"
                opacity=".2"
                filter="url(#aboutRobotShadow)"
              />

              {/* Desk */}
              <path d="M45 361H575L551 388H67Z" fill="#8c6755" />
              <path d="M67 388H551V414H67Z" fill="#705344" />
              <path d="M95 414V477M525 414V477" stroke="#705344" strokeWidth="12" strokeLinecap="round" />
              <path d="M85 477H105M515 477H535" stroke="#172a39" strokeWidth="5" strokeLinecap="round" />

              {/* Monitor */}
              <g>
                <rect x="278" y="179" width="245" height="164" rx="13" fill="#9eafbd" />
                <rect x="285" y="186" width="231" height="150" rx="9" fill="#172a39" />
                <rect x="292" y="193" width="217" height="136" rx="5" fill="url(#aboutRobotScreen)" />

                <rect x="292" y="193" width="217" height="17" rx="5" fill="#253b4d" />
                <circle cx="301" cy="201" r="2" fill="#C26445" />
                <circle cx="308" cy="201" r="2" fill="#F2B544" />
                <circle cx="315" cy="201" r="2" fill="#86a88d" />

                <text x="305" y="228" fill="#F2B544" fontSize="8" fontWeight="700" letterSpacing="1.2">
                  THE BIG PICTURE
                </text>
                <text x="305" y="247" fill="#fff" fontSize="13" fontWeight="700">
                  Make it matter.
                </text>

                <rect x="305" y="258" width="105" height="4" rx="2" fill="#fff" opacity=".25" />
                <rect x="305" y="267" width="80" height="4" rx="2" fill="#fff" opacity=".16" />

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
                <circle cx="488" cy="239" r="8" fill="none" stroke="#F2B544" strokeOpacity=".4" />

                <path d="M380 343V360H420V343" fill="#9eafbd" />
                <path d="M365 360H435L445 369H355Z" fill="#8799a8" />
              </g>

              {/* Robot */}
              <g className="about-robot-float">
                <rect x="171" y="276" width="44" height="28" rx="10" fill="url(#aboutRobotDark)" />

                {/* Antenna */}
                <path d="M193 100V83" stroke="#9eafbd" strokeWidth="4" strokeLinecap="round" />
                <circle cx="193" cy="77" r="7" fill="#F2B544" />
                <circle cx="193" cy="77" r="12" fill="none" stroke="#F2B544" strokeOpacity=".35" />

                {/* Head */}
                <rect x="135" y="108" width="116" height="112" rx="39" fill="url(#aboutRobotMetal)" stroke="#8295a4" strokeWidth="2" />
                <path d="M151 125Q165 110 184 111" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".8" />

                {/* Ears */}
                <rect x="124" y="142" width="16" height="44" rx="8" fill="url(#aboutRobotDark)" />
                <rect x="246" y="142" width="16" height="44" rx="8" fill="url(#aboutRobotDark)" />
                <circle cx="132" cy="164" r="3" fill="#F2B544" />
                <circle cx="254" cy="164" r="3" fill="#F2B544" />

                {/* Face */}
                <rect x="151" y="137" width="84" height="58" rx="22" fill="#172a39" stroke="#F2B544" strokeOpacity=".45" strokeWidth="1.5" />

                <ellipse className="about-blink" cx="177" cy="159" rx="6" ry="8" fill="#FFE7A8" />
                <ellipse className="about-blink" cx="210" cy="159" rx="6" ry="8" fill="#FFE7A8" />
                <circle cx="175" cy="156" r="2" fill="#fff" />
                <circle cx="208" cy="156" r="2" fill="#fff" />

                <path d="M180 178Q193 188 207 178" fill="none" stroke="#F2B544" strokeWidth="2.5" strokeLinecap="round" />

                {/* Body */}
                <path
                  d="M139 232Q139 215 158 215H229Q247 215 247 234L257 351H129Z"
                  fill="url(#aboutRobotMetal)"
                  stroke="#8295a4"
                  strokeWidth="2"
                />

                <path d="M151 231Q160 221 174 221" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />

                {/* Chest */}
                <rect x="169" y="249" width="50" height="46" rx="14" fill="url(#aboutRobotDark)" />
                <circle cx="194" cy="271" r="10" fill="url(#aboutRobotAccent)" />
                <circle cx="194" cy="271" r="4" fill="#fff" />
                <path d="M158 315H228" stroke="#9eafbd" strokeWidth="2" strokeLinecap="round" />
                <path d="M172 324H214" stroke="#C26445" strokeWidth="3" strokeLinecap="round" />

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
                <path d="M307 299L323 311" stroke="#8295a4" strokeWidth="10" strokeLinecap="round" />
                <path d="M307 299L323 311" stroke="url(#aboutRobotMetal)" strokeWidth="7" strokeLinecap="round" />

                {/* Lower body */}
                <path d="M147 351H240L237 378H151Z" fill="url(#aboutRobotDark)" />
                <rect x="158" y="376" width="22" height="13" rx="6" fill="#172a39" />
                <rect x="207" y="376" width="22" height="13" rx="6" fill="#172a39" />
              </g>

              {/* Keyboard */}
              <g>
                <path d="M281 349H407L424 368H265Z" fill="#d8e0e5" stroke="#8295a4" strokeWidth="1.5" />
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
                  ))
                )}
              </g>

              {/* Coffee mug */}
              <g className="about-robot-secondary">
                <rect x="466" y="325" width="34" height="35" rx="7" fill="#C26445" />
                <path
                  d="M500 334H507Q519 334 514 348Q512 354 500 352"
                  fill="none"
                  stroke="#C26445"
                  strokeWidth="5"
                />
                <path d="M474 333H492" stroke="#fff" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" />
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