"use client";

import Link from "next/link";

const HEADING = "var(--font-manrope), Manrope, sans-serif";
const BODY = "var(--font-inter), Inter, system-ui, sans-serif";

const INK = "#1F2C3C";
const SLATE = "#455A65";
const AMBER = "#F2B544";
const RUST = "#C26445";

const MOTION_CSS = `
@keyframes ec-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-6px); }
}
@keyframes ec-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.06); }
}
@keyframes ec-tap {
  0%, 68%, 100% { transform: translate(0px, 0px); }
  80% { transform: translate(-5px, -5px); }
}
@keyframes ec-ticker {
  0% { transform: translateY(0px); opacity: 0.95; }
  45% { transform: translateY(-14px); opacity: 0.95; }
  50% { opacity: 0; }
  55% { transform: translateY(10px); opacity: 0; }
  100% { transform: translateY(0px); opacity: 0.95; }
}
@keyframes ec-bar {
  0%, 100% { transform: scaleX(0.72); }
  50% { transform: scaleX(1); }
}
@keyframes ec-ping {
  0% { transform: scale(0.8); opacity: 0.85; }
  100% { transform: scale(1.7); opacity: 0; }
}
@keyframes ec-bag-bob {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-4px) rotate(-1.5deg); }
}
.ec-float { animation: ec-float 4.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.ec-pulse { animation: ec-pulse 2.6s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.ec-tap { animation: ec-tap 3.6s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.ec-ticker { animation: ec-ticker 4.8s ease-in-out infinite; }
.ec-bar { animation: ec-bar 3.2s ease-in-out infinite; transform-box: fill-box; transform-origin: left; }
.ec-ping { animation: ec-ping 2.2s ease-out infinite; transform-box: fill-box; transform-origin: center; }
.ec-bag-bob { animation: ec-bag-bob 3.8s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
@media (prefers-reduced-motion: reduce) {
  .ec-float, .ec-pulse, .ec-tap, .ec-ticker, .ec-bar, .ec-ping, .ec-bag-bob { animation: none !important; }
}
`;

const SERVICES = [
  "Custom Online Store Development",
  "Responsive Website Design",
  "Payment Gateway Integration",
  "SEO Optimization",
  "Product & Order Management",
] as const;

function EcommerceIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[490px]">
      <svg
        viewBox="0 0 490 380"
        className="h-auto w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="ec-phone-screen">
            <rect x="196" y="44" width="162" height="278" rx="22" />
          </clipPath>
          <linearGradient id="ec-device-shell" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2A3B4F" />
            <stop offset="100%" stopColor={INK} />
          </linearGradient>
          <linearGradient id="ec-cta-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={RUST} />
            <stop offset="100%" stopColor="#D6754B" />
          </linearGradient>
        </defs>

        {/* Soft embossed backdrop shapes */}
        <ellipse cx="278" cy="212" rx="184" ry="132" fill="#F4F5F7" />
        <circle cx="96" cy="112" r="26" fill="#EEF2F6" />
        <circle cx="426" cy="96" r="16" fill="#FEF7E6" />

        {/* Storefront Phone */}
        <g className="ec-float">
          <rect
            x="184"
            y="30"
            width="186"
            height="306"
            rx="30"
            fill="url(#ec-device-shell)"
            stroke="#DCE3EA"
            strokeWidth="2"
          />
          <rect x="196" y="44" width="162" height="278" rx="22" fill="#FFFFFF" />

          <g clipPath="url(#ec-phone-screen)">
            {/* Status bar */}
            <rect x="196" y="44" width="162" height="20" fill={INK} />
            <circle cx="212" cy="54" r="3" fill="#22C55E" />
            <circle cx="212" cy="54" r="6" fill="#22C55E" className="ec-ping" />
            <text x="223" y="57.5" fill="#FFFFFF" fontSize="7.5" fontWeight="700" letterSpacing="0.06em">
              LIVE STORE
            </text>
            <text x="344" y="57.5" textAnchor="end" fill={AMBER} fontSize="7.5" fontWeight="700">
              +$1,480/h
            </text>

            {/* Awning */}
            <rect x="196" y="64" width="162" height="22" fill={RUST} />
            <rect x="212" y="64" width="20" height="22" fill={AMBER} />
            <rect x="252" y="64" width="20" height="22" fill={AMBER} />
            <rect x="292" y="64" width="20" height="22" fill={AMBER} />
            <rect x="332" y="64" width="20" height="22" fill={AMBER} />
            <path
              d="M196 86c6.5 8 13.5 8 20.25 0 6.75 8 13.5 8 20.25 0 6.75 8 13.5 8 20.25 0 6.75 8 13.5 8 20.25 0 6.75 8 13.5 8 20.25 0 6.75 8 13.5 8 20.25 0 6.75 8 13.5 8 20.25 0"
              fill="none"
              stroke="#E6EBF0"
              strokeWidth="3"
            />

            {/* Featured product row */}
            <rect x="208" y="102" width="52" height="52" rx="10" fill="#FEF7E6" stroke="#E6EBF0" />
            <rect x="220" y="114" width="28" height="24" rx="5" fill={AMBER} />
            <rect x="225" y="142" width="18" height="4" rx="2" fill={INK} opacity="0.7" />

            <text x="270" y="116" fill={INK} fontSize="9.5" fontWeight="800">
              Studio Jacket
            </text>
            <text x="270" y="129" fill={SLATE} fontSize="7.5" fontWeight="600">
              Stock: 14 left
            </text>
            <text x="270" y="144" fill={AMBER} fontSize="9.5" fontWeight="800">
              ★★★★★
            </text>
            <text x="346" y="116" textAnchor="end" fill={RUST} fontSize="10" fontWeight="800">
              $129
            </text>

            {/* Checkout progress bar */}
            <rect x="208" y="164" width="138" height="24" rx="8" fill="#F8FAFC" stroke="#DCE3EA" />
            <text x="216" y="175" fill={SLATE} fontSize="6.8" fontWeight="700">
              ORDER VELOCITY
            </text>
            <text x="338" y="175" textAnchor="end" fill={INK} fontSize="6.8" fontWeight="800">
              94% CONV.
            </text>
            <rect x="216" y="179" width="122" height="4" rx="2" fill="#E2E8F0" />
            <rect x="216" y="179" width="108" height="4" rx="2" fill={RUST} className="ec-bar" />

            {/* Live sale ticker */}
            <rect x="208" y="196" width="138" height="32" rx="8" fill="#FDF1EC" stroke="#F2D2C5" />
            <g className="ec-ticker">
              <circle cx="220" cy="208" r="3.5" fill="#16A34A" />
              <text x="229" y="211" fill={INK} fontSize="7.2" fontWeight="700">
                Order #4082 · Paid
              </text>
              <circle cx="220" cy="221" r="3.5" fill={AMBER} />
              <text x="229" y="224" fill={SLATE} fontSize="6.8" fontWeight="600">
                Express Checkout · UK
              </text>
            </g>

            {/* Secondary product + Add to Cart */}
            <rect x="208" y="238" width="44" height="40" rx="8" fill="#EEF2F6" />
            <path d="M223 249h14l2.5 6H236v13h-12v-13h-3.5l2.5-6z" fill={SLATE} />
            <rect x="260" y="238" width="86" height="40" rx="10" fill="url(#ec-cta-grad)" />
            <text x="303" y="255" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">
              Add to Cart
            </text>
            <text x="303" y="268" textAnchor="middle" fill="#FEF7E6" fontSize="7" fontWeight="600">
              Instant Pay · 1-Click
            </text>

            {/* Bottom subtotal bar */}
            <rect x="208" y="286" width="138" height="26" rx="8" fill={INK} />
            <text x="218" y="302" fill="#CBD5E1" fontSize="7.5" fontWeight="600">
              Live Checkout
            </text>
            <text x="336" y="302" textAnchor="end" fill="#FFFFFF" fontSize="8.5" fontWeight="800">
              $248.00
            </text>
          </g>
        </g>

        {/* Live cart badge */}
        <g className="ec-pulse">
          <circle cx="412" cy="134" r="24" fill="#FFFFFF" stroke="#DCE3EA" strokeWidth="1.5" />
          <path
            d="M399 127h4.5l3.2 15h14.3l3.3-11h-15.5"
            fill="none"
            stroke={INK}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="432" cy="116" r="11" fill={RUST} />
          <text x="432" y="119.8" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">
            3
          </text>
        </g>

        {/* Shopping bags */}
        <g className="ec-bag-bob">
          <path d="M114 236h72l9 102H105l9-102z" fill={AMBER} />
          <path d="M132 236a19 19 0 0 1 38 0" fill="none" stroke={INK} strokeWidth="4" />
        </g>

        <path d="M166 262h60l7 76H159l7-76z" fill={SLATE} />
        <path d="M181 262a15.5 15.5 0 0 1 31 0" fill="none" stroke="#FFFFFF" strokeWidth="3.5" />

        {/* Payment card */}
        <rect
          x="192"
          y="296"
          width="82"
          height="50"
          rx="9"
          fill="#FFFFFF"
          stroke="#DCE3EA"
          strokeWidth="1.5"
        />
        <rect x="192" y="307" width="82" height="10" fill={INK} />
        <rect x="203" y="328" width="24" height="7" rx="2.5" fill={AMBER} />

        {/* Shopper character tapping Add to Cart */}
        <circle cx="418" cy="212" r="19" fill="#E6B89C" />
        <path
          d="M399 212c0-15 10.5-23 22-23 10.5 0 18 7.5 20 19-8.5-2-19-2-28.5 2-5.5 2.2-9.5 2.2-13.5 0z"
          fill={INK}
        />
        <path d="M390 246c6.5-8.5 17-12.5 28-12.5 15 0 25.5 10.5 30 30l8 76h-58l-8-93.5z" fill={RUST} />
        <path
          d="M398 250l-52-18"
          stroke="#E6B89C"
          strokeWidth="10.5"
          strokeLinecap="round"
          className="ec-tap"
        />
        <circle cx="344" cy="231" r="6.5" fill="#E6B89C" />
      </svg>
    </div>
  );
}

export default function EcommerceDevelopmentSection() {
  return (
    <section
      aria-labelledby="ecommerce-dev-heading"
      style={{ fontFamily: BODY }}
      className="w-full bg-white py-16 text-[#1F2C3C] sm:py-24"
    >
      <style>{MOTION_CSS}</style>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="mx-auto max-w-3xl text-center">
          <h2
            id="ecommerce-dev-heading"
            style={{ fontFamily: HEADING }}
            className="text-4xl font-extrabold tracking-tight text-[#1F2C3C] sm:text-5xl"
          >
            E-COMMERCE
          </h2>
          <p
            style={{ fontFamily: HEADING }}
            className="mt-2 text-lg font-extrabold uppercase tracking-[0.14em] text-[#C26445] sm:text-2xl"
          >
            Website Development
          </p>
          <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-[#455A65] sm:text-base">
            Build powerful online stores that drive sales and customer engagement with modern technology solutions.
          </p>
        </header>

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex h-full flex-col justify-center rounded-3xl border border-[#DCE3EA] bg-white p-7 shadow-[0_14px_34px_-18px_rgba(31,44,60,0.22)] sm:p-9 lg:col-span-6">
            <h3
              style={{ fontFamily: HEADING }}
              className="text-lg font-extrabold text-[#1F2C3C]"
            >
            Essential features of a successful store
            </h3>

            <ul className="mt-6 space-y-4">
              {SERVICES.map((service) => (
                <li
                  key={service}
                  className="flex items-center gap-3.5 text-sm font-semibold leading-snug text-[#1F2C3C] sm:text-base"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#FDF1EC] text-[#C26445]"
                  >
                    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="m4.5 10.5 3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-center lg:col-span-6">
            <EcommerceIllustration />
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#C26445] to-[#F2B544] px-10 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-[0_12px_26px_-10px_rgba(194,100,69,0.65)] transition hover:-translate-y-0.5 hover:brightness-105"
          >
            Call Now
          </Link>
        </div>
      </div>
    </section>
  );
}