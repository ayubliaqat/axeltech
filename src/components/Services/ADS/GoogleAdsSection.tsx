"use client";

import Link from "next/link";

const HEADING = "var(--font-manrope), Manrope, sans-serif";
const BODY = "var(--font-inter), Inter, system-ui, sans-serif";

const CARD =
  "flex flex-col rounded-2xl border border-[#DCE3EA] bg-gradient-to-b from-white to-[#F7F9FB] p-4 shadow-[inset_0_1.5px_0_rgba(255,255,255,1),inset_0_-2px_4px_rgba(31,44,60,0.05),0_12px_26px_-14px_rgba(31,44,60,0.18),0_2px_6px_rgba(31,44,60,0.04)] transition duration-300 hover:-translate-y-0.5 hover:border-[#F2B544]/70";

const TILE =
  "rounded-xl border border-[#DCE3EA] bg-gradient-to-b from-white to-[#F3F6F9] shadow-[inset_0_1px_0_rgba(255,255,255,1),0_4px_10px_-5px_rgba(31,44,60,0.14)]";

export default function HowAdsGrowLeads() {
  return (
    <section
      aria-labelledby="how-ads-grow-heading"
      style={{ fontFamily: BODY }}
      className="w-full bg-white py-4 text-[#1F2C3C] sm:py-6"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <header className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F2B544]/50 bg-[#FEF7E6] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F2C3C]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C26445]" />
            Why Run Ads
          </span>
          <h2
            id="how-ads-grow-heading"
            style={{ fontFamily: HEADING }}
            className="mt-3 text-3xl font-extrabold tracking-tight text-[#1F2C3C] sm:text-4xl"
          >
            How ads help you grow leads
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#455A65] sm:text-base">
            Put your business in front of ready-to-buy customers, control your spend, and turn clicks into real enquiries.
          </p>
        </header>

        {/* Asymmetric Embossed Bento Grid matching reference image */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* LEFT AREA (6 cols): 2 top cards, 1 large center card, 2 bottom cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {/* Top-Left 1 */}
            <article className={CARD}>
              <div className={`${TILE} p-3`}>
                <div className="mb-2 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C26445]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F2B544]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#455A65]" />
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-[#1F2C3C]/10 bg-white px-2.5 py-1.5 text-[10px] font-medium text-[#455A65]">
                  <span>🔍</span>
                  <span>best service near me</span>
                </div>
                <div className="mt-2 h-2 w-4/5 rounded-full bg-[#1F2C3C]/15" />
                <div className="mt-1.5 h-2 w-1/2 rounded-full bg-[#F2B544]/60" />
              </div>
              <h3 style={{ fontFamily: HEADING }} className="mt-3 text-sm font-bold text-[#1F2C3C]">
                Instant visibility
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#455A65]">
                Appear at the top immediately instead of waiting months for organic rankings.
              </p>
            </article>

            {/* Top-Left 2 */}
            <article className={CARD}>
              <div className="space-y-2">
                <div className={`${TILE} flex items-center gap-2 p-2.5`}>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#1F2C3C] text-[10px] font-bold text-white">
                    ✓
                  </span>
                  <div className="flex-1 space-y-1">
                    <div className="text-[10px] font-bold text-[#1F2C3C]">Daily cap active</div>
                    <div className="h-1.5 w-3/4 rounded-full bg-[#1F2C3C]/12" />
                  </div>
                </div>
                <div className={`${TILE} flex items-center gap-2 p-2.5`}>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#C26445] text-[10px] font-bold text-white">
                    ✕
                  </span>
                  <div className="flex-1 space-y-1">
                    <div className="text-[10px] font-bold text-[#1F2C3C]">Wasted clicks blocked</div>
                    <div className="h-1.5 w-2/3 rounded-full bg-[#1F2C3C]/12" />
                  </div>
                </div>
              </div>
              <h3 style={{ fontFamily: HEADING }} className="mt-3 text-sm font-bold text-[#1F2C3C]">
                Full budget control
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#455A65]">
                Set daily limits and pause anytime so you never overspend.
              </p>
            </article>

            {/* Large Middle Card */}
            <article className={`${CARD} sm:col-span-2`}>
              <div className="rounded-xl border border-[#DCE3EA] bg-white p-3.5 shadow-sm">
                <div className="mb-3 flex items-center justify-between border-b border-[#EEF2F6] pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#C26445]" />
                    <span className="h-2 w-2 rounded-full bg-[#F2B544]" />
                    <span className="h-2 w-2 rounded-full bg-[#455A65]" />
                  </div>
                  <span className="text-[10px] font-semibold text-[#455A65]">Ad → Landing Page → Lead</span>
                  <span className="h-3 w-7 rounded-full bg-[#1F2C3C]" />
                </div>

                <div className="grid grid-cols-12 items-center gap-3">
                  <div className="col-span-4 space-y-2 rounded-lg border border-[#EEF2F6] bg-[#FAFBFD] p-2.5">
                    <span className="inline-block rounded bg-[#FEF7E6] px-1.5 py-0.5 text-[9px] font-bold text-[#1F2C3C]">
                      1. Ad Click
                    </span>
                    <div className="h-2 w-full rounded bg-[#1F2C3C]/15" />
                    <div className="h-2 w-3/4 rounded bg-[#1F2C3C]/10" />
                  </div>
                  <div className="col-span-4 space-y-2 rounded-lg border border-dashed border-[#C26445]/50 bg-[#FDF1EC]/50 p-2.5">
                    <span className="inline-block rounded bg-[#C26445] px-1.5 py-0.5 text-[9px] font-bold text-white">
                      2. Clear Offer
                    </span>
                    <div className="h-2 w-full rounded bg-[#1F2C3C]/15" />
                    <div className="h-2 w-2/3 rounded bg-[#1F2C3C]/10" />
                  </div>
                  <div className="col-span-4 flex flex-col items-center justify-center rounded-lg border border-[#EEF2F6] bg-[#FAFBFD] p-2.5 text-center">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2B544] text-sm font-bold text-[#1F2C3C]">
                      ✓
                    </span>
                    <span className="mt-1.5 text-[10px] font-bold text-[#1F2C3C]">3. Enquiry</span>
                  </div>
                </div>
              </div>
              <h3 style={{ fontFamily: HEADING }} className="mt-3 text-base font-bold text-[#1F2C3C]">
                Direct path from search to enquiry
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#455A65]">
                Every ad sends high-intent visitors to a focused page built to capture calls, WhatsApp messages, and form fills.
              </p>
            </article>

            {/* Bottom-Left 1 */}
            <article className={CARD}>
              <div className={`${TILE} p-2.5`}>
                <svg viewBox="0 0 120 38" className="h-9 w-full" aria-hidden="true">
                  <path
                    d="M4 32 L32 22 L58 26 L88 12 L116 6"
                    fill="none"
                    stroke="#C26445"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="116" cy="6" r="3" fill="#F2B544" />
                </svg>
              </div>
              <h3 style={{ fontFamily: HEADING }} className="mt-3 text-sm font-bold text-[#1F2C3C]">
                Faster results
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#455A65]">
                Bring in leads right away while long-term SEO builds momentum.
              </p>
            </article>

            {/* Bottom-Left 2 */}
            <article className={CARD}>
              <div className="flex items-center gap-2">
                <div className={`${TILE} flex h-12 w-12 shrink-0 items-center justify-center text-[#1F2C3C]`}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <div className="flex-1 space-y-1.5">
                  <div className={`${TILE} flex items-center gap-1.5 px-2 py-1 text-[10px] font-semibold text-[#1F2C3C]`}>
                    <span className="h-2 w-2 rounded-sm bg-[#1F2C3C]" /> Search
                  </div>
                  <div className={`${TILE} flex items-center gap-1.5 px-2 py-1 text-[10px] font-semibold text-[#1F2C3C]`}>
                    <span className="h-2 w-2 rounded-sm bg-[#C26445]" /> Social &amp; Video
                  </div>
                </div>
              </div>
              <h3 style={{ fontFamily: HEADING }} className="mt-3 text-sm font-bold text-[#1F2C3C]">
                Multi-channel reach
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#455A65]">
                Stay in front of buyers across Search, Maps, and social feeds.
              </p>
            </article>
          </div>

          {/* MIDDLE COLUMN (3 cols): 2 stacked vertical cards */}
          <div className="grid grid-cols-1 gap-4 lg:col-span-3">
            {/* Upper Tall Card */}
            <article className={`${CARD} justify-between`}>
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#1F2C3C] text-[10px] font-bold text-white">
                    1
                  </span>
                  <div className="h-2 flex-1 rounded-full bg-[#1F2C3C]/12" />
                </div>
                <div className={`${TILE} p-3`}>
                  <div className="mb-2 flex h-16 items-center justify-center rounded-lg border border-dashed border-[#CBD5E1] bg-white">
                    <svg viewBox="0 0 24 24" className="h-7 w-7 text-[#1F2C3C]" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <circle cx="11" cy="11" r="8" />
                      <path d="m21 21-4.3-4.3" />
                    </svg>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 rounded-md bg-[#FDF1EC] p-1.5">
                      <span className="h-3 w-3 rounded bg-[#C26445]" />
                      <span className="h-1.5 flex-1 rounded-full bg-[#1F2C3C]/15" />
                    </div>
                    <div className="flex items-center gap-2 rounded-md bg-[#FEF7E6] p-1.5">
                      <span className="h-3 w-3 rounded bg-[#F2B544]" />
                      <span className="h-1.5 flex-1 rounded-full bg-[#1F2C3C]/15" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <h3 style={{ fontFamily: HEADING }} className="text-sm font-bold text-[#1F2C3C]">
                  Reach ready buyers
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#455A65]">
                  Target people who are actively looking for your exact service right now—not cold audiences.
                </p>
              </div>
            </article>

            {/* Lower Tall Card */}
            <article className={`${CARD} justify-between`}>
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#C26445] text-[10px] font-bold text-white">
                    2
                  </span>
                  <div className="h-2 w-20 rounded-full bg-[#1F2C3C]/12" />
                </div>
                <div className="relative flex h-28 items-center justify-center rounded-xl border border-[#DCE3EA] bg-white">
                  <span className="absolute left-5 top-5 h-7 w-7 rotate-12 rounded-md bg-[#F2B544]/85" />
                  <span className="absolute bottom-5 right-5 h-8 w-8 -rotate-12 rounded-md bg-[#1F2C3C]" />
                  <svg viewBox="0 0 24 24" className="relative z-10 h-10 w-10 text-[#1F2C3C]" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M12 20V10M18 20V4M6 20v-4" />
                  </svg>
                </div>
              </div>
              <div className="mt-4">
                <h3 style={{ fontFamily: HEADING }} className="text-sm font-bold text-[#1F2C3C]">
                  Scale what converts
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#455A65]">
                  Double down on the ads and keywords that bring real phone calls and drop the rest.
                </p>
              </div>
            </article>
          </div>

          {/* RIGHT COLUMN (3 cols): 4 compact stacked reason cards */}
          <div className="grid grid-cols-1 gap-4 lg:col-span-3">
            <article className={CARD}>
              <div className="flex items-center gap-3">
                <div className={`${TILE} flex h-11 w-11 shrink-0 items-center justify-center text-[#C26445]`}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
                    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <h3 style={{ fontFamily: HEADING }} className="text-xs font-bold text-[#1F2C3C]">
                    Local targeting
                  </h3>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#455A65]">
                    Only show ads in cities and areas you serve.
                  </p>
                </div>
              </div>
            </article>

            <article className={CARD}>
              <div className="flex items-center gap-3">
                <div className={`${TILE} flex h-11 w-11 shrink-0 items-center justify-center text-[#1F2C3C]`}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
                    <path d="M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3" />
                  </svg>
                </div>
                <div>
                  <h3 style={{ fontFamily: HEADING }} className="text-xs font-bold text-[#1F2C3C]">
                    Smart retargeting
                  </h3>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#455A65]">
                    Bring back visitors who left without enquiring.
                  </p>
                </div>
              </div>
            </article>

            <article className={CARD}>
              <div className={`${TILE} mb-2.5 p-2`}>
                <svg viewBox="0 0 120 30" className="h-7 w-full" aria-hidden="true">
                  <path
                    d="M2 24 Q 20 8, 42 18 T 82 12 T 118 5"
                    fill="none"
                    stroke="#1F2C3C"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3 style={{ fontFamily: HEADING }} className="text-xs font-bold text-[#1F2C3C]">
                Measurable ROI
              </h3>
              <p className="mt-0.5 text-[11px] leading-snug text-[#455A65]">
                Know which ad drove every single lead.
              </p>
            </article>

            <article className={CARD}>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1F2C3C] text-white">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F2B544] text-[#1F2C3C]">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                  </span>
                </div>
                <span className="rounded-full bg-[#FDF1EC] px-2 py-0.5 text-[10px] font-bold text-[#C26445]">
                  Live
                </span>
              </div>
              <h3 style={{ fontFamily: HEADING }} className="mt-2.5 text-xs font-bold text-[#1F2C3C]">
                Direct calls &amp; forms
              </h3>
              <p className="mt-0.5 text-[11px] leading-snug text-[#455A65]">
                Track every phone call, form, and chat lead.
              </p>
            </article>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center rounded-full bg-[#C26445] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_-10px_rgba(194,100,69,0.65)] transition hover:-translate-y-0.5 hover:brightness-110"
          >
            Talk to AxelTech about your ads
          </Link>
        </div>
      </div>
    </section>
  );
}