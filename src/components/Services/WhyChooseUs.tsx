"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";

const chip = "rounded-lg border border-[#455A65]/15 bg-[#F4F6F8] px-2.5 py-1.5 text-[11px] font-semibold";
const bar = "block h-2 rounded-full bg-[#455A65]/15";

type Feature = {
  title: string;
  text: string;
  color: string;
  on: string;
  icon: string;
  /** Add the tool's route here when it is ready, e.g. "/tools/service-selector" */
  href?: string;
  preview: ReactNode;
};

const FEATURES: Feature[] = [
  {
    title: "Interactive Service Selector",
    text: "Select a service and explore its capabilities.",
    color: "#C26445",
    on: "#FFFFFF",
    icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
    preview: (
      <>
        <div className="grid grid-cols-3 gap-1.5">
          <span className={`${chip} !bg-[#C26445] text-white`}>Web</span>
          <span className={chip}>SEO</span>
          <span className={chip}>Ads</span>
        </div>
        <span className={`${bar} wc-in w-full`} />
        <span className={`${bar} wc-in w-4/5`} />
        <span className={`${bar} wc-in w-3/5`} />
      </>
    ),
  },
  {
    title: "Business Goal Planner",
    text: "Define your goals and get a suggested starting plan.",
    color: "#F2B544",
    on: "#1F2C3C",
    icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
    preview: (
      <>
        {["More enquiries", "Better website", "Start with SEO"].map((t, i) => (
          <div key={t} className={`${chip} wc-in flex items-center gap-2`} style={{ animationDelay: `${i * 0.25}s` }}>
            <span className="flex size-4 items-center justify-center rounded-full bg-[#F2B544] text-[10px]">✓</span>
            {t}
          </div>
        ))}
      </>
    ),
  },
  {
    title: "Website Feature Explorer",
    text: "Select features and see what your website could include.",
    color: "#455A65",
    on: "#FFFFFF",
    icon: "M3 5h18v14H3zM3 9h18M7 13h5M7 16h9",
    preview: (
      <div className="wc-in rounded-lg border border-[#455A65]/20 p-2">
        <span className="block h-8 rounded bg-[#1F2C3C]" />
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {["Booking", "Blog", "Shop"].map((t) => (
            <span key={t} className={`${chip} text-center`}>{t}</span>
          ))}
        </div>
        <span className="mt-2 block h-5 w-1/2 rounded-full bg-[#C26445]" />
      </div>
    ),
  },
  {
    title: "Growth Path Preview",
    text: "Explore a possible growth strategy.",
    color: "#C26445",
    on: "#FFFFFF",
    icon: "M4 19l6-6 4 3 6-9M15 7h5v5",
    preview: (
      <>
        <div className="flex h-20 items-end gap-2">
          {[30, 48, 68, 100].map((h, i) => (
            <span key={h} className="wc-grow flex-1 rounded-t bg-[#C26445]" style={{ height: `${h}%`, animationDelay: `${i * 0.15}s` }} />
          ))}
        </div>
        <p className="text-center text-[11px] font-semibold">Website → SEO → Ads → Scale</p>
      </>
    ),
  },
  {
    title: "Project Brief Builder",
    text: "Describe your project and generate a project brief.",
    color: "#1F2C3C",
    on: "#FFFFFF",
    icon: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5",
    preview: (
      <div className="wc-in space-y-2 rounded-lg border border-[#455A65]/20 p-3">
        <p className="text-[11px] font-bold">Project brief</p>
        <p className="text-[11px]">Goal: online store</p>
        <p className="text-[11px]">Audience: local buyers</p>
        <span className={`${bar} w-full`} />
        <span className={`${bar} w-2/3`} />
      </div>
    ),
  },
  {
    title: "AI Business Assistant",
    text: "Ask questions and get guidance about suitable solutions.",
    color: "#F2B544",
    on: "#1F2C3C",
    icon: "M4 4h16v12H9l-5 4zM9 10h.01M12 10h.01M15 10h.01",
    preview: (
      <>
        <p className="wc-in ml-auto w-fit rounded-xl bg-[#1F2C3C] px-3 py-2 text-[11px] text-white">How do I get more leads?</p>
        <p className="wc-in w-fit rounded-xl bg-[#F4F6F8] px-3 py-2 text-[11px]" style={{ animationDelay: ".6s" }}>Let&apos;s start with your website and search visibility.</p>
      </>
    ),
  },
];

/* horizontal shift of each row so the icons follow the circle's curve (desktop) */
const CURVE = ["lg:-ml-24", "lg:-ml-10", "lg:ml-0", "lg:ml-0", "lg:-ml-10", "lg:-ml-24"];

function Icon({ d, className }: { d: string; className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

export default function WhyChooseUsSection() {
  const [active, setActive] = useState(0);
  const f = FEATURES[active];

  return (
    <section aria-labelledby="why-us-top-heading" className="w-full overflow-hidden bg-white pt-6 pb-12 text-[#1F2C3C] sm:pt-8 sm:pb-16">
      <style>{`
        @keyframes wc-in { from { opacity: 0; transform: translateY(10px); } }
        @keyframes wc-grow { from { transform: scaleY(0); } }
        .wc-in { animation: wc-in .5s ease-out backwards; }
        .wc-grow { transform-origin: bottom; animation: wc-grow .7s ease-out backwards; }
        @media (prefers-reduced-motion: reduce) { .wc-in, .wc-grow { animation: none; } }
      `}</style>

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <h2
          id="why-us-top-heading"
          style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif" }}
          className="text-center text-3xl font-bold tracking-[-0.03em] text-[#1F2C3C] sm:text-4xl"
        >
          All your web solutions Made easier
        </h2>

        <p className="mx-auto mt-2.5 max-w-xl text-center text-sm leading-7 text-[#455A65] sm:text-base">
          Don&apos;t just read about what we do. Try it: pick a feature and see a preview of how we help you plan.
        </p>

        <div className="mt-7 grid items-center gap-8 lg:grid-cols-[560px_minmax(0,1fr)] lg:gap-10">
          {/* circles with live preview */}
          <div className="flex flex-col items-center gap-5 lg:relative lg:block lg:h-[500px]">
            <div aria-hidden="true" className="absolute left-[60px] top-0 hidden size-[500px] rounded-full bg-gradient-to-br from-[#EEF1F3] to-[#D9E0E4] lg:block" />
            <div className="z-10 flex size-44 items-center justify-center rounded-full bg-gradient-to-br from-[#455A65] to-[#1F2C3C] shadow-[0_20px_36px_-14px_rgba(31,44,60,.6)] lg:absolute lg:left-0 lg:top-1/2 lg:-translate-y-1/2">
              <h3
                id="why-us-heading"
                style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif" }}
                className="text-center text-2xl font-bold uppercase leading-tight text-white"
              >
                Why
                <br />
                <span className="text-[#F2B544]">Choose</span>
                <br />
                Us
              </h3>
            </div>

            <div aria-live="polite" className="z-10 w-full max-w-xs rounded-2xl bg-white p-4 shadow-[0_18px_40px_-18px_rgba(31,44,60,.45)] lg:absolute lg:left-[215px] lg:top-1/2 lg:w-[270px] lg:-translate-y-1/2">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#C26445]">Preview</p>
              <p className="mt-1 text-sm font-bold">{f.title}</p>
              <div key={active} className="mt-3 flex min-h-[130px] flex-col justify-center gap-2">
                {f.preview}
              </div>
              {f.href ? (
                <Link href={f.href} className="mt-3 block rounded-full bg-[#C26445] py-2 text-center text-xs font-semibold text-white hover:bg-[#1F2C3C]">
                  Try this tool
                </Link>
              ) : (
                <p className="mt-3 rounded-full bg-[#F4F6F8] py-2 text-center text-xs font-semibold text-[#455A65]">Tool coming soon</p>
              )}
            </div>
          </div>

          {/* feature list */}
          <ul className="flex flex-col gap-2">
            {FEATURES.map((item, i) => (
              <li key={item.title} className={CURVE[i]}>
                <button
                  type="button"
                  aria-pressed={active === i}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`flex w-full items-center gap-4 rounded-full border p-1.5 pr-5 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C26445] ${
                    active === i
                      ? "border-[#455A65]/15 bg-[#FFFFFF] shadow-[0_14px_30px_-12px_rgba(31,44,60,.24),0_2px_6px_rgba(31,44,60,.08)]"
                      : "border-[#455A65]/10 bg-[#FFFFFF] shadow-[0_6px_18px_-10px_rgba(31,44,60,.14),0_1px_3px_rgba(31,44,60,.06)] hover:-translate-y-0.5 hover:border-[#455A65]/20 hover:shadow-[0_12px_24px_-12px_rgba(31,44,60,.2)]"
                  }`}
                >
                  <span className={`flex size-14 shrink-0 items-center justify-center rounded-full shadow-md ring-4 ring-white transition-transform ${active === i ? "scale-110" : ""}`} style={{ backgroundColor: item.color, color: item.on }}>
                    <Icon d={item.icon} className="size-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold sm:text-base">{item.title}</span>
                    <span className="block text-xs leading-5 text-[#455A65] sm:text-sm">{item.text}</span>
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