"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";

const chip =
  "rounded-lg border border-[#455A65]/15 bg-[#F4F6F8] px-2.5 py-1.5 text-[11px] font-semibold";
const bar = "block h-2 rounded-full bg-[#455A65]/15";

type Capability = {
  title: string;
  text: string;
  color: string;
  on: string;
  icon: string;
  /** Add the capability route here when ready, e.g. "/capabilities/inventory" */
  href?: string;
  preview: ReactNode;
};

const CAPABILITIES: Capability[] = [
  {
    title: "Product & Inventory Management",
    text: "Multi-variant SKUs, bundle stock locks, and low-stock triggers.",
    color: "#C26445",
    on: "#FFFFFF",
    icon: "M4 7h16M4 12h16M4 17h10M17 15l3 3-3 3",
    preview: (
      <>
        <div className="grid grid-cols-3 gap-1.5">
          <span className={`${chip} !bg-[#C26445] text-center text-white`}>SKUs</span>
          <span className={`${chip} text-center`}>Bundles</span>
          <span className={`${chip} text-center`}>Alerts</span>
        </div>
        <div className="sc-in rounded-lg border border-[#455A65]/20 p-2">
          <span className={`${bar} w-full`} />
          <span className={`${bar} sc-in mt-1.5 w-4/5`} />
          <p className="mt-2 text-[11px] font-semibold text-[#1F2C3C]">
            Stock locked at cart hold
          </p>
        </div>
      </>
    ),
  },
  {
    title: "Smart Search & Product Filtering",
    text: "Instant typo-tolerant queries, attribute facets, and shareable URLs.",
    color: "#F2B544",
    on: "#1F2C3C",
    icon: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35",
    preview: (
      <>
        <div className={`${chip} sc-in flex items-center justify-between`}>
          <span>linen overshirt · M</span>
          <span className="rounded bg-[#F2B544] px-1.5 py-0.5 text-[10px] text-[#1F2C3C]">
            Instant
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {["Size", "Fabric", "Price"].map((t, i) => (
            <span
              key={t}
              className={`${chip} sc-in text-center`}
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              {t}
            </span>
          ))}
        </div>
      </>
    ),
  },
  {
    title: "Secure Payment Integration",
    text: "Tokenized cards, 3D Secure, wallets, and clean retry states.",
    color: "#455A65",
    on: "#FFFFFF",
    icon: "M3 6h18v12H3zM3 10h18M7 15h4",
    preview: (
      <div className="sc-in space-y-2 rounded-lg border border-[#455A65]/20 p-2.5">
        <div className="flex items-center justify-between text-[11px] font-bold">
          <span>3DS + Wallets</span>
          <span className="text-[#C26445]">PCI Ready</span>
        </div>
        <span className={`${bar} w-full`} />
        <span className={`${bar} w-2/3`} />
      </div>
    ),
  },
  {
    title: "Cart & Checkout Optimization",
    text: "Slide-over drawers, inline shipping estimates, and guest checkout.",
    color: "#C26445",
    on: "#FFFFFF",
    icon: "M6 6h15l-1.5 9h-12zM9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM18 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
    preview: (
      <>
        <div className="flex h-16 items-end gap-2">
          {[35, 55, 78, 100].map((h, i) => (
            <span
              key={h}
              className="sc-grow flex-1 rounded-t bg-[#C26445]"
              style={{ height: `${h}%`, animationDelay: `${i * 0.14}s` }}
            />
          ))}
        </div>
        <p className="text-center text-[11px] font-semibold">
          Drawer → Upsell → 1-Tap Pay
        </p>
      </>
    ),
  },
  {
    title: "Order & Shipping Management",
    text: "Split shipments, courier webhooks, tracking pages, and returns.",
    color: "#1F2C3C",
    on: "#FFFFFF",
    icon: "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM12 12l8-4.5M12 12v9M12 12L4 7.5",
    preview: (
      <div className="sc-in space-y-2 rounded-lg border border-[#455A65]/20 p-3">
        <p className="text-[11px] font-bold">Fulfillment stream</p>
        <p className="text-[11px]">Parcels: split &amp; tracked</p>
        <p className="text-[11px]">Returns: self-serve RMA</p>
        <span className={`${bar} w-4/5`} />
      </div>
    ),
  },
  {
    title: "Customer Accounts & Dashboards",
    text: "One-click reorders, saved addresses, invoices, and loyalty balances.",
    color: "#F2B544",
    on: "#1F2C3C",
    icon: "M20 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    preview: (
      <>
        {["Saved addresses", "VAT invoices", "1-click reorder"].map((t, i) => (
          <div
            key={t}
            className={`${chip} sc-in flex items-center gap-2`}
            style={{ animationDelay: `${i * 0.22}s` }}
          >
            <span className="flex size-4 items-center justify-center rounded-full bg-[#F2B544] text-[10px]">
              ✓
            </span>
            {t}
          </div>
        ))}
      </>
    ),
  },
  {
    title: "Marketing & Analytics Integration",
    text: "Server-side events, UTM attribution, promos, and cart recovery.",
    color: "#455A65",
    on: "#FFFFFF",
    icon: "M4 19V9M10 19V5M16 19v-7M22 19v-4",
    preview: (
      <div className="sc-in rounded-lg border border-[#455A65]/20 p-2">
        <span className="block h-7 rounded bg-[#1F2C3C]" />
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {["GA4", "Pixel", "UTM"].map((t) => (
            <span key={t} className={`${chip} text-center`}>
              {t}
            </span>
          ))}
        </div>
        <span className="mt-2 block h-4 w-3/5 rounded-full bg-[#C26445]" />
      </div>
    ),
  },
  {
    title: "Mobile-Responsive Shopping Experience",
    text: "Sticky action bars, swipe galleries, and layout-shift protection.",
    color: "#1F2C3C",
    on: "#FFFFFF",
    icon: "M7 2.5h10a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2zM11 18h2",
    preview: (
      <>
        <p className="sc-in ml-auto w-fit rounded-xl bg-[#1F2C3C] px-3 py-1.5 text-[11px] text-white">
          Thumb-first bag bar
        </p>
        <p
          className="sc-in w-fit rounded-xl bg-[#F4F6F8] px-3 py-1.5 text-[11px]"
          style={{ animationDelay: ".5s" }}
        >
          Locked aspect ratios &amp; zero CLS.
        </p>
      </>
    ),
  },
];

/* Subtle arc offsets tuned for max-w-7xl so pills clear the left circle cleanly */
const CURVE = [
  "lg:-ml-12",
  "lg:-ml-4",
  "lg:ml-2",
  "lg:ml-6",
  "lg:ml-6",
  "lg:ml-2",
  "lg:-ml-4",
  "lg:-ml-12",
];

function Icon({ d, className }: { d: string; className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

export default function AdvancedStoreCapabilitiesSection() {
  const [active, setActive] = useState(0);
  const item = CAPABILITIES[active];

  return (
    <section
      aria-labelledby="store-capabilities-heading"
      className="w-full overflow-x-clip bg-white pt-6 pb-12 text-[#1F2C3C] sm:pt-8 sm:pb-16"
    >
      <style>{`
        @keyframes sc-in { from { opacity: 0; transform: translateY(10px); } }
        @keyframes sc-grow { from { transform: scaleY(0); } }
        .sc-in { animation: sc-in .5s ease-out backwards; }
        .sc-grow { transform-origin: bottom; animation: sc-grow .7s ease-out backwards; }
        @media (prefers-reduced-motion: reduce) { .sc-in, .sc-grow { animation: none; } }
      `}</style>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <h2
          id="store-capabilities-heading"
          style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif" }}
          className="text-center text-3xl font-bold tracking-[-0.03em] text-[#1F2C3C] sm:text-4xl"
        >
          How We Make Your Store <span className="text-[#C26445]">Advanced</span>
        </h2>

        <p className="mx-auto mt-2.5 max-w-xl text-center text-sm leading-7 text-[#455A65] sm:text-base">
          Select any capability to preview how we engineer catalog, checkout, fulfillment, and growth into your store.
        </p>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-[540px_minmax(0,1fr)] lg:gap-10">
          {/* circles with live preview */}
          <div className="flex flex-col items-center gap-5 lg:relative lg:block lg:h-[560px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[52px] top-0 z-0 hidden size-[560px] rounded-full bg-gradient-to-br from-[#EEF1F3] to-[#D9E0E4] lg:block"
            />
            <div className="z-20 flex size-44 items-center justify-center rounded-full bg-gradient-to-br from-[#455A65] to-[#1F2C3C] shadow-[0_20px_36px_-14px_rgba(31,44,60,.6)] lg:absolute lg:left-0 lg:top-1/2 lg:-translate-y-1/2">
              <h3
                style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif" }}
                className="text-center text-2xl font-bold uppercase leading-tight text-white"
              >
                Store
                <br />
                <span className="text-[#F2B544]">Stack</span>
                <br />
                Guide
              </h3>
            </div>

            <div
              aria-live="polite"
              className="z-20 w-full max-w-xs rounded-2xl bg-white p-4 shadow-[0_18px_40px_-18px_rgba(31,44,60,.45)] lg:absolute lg:left-[210px] lg:top-1/2 lg:w-[275px] lg:-translate-y-1/2"
            >
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#C26445]">
                Preview
              </p>
              <p className="mt-1 text-sm font-bold">{item.title}</p>
              <div
                key={active}
                className="mt-3 flex min-h-[130px] flex-col justify-center gap-2"
              >
                {item.preview}
              </div>
              {item.href ? (
                <Link
                  href={item.href}
                  className="mt-3 block rounded-full bg-[#C26445] py-2 text-center text-xs font-semibold text-white hover:bg-[#1F2C3C]"
                >
                  Explore capability
                </Link>
              ) : (
                <p className="mt-3 rounded-full bg-[#F4F6F8] py-2 text-center text-xs font-semibold text-[#455A65]">
                  Included in custom builds
                </p>
              )}
            </div>
          </div>

          {/* capability list */}
          <ul className="relative z-10 flex min-w-0 flex-col gap-2">
            {CAPABILITIES.map((cap, i) => (
              <li key={cap.title} className={`min-w-0 ${CURVE[i]}`}>
                <button
                  type="button"
                  aria-pressed={active === i}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`flex w-full min-w-0 items-center gap-4 rounded-full border p-1.5 pr-5 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C26445] ${
                    active === i
                      ? "border-[#455A65]/15 bg-[#FFFFFF] shadow-[0_14px_30px_-12px_rgba(31,44,60,.24),0_2px_6px_rgba(31,44,60,.08)]"
                      : "border-[#455A65]/10 bg-[#FFFFFF] shadow-[0_6px_18px_-10px_rgba(31,44,60,.14),0_1px_3px_rgba(31,44,60,.06)] hover:-translate-y-0.5 hover:border-[#455A65]/20 hover:shadow-[0_12px_24px_-12px_rgba(31,44,60,.2)]"
                  }`}
                >
                  <span
                    className={`flex size-14 shrink-0 items-center justify-center rounded-full shadow-md ring-4 ring-white transition-transform ${
                      active === i ? "scale-110" : ""
                    }`}
                    style={{ backgroundColor: cap.color, color: cap.on }}
                  >
                    <Icon d={cap.icon} className="size-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold sm:text-base">
                      {cap.title}
                    </span>
                    <span className="block text-xs leading-5 text-[#455A65] sm:text-sm">
                      {cap.text}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}