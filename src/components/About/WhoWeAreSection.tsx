"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type RevealStyle = CSSProperties & {
  "--delay"?: string;
};

const paragraphs = [
  "We started AxelTech because we kept seeing the same gap. Businesses came to agencies with a simple goal, like more customers, more revenue or a clearer brand, and left with proposals full of jargon, bloated scopes and deliverables nobody could connect to real results.",
  "So we built the agency we wished existed. We keep things plain: we explain what we're doing and why, we plan around the numbers that matter to your business, and we judge our work by the growth it creates, not by how complicated it sounds.",
];

export default function WhoWeAreSection() {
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
      id="who-we-are"
      aria-labelledby="who-we-are-heading"
      className={`who-section relative isolate w-full overflow-hidden bg-white px-5 py-16 text-[#1F2F40] sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16 ${
        inView ? "who-in" : ""
      }`}
    >
      <style>{`
        @keyframes whoFloatA {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -12px, 0); }
        }

        @keyframes whoFloatB {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(8px, 10px, 0); }
        }

        @keyframes whoFloatC {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-7px, -8px, 0) scale(1.04); }
        }

        @keyframes whoBlob {
          0%, 100% { transform: scale(1) rotate(0deg); }
          50% { transform: scale(1.02) rotate(-1deg); }
        }

        @keyframes whoTwinkle {
          0%, 100% {
            opacity: .08;
            transform: scale(.7);
          }
          50% {
            opacity: .85;
            transform: scale(1.5);
          }
        }

        @keyframes whoBlink {
          0%, 93%, 100% { transform: scaleY(1); }
          96% { transform: scaleY(.12); }
        }

        @keyframes whoSignal {
          0% {
            transform: scale(.8);
            opacity: .5;
          }
          100% {
            transform: scale(1.7);
            opacity: 0;
          }
        }

        @keyframes whoArrow {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(4px); }
        }

        .who-reveal {
          opacity: 0;
          transform: translateY(22px);
          transition:
            opacity .8s cubic-bezier(.22,1,.36,1),
            transform .8s cubic-bezier(.22,1,.36,1);
          transition-delay: var(--delay, 0s);
        }

        .who-in .who-reveal {
          opacity: 1;
          transform: none;
        }

        .who-blob {
          transform-box: fill-box;
          transform-origin: center;
          animation: whoBlob 9s ease-in-out infinite;
        }

        .who-f1 { animation: whoFloatA 7s ease-in-out infinite; }
        .who-f2 { animation: whoFloatB 9s ease-in-out infinite; }
        .who-f3 { animation: whoFloatC 8s ease-in-out infinite; }

        .who-twinkle {
          transform-box: fill-box;
          transform-origin: center;
        }

        .who-tw1 { animation: whoTwinkle 3.2s ease-in-out infinite; }
        .who-tw2 { animation: whoTwinkle 4.1s ease-in-out .8s infinite; }
        .who-tw3 { animation: whoTwinkle 3.6s ease-in-out 1.6s infinite; }
        .who-tw4 { animation: whoTwinkle 4.6s ease-in-out .4s infinite; }
        .who-tw5 { animation: whoTwinkle 3.8s ease-in-out 2.2s infinite; }
        .who-tw6 { animation: whoTwinkle 5s ease-in-out 1.2s infinite; }

        .who-robot-float { animation: whoFloatA 5s ease-in-out infinite; }
        .who-robot-secondary { animation: whoFloatB 6s ease-in-out infinite; }

        .who-blink {
          transform-box: fill-box;
          transform-origin: center;
          animation: whoBlink 5s ease-in-out infinite;
        }

        .who-signal { animation: whoSignal 2.4s ease-out infinite; }
        .who-arrow { animation: whoArrow 1.4s ease-in-out infinite; }

        .who-visual { transition: transform .5s cubic-bezier(.22,1,.36,1); }
        .who-visual:hover { transform: translateY(-4px); }

        @media (prefers-reduced-motion: reduce) {
          .who-reveal {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }

          .who-blob,
          .who-f1,
          .who-f2,
          .who-f3,
          .who-twinkle,
          .who-robot-float,
          .who-robot-secondary,
          .who-blink,
          .who-signal,
          .who-arrow {
            animation: none !important;
          }

          .who-visual,
          .who-visual:hover {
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
          <circle className="who-twinkle who-tw1" cx="1380" cy="160" r="2.5" fill="#62787F" />
          <circle className="who-twinkle who-tw2" cx="1130" cy="90" r="2" fill="#2B424F" />
          <circle className="who-twinkle who-tw3" cx="700" cy="120" r="2.5" fill="#62787F" />
          <circle className="who-twinkle who-tw4" cx="1450" cy="700" r="2" fill="#2B424F" />
          <circle className="who-twinkle who-tw5" cx="1450" cy="430" r="2" fill="#62787F" />
          <circle className="who-twinkle who-tw6" cx="980" cy="770" r="2.5" fill="#2B424F" />
        </svg>
      </div>

      {/* CONTENT */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* LEFT: Robot on slate organic shape */}
        <div
          className="who-reveal who-visual relative mx-auto w-full max-w-[720px] lg:col-span-7 lg:col-start-1 lg:row-start-1"
          style={reveal(".2s")}
        >
          <div className="relative w-full">
            {/* SLATE ORGANIC SHAPE (mirrored) */}
            <div className="pointer-events-none absolute -inset-x-6 -inset-y-12 z-0 sm:-inset-x-10 sm:-inset-y-16">
              <svg
                viewBox="0 0 760 640"
                preserveAspectRatio="xMidYMid meet"
                className="h-full w-full overflow-visible"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="whoBlobGrad" x1=".85" y1=".05" x2=".2" y2="1">
                    <stop offset="0%" stopColor="#62787F" />
                    <stop offset="40%" stopColor="#455A65" />
                    <stop offset="75%" stopColor="#2B424F" />
                    <stop offset="100%" stopColor="#1F2C3C" />
                  </linearGradient>

                  <linearGradient id="whoBlobLight" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#8DA0A8" />
                    <stop offset="100%" stopColor="#62787F" />
                  </linearGradient>

                  <filter id="whoBlobShadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow
                      dx="0"
                      dy="14"
                      stdDeviation="14"
                      floodColor="#1F2F40"
                      floodOpacity=".2"
                    />
                  </filter>
                </defs>

                <g transform="translate(760 0) scale(-1 1)">
                  <g className="who-f1">
                    <path
                      d="M560 40 C620 10 700 30 725 90 C750 150 715 205 655 215 C595 225 540 195 530 135 C522 90 530 55 560 40Z"
                      fill="url(#whoBlobLight)"
                      opacity=".55"
                    />
                  </g>

                  <g className="who-blob">
                    <path
                      d="M130 95 C215 15 360 25 450 70 C520 105 560 85 620 120 C705 170 745 280 715 390 C685 500 590 585 440 600 C300 614 205 585 120 520 C45 462 20 350 40 250 C55 175 85 130 130 95Z"
                      fill="url(#whoBlobGrad)"
                      filter="url(#whoBlobShadow)"
                    />
                  </g>

                  <g transform="translate(55 130)">
                    <g className="who-f2">
                      <circle r="11" fill="none" stroke="#62787F" strokeWidth="5" />
                    </g>
                  </g>
                  <circle cx="22" cy="330" r="4" fill="#455A65" />
                  <circle cx="742" cy="470" r="5" fill="#62787F" />
                  <g className="who-f3">
                    <circle cx="660" cy="300" r="6" fill="#FFFFFF" opacity=".25" />
                  </g>
                  <g className="who-f2">
                    <circle cx="110" cy="210" r="5" fill="#FFFFFF" opacity=".22" />
                  </g>
                </g>
              </svg>
            </div>

            {/* Labels */}
            <div className="absolute left-2 top-3 z-10 flex items-center gap-2 rounded-full border border-[#1F2F40]/12 bg-white/85 px-3 py-2 shadow-sm backdrop-blur-sm sm:left-4 sm:top-5">
              <span className="relative flex size-2">
                <span className="who-signal absolute inset-0 rounded-full bg-emerald-500" />
                <span className="relative size-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-[10px] font-semibold tracking-wide text-[#1F2F40]">
                OUR STORY
              </span>
            </div>

            <div className="absolute right-2 top-3 z-10 rounded-xl border border-[#1F2F40]/12 bg-white/85 px-3 py-2 shadow-sm backdrop-blur-sm sm:right-4 sm:top-5">
              <p className="text-[9px] uppercase tracking-[.16em] text-[#455A65]">
                Our promise
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#1F2F40]">
                No jargon. Just growth.
              </p>
            </div>

            {/* Robot illustration */}
            <svg
              viewBox="0 0 620 500"
              className="relative z-[1] block h-auto w-full overflow-visible"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="The AxelTech robot at its desk, working on plain-spoken ideas that grow your business"
            >
              <defs>
                <linearGradient id="whoRobotMetal" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="55%" stopColor="#e7edf1" />
                  <stop offset="100%" stopColor="#9eafbd" />
                </linearGradient>

                <linearGradient id="whoRobotDark" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#405767" />
                  <stop offset="100%" stopColor="#172a39" />
                </linearGradient>

                <linearGradient id="whoRobotScreen" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#344d60" />
                  <stop offset="100%" stopColor="#172a39" />
                </linearGradient>

                <linearGradient id="whoRobotAccent" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#f8ce77" />
                  <stop offset="100%" stopColor="#C26445" />
                </linearGradient>

                <filter id="whoRobotShadow" x="-50%" y="-50%" width="200%" height="200%">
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
              <g className="who-robot-secondary">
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
                filter="url(#whoRobotShadow)"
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
                <rect x="292" y="193" width="217" height="136" rx="5" fill="url(#whoRobotScreen)" />

                <rect x="292" y="193" width="217" height="17" rx="5" fill="#253b4d" />
                <circle cx="301" cy="201" r="2" fill="#C26445" />
                <circle cx="308" cy="201" r="2" fill="#F2B544" />
                <circle cx="315" cy="201" r="2" fill="#86a88d" />

                <text x="305" y="247" fill="#fff" fontSize="13" fontWeight="700">
                  Plain talk. Real growth.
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
              <g className="who-robot-float">
                <rect x="171" y="276" width="44" height="28" rx="10" fill="url(#whoRobotDark)" />

                {/* Antenna */}
                <path d="M193 100V83" stroke="#9eafbd" strokeWidth="4" strokeLinecap="round" />
                <circle cx="193" cy="77" r="7" fill="#F2B544" />
                <circle cx="193" cy="77" r="12" fill="none" stroke="#F2B544" strokeOpacity=".35" />

                {/* Head */}
                <rect x="135" y="108" width="116" height="112" rx="39" fill="url(#whoRobotMetal)" stroke="#8295a4" strokeWidth="2" />
                <path d="M151 125Q165 110 184 111" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".8" />

                {/* Ears */}
                <rect x="124" y="142" width="16" height="44" rx="8" fill="url(#whoRobotDark)" />
                <rect x="246" y="142" width="16" height="44" rx="8" fill="url(#whoRobotDark)" />
                <circle cx="132" cy="164" r="3" fill="#F2B544" />
                <circle cx="254" cy="164" r="3" fill="#F2B544" />

                {/* Face */}
                <rect x="151" y="137" width="84" height="58" rx="22" fill="#172a39" stroke="#F2B544" strokeOpacity=".45" strokeWidth="1.5" />

                <ellipse className="who-blink" cx="177" cy="159" rx="6" ry="8" fill="#FFE7A8" />
                <ellipse className="who-blink" cx="210" cy="159" rx="6" ry="8" fill="#FFE7A8" />
                <circle cx="175" cy="156" r="2" fill="#fff" />
                <circle cx="208" cy="156" r="2" fill="#fff" />

                <path d="M180 178Q193 188 207 178" fill="none" stroke="#F2B544" strokeWidth="2.5" strokeLinecap="round" />

                {/* Body */}
                <path
                  d="M139 232Q139 215 158 215H229Q247 215 247 234L257 351H129Z"
                  fill="url(#whoRobotMetal)"
                  stroke="#8295a4"
                  strokeWidth="2"
                />

                <path d="M151 231Q160 221 174 221" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />

                {/* Chest */}
                <rect x="169" y="249" width="50" height="46" rx="14" fill="url(#whoRobotDark)" />
                <circle cx="194" cy="271" r="10" fill="url(#whoRobotAccent)" />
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
                  stroke="url(#whoRobotMetal)"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <circle cx="119" cy="303" r="11" fill="url(#whoRobotDark)" />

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
                  stroke="url(#whoRobotMetal)"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <circle cx="307" cy="299" r="11" fill="url(#whoRobotDark)" />
                <path d="M307 299L323 311" stroke="#8295a4" strokeWidth="10" strokeLinecap="round" />
                <path d="M307 299L323 311" stroke="url(#whoRobotMetal)" strokeWidth="7" strokeLinecap="round" />

                {/* Lower body */}
                <path d="M147 351H240L237 378H151Z" fill="url(#whoRobotDark)" />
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
              <g className="who-robot-secondary">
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

        {/* RIGHT: Who we are text */}
        <div className="relative z-10 lg:col-span-5 lg:col-start-8 lg:row-start-1">
          <div className="who-reveal mb-5 flex items-center gap-3" style={reveal(".05s")}>
          </div>

          <h2
            id="who-we-are-heading"
            className="who-reveal max-w-xl text-balance text-[clamp(2.1rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-[-.05em] text-[#1F2F40]"
            style={reveal(".12s")}
          >
            Built to cut through{" "}
            <span className="relative inline-block text-[#C26445]">
              the noise.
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

          <div className="mt-8 max-w-lg space-y-4">
            {paragraphs.map((text, index) => (
              <p
                key={index}
                className="who-reveal text-pretty text-[15px] leading-7 text-[#455A65] sm:text-base"
                style={reveal(`${0.2 + index * 0.1}s`)}
              >
                {text}
              </p>
            ))}
          </div>

          <div className="who-reveal mt-9" style={reveal(".45s")}>
            <Link
              href="/contact-us"
              className="group inline-flex min-h-12 items-center gap-3 rounded-md bg-[#C26445] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(194,100,69,.28)] transition duration-300 hover:-translate-y-1 hover:bg-[#1F2F40] hover:shadow-[0_10px_25px_rgba(31,47,64,.25)]"
            >
              Let&apos;s talk about your business
              <svg
                viewBox="0 0 24 24"
                className="who-arrow size-4"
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
      </div>
    </section>
  );
}