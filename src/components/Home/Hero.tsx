
import Link from "next/link";

const TRUST_STATS = [
  {
    value: "100+",
    label: "Clients",
    icon: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
  },
  {
    value: "99+",
    label: "Speed Score",
    icon: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />,
  },
  {
    value: "3x",
    label: "Avg. ROI",
    icon: (
      <>
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </>
    ),
  },
  {
    value: "24/7",
    label: "Support",
    icon: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
];

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-78px)] w-full items-start justify-center overflow-hidden bg-[#1F2F40] px-6 pt-8 pb-12 text-center sm:items-center sm:px-8 sm:py-12">
      <style>{`
        @keyframes heroRise {
          from { opacity: 0; transform: translateY(28px); filter: blur(8px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        @keyframes heroShapeIn {
          from { opacity: 0; transform: scale(0.6) translateY(24px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes heroFloatA {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
          50% { transform: translate3d(0, -16px, 0) rotate(5deg); }
        }
        @keyframes heroFloatB {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
          50% { transform: translate3d(10px, 12px, 0) rotate(-6deg); }
        }
        @keyframes heroFloatC {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-8px, -10px, 0) scale(1.04); }
        }
        @keyframes heroSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes heroWave {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(1.025); }
        }
        @keyframes heroGlowPulse {
          0%, 100% { opacity: 0.55; }
          50% { opacity: 1; }
        }
        @keyframes heroBgDrift {
          0%, 100% { transform: translate3d(0, 0, 0); opacity: 1; }
          50% { transform: translate3d(-30px, 18px, 0); opacity: 0.75; }
        }
        @keyframes heroTwinkle {
          0%, 100% { opacity: 0.08; transform: scale(0.7); }
          50% { opacity: 0.85; transform: scale(1.5); }
        }
        @keyframes heroShimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @keyframes heroShine {
          0% { transform: translateX(-160%) skewX(-20deg); }
          60%, 100% { transform: translateX(360%) skewX(-20deg); }
        }
        @keyframes heroArrow {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(4px); }
        }
        @keyframes heroPulse {
          0%, 100% { filter: drop-shadow(0 0 0 rgba(242, 181, 68, 0)); }
          50% { filter: drop-shadow(0 0 16px rgba(242, 181, 68, 0.45)); }
        }

        .hero-line { animation: heroRise 0.9s cubic-bezier(0.22, 1, 0.36, 1) backwards; }
        .hero-rise { animation: heroRise 0.9s cubic-bezier(0.22, 1, 0.36, 1) backwards; }
        .hero-d1 { animation-delay: 0.15s; }
        .hero-d2 { animation-delay: 0.38s; }
        .hero-d3 { animation-delay: 0.62s; }
        .hero-d4 { animation-delay: 0.85s; }
        .hero-d5 { animation-delay: 1.05s; }

        .hero-shimmer {
          background-image: linear-gradient(
            100deg,
            #F2B544 0%,
            #F2B544 38%,
            #FFE7A8 50%,
            #F2B544 62%,
            #F2B544 100%
          );
          background-size: 200% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: heroShimmer 4.5s linear 1.4s infinite;
        }

        .hero-shape,
        .hero-twinkle,
        .hero-wave,
        .hero-glow,
        .hero-bg {
          transform-box: fill-box;
          transform-origin: center;
        }
        .hero-wave { transform-origin: 50% 100%; animation: heroWave 7s ease-in-out infinite; }
        .hero-glow { animation: heroGlowPulse 5s ease-in-out infinite; }
        .hero-bg { animation: heroBgDrift 14s ease-in-out infinite; }

        .hero-f1 { animation: heroShapeIn 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.3s backwards, heroFloatA 7s ease-in-out 1.4s infinite; }
        .hero-f2 { animation: heroShapeIn 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.5s backwards, heroFloatB 9s ease-in-out 1.6s infinite; }
        .hero-f3 { animation: heroShapeIn 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.7s backwards, heroFloatC 8s ease-in-out 1.8s infinite; }
        .hero-f4 { animation: heroShapeIn 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.4s backwards, heroFloatB 11s ease-in-out 1.5s infinite; }
        .hero-f5 { animation: heroShapeIn 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.6s backwards, heroFloatA 10s ease-in-out 1.7s infinite; }
        .hero-spin { animation: heroShapeIn 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.45s backwards, heroSpin 40s linear 1.5s infinite; }

        .hero-tw1 { animation: heroTwinkle 3.2s ease-in-out 0s infinite; }
        .hero-tw2 { animation: heroTwinkle 4.1s ease-in-out 0.8s infinite; }
        .hero-tw3 { animation: heroTwinkle 3.6s ease-in-out 1.6s infinite; }
        .hero-tw4 { animation: heroTwinkle 4.6s ease-in-out 0.4s infinite; }
        .hero-tw5 { animation: heroTwinkle 3.8s ease-in-out 2.2s infinite; }
        .hero-tw6 { animation: heroTwinkle 5s ease-in-out 1.2s infinite; }

        .hero-pulse { animation: heroPulse 3s ease-in-out 1.8s infinite; }
        .hero-shine {
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          width: 40%;
          pointer-events: none;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.6), transparent);
          animation: heroShine 3.8s ease-in-out 2s infinite;
        }
        .hero-arrow { animation: heroArrow 1.4s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .hero-line, .hero-rise, .hero-shimmer, .hero-shape, .hero-twinkle,
          .hero-wave, .hero-glow, .hero-bg, .hero-f1, .hero-f2, .hero-f3,
          .hero-f4, .hero-f5, .hero-spin, .hero-tw1, .hero-tw2, .hero-tw3,
          .hero-tw4, .hero-tw5, .hero-tw6, .hero-pulse, .hero-shine, .hero-arrow {
            animation: none !important;
          }
          .hero-shine { display: none; }
        }
      `}</style>

      {/* Background artwork */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <svg
          viewBox="0 0 1600 843"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="slateBase" x1="0" y1="0" x2="0.35" y2="1">
              <stop offset="0%" stopColor="#455A65" />
              <stop offset="45%" stopColor="#2B424F" />
              <stop offset="100%" stopColor="#1F2C3C" />
            </linearGradient>

            <radialGradient
              id="topGlow"
              cx="0.7"
              cy="0"
              r="0.55"
              gradientTransform="translate(0.7 0) scale(1 0.9) translate(-0.7 0)"
            >
              <stop offset="0%" stopColor="#62787F" stopOpacity="0.65" />
              <stop offset="45%" stopColor="#455A65" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#2E3C47" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="leftGlow" cx="0.05" cy="0.05" r="0.5">
              <stop offset="0%" stopColor="#455A65" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#1F2C3C" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="waveGrad" x1="0.85" y1="0.3" x2="0.25" y2="1">
              <stop offset="0%" stopColor="#F2B544" />
              <stop offset="40%" stopColor="#D98243" />
              <stop offset="75%" stopColor="#C26445" />
              <stop offset="100%" stopColor="#9E4D3D" />
            </linearGradient>

            <radialGradient id="waveGlow" cx="0.95" cy="0.4" r="0.4">
              <stop offset="0%" stopColor="#F2B544" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#F2B544" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="bottomBand" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C26445" stopOpacity="0" />
              <stop offset="100%" stopColor="#C26445" stopOpacity="0.4" />
            </linearGradient>

            <linearGradient id="bottomFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.22" />
            </linearGradient>

            <linearGradient id="slateRingGrad" x1="0.1" y1="0" x2="0.9" y2="1">
              <stop offset="0%" stopColor="#455A65" />
              <stop offset="55%" stopColor="#2F3E49" />
              <stop offset="100%" stopColor="#1F2C3C" />
            </linearGradient>

            <linearGradient id="coralRingGrad" x1="0.1" y1="0" x2="0.9" y2="1">
              <stop offset="0%" stopColor="#F2B544" />
              <stop offset="55%" stopColor="#D98243" />
              <stop offset="100%" stopColor="#C26445" />
            </linearGradient>

            <radialGradient id="dotGrad" cx="30%" cy="28%" r="70%">
              <stop offset="0%" stopColor="#455A65" />
              <stop offset="100%" stopColor="#1F2C3C" />
            </radialGradient>

            <filter id="softDrop" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow
                dx="0"
                dy="10"
                stdDeviation="9"
                floodColor="#0B1318"
                floodOpacity="0.4"
              />
            </filter>

            <filter
              id="waveShadow"
              x="-10%"
              y="-20%"
              width="120%"
              height="140%"
            >
              <feDropShadow
                dx="0"
                dy="-6"
                stdDeviation="8"
                floodColor="#0B1318"
                floodOpacity="0.45"
              />
            </filter>
          </defs>

          {/* Slate background */}
          <rect width="1600" height="843" fill="url(#slateBase)" />
          <rect
            className="hero-bg"
            width="1600"
            height="843"
            fill="url(#topGlow)"
          />
          <rect
            className="hero-bg"
            width="1600"
            height="843"
            fill="url(#leftGlow)"
          />

          {/* Twinkling sparkles */}
          <circle
            className="hero-twinkle hero-tw1"
            cx="180"
            cy="160"
            r="2.5"
            fill="#FFFFFF"
          />
          <circle
            className="hero-twinkle hero-tw2"
            cx="470"
            cy="90"
            r="2"
            fill="#FFFFFF"
          />
          <circle
            className="hero-twinkle hero-tw3"
            cx="900"
            cy="120"
            r="2.5"
            fill="#FFFFFF"
          />
          <circle
            className="hero-twinkle hero-tw4"
            cx="1180"
            cy="120"
            r="2"
            fill="#FFFFFF"
          />
          <circle
            className="hero-twinkle hero-tw5"
            cx="150"
            cy="430"
            r="2"
            fill="#FFFFFF"
          />
          <circle
            className="hero-twinkle hero-tw6"
            cx="1020"
            cy="240"
            r="2.5"
            fill="#FFFFFF"
          />

          {/* Faint decorative shapes */}
          <g transform="translate(285, 633) rotate(20)" opacity="0.45">
            <g className="hero-shape hero-f1">
              <path
                d="M 22 -20 A 30 30 0 1 0 26 14"
                fill="none"
                stroke="#27343E"
                strokeWidth="13"
                strokeLinecap="round"
              />
            </g>
          </g>

          <g transform="translate(373, 720)" opacity="0.5">
            <g className="hero-shape hero-f2">
              <circle r="9" fill="none" stroke="#202C35" strokeWidth="4" />
            </g>
          </g>

          <circle cx="325" cy="548" r="2.5" fill="#202C35" opacity="0.7" />

          <g transform="translate(1012, 328) rotate(10)" opacity="0.4">
            <g className="hero-shape hero-f3">
              <path
                d="M 24 -20 A 32 32 0 1 0 28 14"
                fill="none"
                stroke="#455A65"
                strokeWidth="11"
                strokeLinecap="round"
              />
            </g>
          </g>

          {/* Floating elements */}
          <g transform="translate(1091, 303)" filter="url(#softDrop)">
            <g className="hero-shape hero-f4">
              <circle r="9" fill="none" stroke="#455A65" strokeWidth="4" />
            </g>
          </g>

          <circle cx="1097" cy="335" r="4" fill="url(#dotGrad)" />

          <g
            transform="translate(1367, 373) rotate(-20)"
            filter="url(#softDrop)"
          >
            <g className="hero-shape hero-f5">
              <path
                d="M 14 -10 A 18 18 0 1 0 17 6"
                fill="none"
                stroke="#455A65"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </g>
          </g>

          {/* Main orange wave */}
          <g className="hero-wave">
            <path
              d="M 1600 318 C 1500 366, 1410 428, 1300 460 C 1200 482, 1120 497, 1050 532 C 960 577, 900 640, 800 695 C 720 738, 640 760, 520 768 C 380 778, 240 790, 100 843 L 1600 843 Z"
              fill="url(#waveGrad)"
              filter="url(#waveShadow)"
            />

            <path
              className="hero-glow"
              d="M 1600 318 C 1500 366, 1410 428, 1300 460 C 1200 482, 1120 497, 1050 532 C 960 577, 900 640, 800 695 C 720 738, 640 760, 520 768 C 380 778, 240 790, 100 843 L 1600 843 Z"
              fill="url(#waveGlow)"
            />
          </g>

          {/* Bottom color transitions */}
          <rect
            x="0"
            y="743"
            width="1600"
            height="100"
            fill="url(#bottomBand)"
          />
          <rect
            x="0"
            y="783"
            width="1600"
            height="60"
            fill="url(#bottomFade)"
          />

          {/* Slate decorative ring */}
          <g transform="translate(1245, 398) rotate(8)" filter="url(#softDrop)">
            <g className="hero-shape hero-spin">
              <path
                d="M 45 -26 A 52 52 0 1 0 51 9"
                fill="none"
                stroke="url(#slateRingGrad)"
                strokeWidth="30"
                strokeLinecap="round"
              />
            </g>
          </g>

          {/* Upper-right amber and orange arch */}
          <g
            transform="translate(1452, 245) rotate(-8)"
            filter="url(#softDrop)"
          >
            <g className="hero-shape hero-f1">
              <path
                d="M -48 40 A 62 62 0 1 1 62 30"
                fill="none"
                stroke="url(#coralRingGrad)"
                strokeWidth="30"
                strokeLinecap="round"
              />
            </g>
          </g>

          {/* Far-right decorative ring */}
          <g transform="translate(1545, 398)" filter="url(#softDrop)">
            <g className="hero-shape hero-f3">
              <circle
                r="88"
                fill="none"
                stroke="url(#coralRingGrad)"
                strokeWidth="52"
              />
            </g>
          </g>
        </svg>
      </div>

      {/* Hero content */}
      <div className="relative z-10 mx-auto w-full max-w-3xl">
        <h1 className="mx-auto mt-8 max-w-3xl font-[family-name:var(--font-manrope)] text-4xl font-bold leading-[1.12] tracking-tight text-white sm:mt-0 sm:text-5xl md:text-6xl">
          <span className="hero-line hero-d1 block">
            One-Stop Solution for All
          </span>
          <span className="hero-line hero-d2 mt-1.5 block">
            <span className="hero-shimmer text-amber">Your Web Solutions</span>
          </span>
        </h1>

        <p className="hero-rise hero-d3 mx-auto mt-2 max-w-xl font-[family-name:var(--font-inter)] text-sm leading-7 text-white/80 sm:mt-4 sm:text-base sm:leading-7">
          Let&apos;s develop your business website and make it more searchable
          for customers with digital marketing, and get more customers with ad
          campaigns.
        </p>

        <div className="hero-rise hero-d4 mt-7 flex items-center justify-center sm:mt-8">
          <Link
            href="/contact-us"
            className="hero-pulse relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-md bg-amber px-7 text-sm font-semibold text-navy shadow-[0_4px_14px_rgba(242,181,68,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
          >
            <span aria-hidden="true" className="hero-shine" />
            Get Free Consultation
            <svg
              viewBox="0 0 24 24"
              className="hero-arrow h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
        {/* 4 Minimal Trust Items */}
        <div className="hero-rise hero-d5 mx-auto mt-14 grid max-w-md grid-cols-4 gap-2 sm:mt-12 sm:gap-4">
          {TRUST_STATS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center justify-center"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 text-[#F2B544]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {item.icon}
              </svg>
              <span className="mt-0.5 font-[family-name:var(--font-manrope)] text-sm font-bold leading-tight tracking-[-0.02em] text-white sm:text-base">
                {item.value}
              </span>
              <span className="font-[family-name:var(--font-inter)] text-[11px] font-medium leading-tight tracking-[0.01em] text-white/75">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
