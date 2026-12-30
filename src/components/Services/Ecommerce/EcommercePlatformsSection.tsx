"use client";

import { useState, type ReactNode } from "react";

const HEADING = "var(--font-manrope), Manrope, sans-serif";
const BODY = "var(--font-inter), Inter, system-ui, sans-serif";

const INK = "#1F2C3C";
const SLATE = "#455A65";
const RUST = "#C26445";
const AMBER = "#F2B544";

type SolutionId =
  | "shopify"
  | "custom-storefront"
  | "woocommerce"
  | "headless"
  | "custom-platform";

const MOTION_CSS = `
@keyframes ax-scan {
  0%, 100% { transform: translateX(0px); }
  50% { transform: translateX(12px); }
}
@keyframes ax-pulse-dot {
  0%, 100% { opacity: 0.45; transform: scale(0.92); }
  50% { opacity: 1; transform: scale(1.14); }
}
@keyframes ax-flow-dash {
  0% { stroke-dashoffset: 24; }
  100% { stroke-dashoffset: 0; }
}
@keyframes ax-bar-grow {
  0%, 100% { transform: scaleX(0.76); }
  50% { transform: scaleX(1); }
}
.ax-scan { animation: ax-scan 3.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.ax-pulse-dot { animation: ax-pulse-dot 2.2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.ax-flow-dash { stroke-dasharray: 4 4; animation: ax-flow-dash 1.2s linear infinite; }
.ax-bar-grow { animation: ax-bar-grow 3s ease-in-out infinite; transform-box: fill-box; transform-origin: left; }
@media (prefers-reduced-motion: reduce) {
  .ax-scan, .ax-pulse-dot, .ax-flow-dash, .ax-bar-grow { animation: none !important; }
}
`;

const CARD_SHELL =
  "group flex h-full flex-col justify-between rounded-2xl border border-[#DCE3EA] bg-white p-5 shadow-[0_8px_24px_-12px_rgba(31,44,60,0.12),0_1px_3px_rgba(31,44,60,0.05)] transition duration-200 hover:-translate-y-0.5 hover:border-[#C26445]/50 hover:shadow-[0_16px_32px_-14px_rgba(31,44,60,0.18)]";

const STAGE_FRAME =
  "flex h-36 w-full items-center justify-center overflow-hidden rounded-xl border border-[#E6EBF0] bg-[#FAFBFD] px-3 py-2.5";

function ShopifyUiMock() {
  return (
    <svg viewBox="0 0 320 118" className="h-full w-full" aria-hidden="true">
      <rect x="4" y="4" width="312" height="110" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
      <circle cx="20" cy="19" r="3.2" fill={RUST} />
      <circle cx="31" cy="19" r="3.2" fill={AMBER} />
      <circle cx="42" cy="19" r="3.2" fill={SLATE} />
      <rect x="58" y="12" width="184" height="14" rx="7" fill="#F4F5F7" stroke="#DCE3EA" />
      <text x="69" y="21.5" fill={SLATE} fontSize="7.2" fontWeight="700">
        store.brand.com/checkout
      </text>
      <rect x="252" y="12" width="54" height="14" rx="7" fill="#FDF1EC" />
      <circle cx="261" cy="19" r="2.6" fill={RUST} className="ax-pulse-dot" />
      <text x="270" y="21.5" fill={RUST} fontSize="6.8" fontWeight="800">
        Hosted
      </text>

      <rect x="16" y="36" width="186" height="64" rx="8" fill="#FAFBFD" stroke="#E2E8F0" />
      <text x="27" y="52" fill={INK} fontSize="9" fontWeight="800">
        Shop Pay + Tax &amp; Fraud Ready
      </text>
      <rect x="27" y="60" width="160" height="6" rx="3" fill="#E2E8F0" />
      <rect x="27" y="60" width="122" height="6" rx="3" fill={SLATE} className="ax-bar-grow" />
      <text x="27" y="81" fill={SLATE} fontSize="7" fontWeight="600">
        + Zero server ops · App fees watch-out
      </text>
      <text x="27" y="92" fill={SLATE} fontSize="6.6" fontWeight="600">
        Merchant admin ready from day one
      </text>

      <rect x="212" y="36" width="92" height="64" rx="8" fill={INK} />
      <text x="258" y="60" textAnchor="middle" fill={AMBER} fontSize="8.5" fontWeight="800">
        CORE OPS
      </text>
      <text x="258" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="600">
        Managed Checkout
      </text>
      <text x="258" y="87" textAnchor="middle" fill="#CBD5E1" fontSize="6.4" fontWeight="600">
        Built-in Billing
      </text>
    </svg>
  );
}

function CustomStorefrontUiMock() {
  return (
    <svg viewBox="0 0 320 118" className="h-full w-full" aria-hidden="true">
      <rect x="4" y="4" width="312" height="110" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
      <text
        x="160"
        y="21"
        textAnchor="middle"
        fill={SLATE}
        fontSize="7.2"
        fontWeight="700"
        letterSpacing="0.06em"
      >
        React UI → Edge Cache → Cart API
      </text>

      <rect x="16" y="34" width="90" height="66" rx="8" fill="#FAFBFD" stroke="#DCE3EA" />
      <text x="26" y="50" fill={INK} fontSize="8" fontWeight="800">
        1. Brand UI
      </text>
      <rect x="26" y="58" width="70" height="16" rx="4" fill="#EEF2F6" />
      <text x="26" y="88" fill={SLATE} fontSize="6.6" fontWeight="600">
        Next.js App Router
      </text>

      <path d="M110 67 H122" stroke={RUST} strokeWidth="2" className="ax-flow-dash" />

      <rect x="126" y="34" width="94" height="66" rx="8" fill="#FDF8F6" stroke="#E8C8BE" strokeDasharray="3 2" />
      <text x="136" y="50" fill={RUST} fontSize="8" fontWeight="800">
        2. Motion Flow
      </text>
      <rect x="136" y="60" width="72" height="6" rx="3" fill={AMBER} className="ax-bar-grow" />
      <text x="136" y="79" fill={SLATE} fontSize="6.6" fontWeight="600">
        Custom PDP &amp; SEO
      </text>
      <text x="136" y="90" fill={SLATE} fontSize="6.4" fontWeight="600">
        Core Web Vitals
      </text>

      <path d="M224 67 H234" stroke={INK} strokeWidth="2" className="ax-flow-dash" />

      <rect x="238" y="34" width="66" height="66" rx="8" fill={INK} />
      <circle cx="271" cy="60" r="11" fill={AMBER} />
      <path d="M266 60l3.5 3.5 6-7" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <text x="271" y="86" textAnchor="middle" fill="#FFFFFF" fontSize="6.8" fontWeight="700">
        Full UX
      </text>
    </svg>
  );
}

function WooCommerceUiMock() {
  return (
    <svg viewBox="0 0 320 118" className="h-full w-full" aria-hidden="true">
      <rect x="4" y="4" width="312" height="110" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
      <rect x="18" y="16" width="284" height="38" rx="8" fill="#FAFBFD" stroke="#DCE3EA" />
      <rect x="27" y="25" width="20" height="20" rx="5" fill={INK} />
      <text x="37" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800">
        W
      </text>
      <text x="56" y="35" fill={INK} fontSize="8.8" fontWeight="800">
        WordPress + Editorial Catalog
      </text>
      <text x="56" y="46" fill={SLATE} fontSize="6.5" fontWeight="600">
        Articles, landing pages &amp; product extensions
      </text>
      <text x="292" y="38" textAnchor="end" fill={SLATE} fontSize="7.2" fontWeight="700">
        SEO Ready
      </text>

      <rect x="18" y="62" width="284" height="38" rx="8" fill="#FDF8F6" stroke="#E8C8BE" />
      <rect x="27" y="71" width="20" height="20" rx="5" fill={RUST} />
      <text x="37" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800">
        !
      </text>
      <text x="56" y="81" fill={INK} fontSize="8.8" fontWeight="700">
        Plugin Updates &amp; Hosting Tuning Required
      </text>
      <text x="56" y="92" fill={SLATE} fontSize="6.5" fontWeight="600">
        Full database &amp; server ownership
      </text>
      <text x="292" y="84" textAnchor="end" fill={RUST} fontSize="7.2" fontWeight="800">
        Self-Hosted
      </text>
    </svg>
  );
}

function HeadlessUiMock() {
  return (
    <svg viewBox="0 0 320 118" className="h-full w-full" aria-hidden="true">
      <rect x="4" y="4" width="312" height="110" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
      <rect x="18" y="16" width="20" height="20" rx="6" fill={INK} />
      <text x="28" y="29" textAnchor="middle" fill={AMBER} fontSize="9" fontWeight="900">
        4
      </text>
      <rect x="46" y="22" width="146" height="8" rx="4" fill="#EEF2F6" />
      <rect x="46" y="22" width="112" height="8" rx="4" fill={RUST} className="ax-bar-grow" />
      <text x="300" y="29" textAnchor="end" fill={INK} fontSize="7.8" fontWeight="800">
        Edge ISR Cache
      </text>

      <rect x="18" y="44" width="284" height="58" rx="8" fill="#FAFBFD" stroke="#DCE3EA" strokeDasharray="4 3" />
      <rect x="34" y="58" width="24" height="28" rx="6" fill={AMBER} className="ax-scan" />
      <text x="72" y="70" fill={INK} fontSize="8" fontWeight="800">
        Decoupled Storefront UI
      </text>
      <text x="72" y="82" fill={SLATE} fontSize="6.7" fontWeight="600">
        Multi-region storefronts · Swap backend without rebuilds
      </text>
      <rect x="266" y="59" width="26" height="26" rx="6" fill={INK} />
      <path d="M275 72h8M279 68v8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function CustomPlatformUiMock() {
  return (
    <svg viewBox="0 0 320 118" className="h-full w-full" aria-hidden="true">
      <rect x="4" y="4" width="312" height="110" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
      <rect x="18" y="16" width="20" height="20" rx="6" fill={INK} />
      <text x="28" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="900">
        5
      </text>
      <rect x="46" y="22" width="174" height="8" rx="4" fill="#EEF2F6" />
      <rect x="46" y="22" width="158" height="8" rx="4" fill={INK} />
      <rect x="242" y="17" width="60" height="18" rx="9" fill="#FEF7E6" stroke="#F2B544" />
      <text x="272" y="29" textAnchor="middle" fill={INK} fontSize="7" fontWeight="800">
        Own DB
      </text>

      <rect x="18" y="44" width="284" height="58" rx="8" fill="#FAFBFD" stroke="#DCE3EA" />
      <path
        d="M36 86 L98 72 L164 78 L234 58 L286 64"
        fill="none"
        stroke={RUST}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="234" cy="58" r="4.5" fill={AMBER} className="ax-pulse-dot" />
      <text x="32" y="59" fill={SLATE} fontSize="7" fontWeight="700">
        B2B pricing tiers · Multi-warehouse stock · ERP sync
      </text>
    </svg>
  );
}

const CARDS: {
  id: SolutionId;
  title: string;
  description: string;
  highlights: string[];
  tag: string;
  mock: ReactNode;
}[] = [
  {
    id: "shopify",
    title: "Shopify Store",
    description:
      "Start selling with hosted checkout, payments, fraud protection, and a store team dashboard—watching out for app fees and checkout limits.",
    highlights: ["Hosted checkout", "App fee watch-out"],
    tag: "Hosted",
    mock: <ShopifyUiMock />,
  },
  {
    id: "custom-storefront",
    title: "Custom Storefront (React / Next.js)",
    description:
      "Tailored product galleries, motion, and SEO markup built for conversion—trading frontend engineering and upkeep for full brand control.",
    highlights: ["Custom PDP & UX", "Frontend upkeep"],
    tag: "React & Next.js",
    mock: <CustomStorefrontUiMock />,
  },
  {
    id: "woocommerce",
    title: "WooCommerce Store",
    description:
      "Content-rich WordPress commerce with flexible plugins and full hosting ownership—requiring steady plugin updates and server tuning.",
    highlights: ["SEO & content depth", "Plugin maintenance"],
    tag: "WordPress",
    mock: <WooCommerceUiMock />,
  },
  {
    id: "headless",
    title: "Headless Commerce",
    description:
      "Decoupled edge UI with API-driven cart and ISR caching for instant transitions and multi-region scale—needing higher upfront budget and sync QA.",
    highlights: ["Multi-region edge", "API & cache sync"],
    tag: "Edge API",
    mock: <HeadlessUiMock />,
  },
  {
    id: "custom-platform",
    title: "Custom E-commerce Platform",
    description:
      "Bespoke database, B2B pricing rules, and ERP workflows from scratch with zero SaaS ceilings—built for teams with a dedicated roadmap.",
    highlights: ["B2B & ERP logic", "Dedicated roadmap"],
    tag: "Bespoke",
    mock: <CustomPlatformUiMock />,
  },
];

export default function EcommerceDesignTypesSection() {
  const [selected, setSelected] = useState<SolutionId>("shopify");

  return (
    <section
      aria-labelledby="ecommerce-types-heading"
      style={{ fontFamily: BODY }}
      className="w-full bg-white py-8 text-[#1F2C3C] sm:py-6"
    >
      <style>{MOTION_CSS}</style>
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <header className="mx-auto max-w-7xl text-center">
          <h2
            id="ecommerce-types-heading"
            style={{ fontFamily: HEADING }}
            className="text-3xl font-extrabold tracking-tight text-[#1F2C3C] sm:text-4xl"
          >
            Types of <span className="text-[#C26445]">Ecommerce</span> Design Solutions
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#455A65] sm:text-base">
            Five practical store setups—each shown with how buyers move, what it takes to run, and where the trade-offs sit.
          </p>
        </header>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((card, index) => {
            const isActive = card.id === selected;
            const isWideFeature = index === 3;

            return (
              <article
                key={card.id}
                onClick={() => setSelected(card.id)}
                className={`${CARD_SHELL} cursor-pointer ${
                  isWideFeature ? "lg:col-span-2" : ""
                } ${isActive ? "ring-1 ring-[#1F2C3C]/15" : ""}`}
              >
                <div>
                  <div className={STAGE_FRAME}>{card.mock}</div>

                  <div className="mt-4 flex items-start justify-between gap-2">
                    <h3
                      style={{ fontFamily: HEADING }}
                      className="text-lg font-extrabold tracking-tight text-[#1F2C3C]"
                    >
                      {card.title}
                    </h3>
                    <span className="shrink-0 rounded-full border border-[#DCE3EA] bg-[#FAFBFD] px-2.5 py-0.5 text-[11px] font-semibold text-[#455A65]">
                      {card.tag}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-[#455A65]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#EEF2F6] pt-3">
                  {card.highlights.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-md bg-[#F4F5F7] px-2.5 py-1 text-[11px] font-semibold text-[#1F2C3C]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}