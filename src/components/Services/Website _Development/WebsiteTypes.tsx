"use client";

import React from "react";

const CARD_STYLE =
  "relative flex h-full flex-col justify-between rounded-[28px] border border-[#1F2C3C]/[0.06] bg-gradient-to-b from-[#FFFFFF] to-[#F3F6FA] p-6 shadow-[inset_0_2px_0_rgba(255,255,255,1),inset_0_-3px_6px_rgba(31,44,60,0.06),0_18px_36px_-16px_rgba(31,44,60,0.18),0_3px_8px_rgba(31,44,60,0.06)] transition duration-300 hover:-translate-y-1";

const MINI_TILE =
  "flex h-[62px] items-center justify-center rounded-2xl border border-[#1F2C3C]/[0.07] bg-gradient-to-b from-[#FFFFFF] to-[#F1F5F9] shadow-[inset_0_1.5px_0_rgba(255,255,255,1),inset_0_-2px_3px_rgba(31,44,60,0.06),0_6px_12px_-6px_rgba(31,44,60,0.18)]";

const SUB_TILE =
  "rounded-xl border border-[#1F2C3C]/[0.06] bg-gradient-to-b from-[#FFFFFF] to-[#F4F7FA] shadow-[inset_0_1.5px_0_rgba(255,255,255,1),0_6px_14px_-6px_rgba(31,44,60,0.15)]";

export default function WebsiteTypesSection() {
  return (
    <section
      aria-labelledby="website-types-heading"
      className="w-full bg-white py-12 font-[family-name:var(--font-manrope)] md:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto mb-10 max-w-xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#455A65]">
            Capabilities
          </p>
          <h2
            id="website-types-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-[#1F2C3C] md:text-3xl lg:text-4xl"
          >
            Types of Websites
          </h2>
          <p className="mt-2 text-sm text-[#455A65] md:text-base">
            Core web architectures engineered by AxelTech for speed, clarity, and long-term scale.
          </p>
        </div>

        {/* Perfectly Aligned 3x2 Embossed Grid */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {/* 1. Custom Web Apps */}
          <article className={CARD_STYLE}>
            <div className="min-h-[60px]">
              <h3 className="text-xl font-bold tracking-tight text-[#1F2C3C]">
                Custom Web Apps
              </h3>
              <p className="mt-1 text-sm text-[#455A65]">
                Tailored full-stack platforms &amp; digital solutions
              </p>
            </div>

            <div className="my-5 flex h-28 items-center justify-between gap-2">
              <div className="shrink-0 select-none text-4xl font-black tracking-tighter text-[#CBD5E1] drop-shadow-[0_4px_4px_rgba(31,44,60,0.14)]">
                &lt;/&gt;
              </div>
              <svg viewBox="0 0 210 100" className="h-full w-full" aria-hidden="true">
                <path
                  d="M0 50 H20 C28 50 28 22 38 22 H48 M20 50 C28 50 28 78 38 78 H48"
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="48" cy="22" r="4" fill="#F8FAFC" stroke="#C26445" strokeWidth="2.5" />
                <circle cx="48" cy="78" r="4" fill="#F8FAFC" stroke="#C26445" strokeWidth="2.5" />
                <rect x="58" y="10" width="96" height="80" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
                <circle cx="70" cy="22" r="2.2" fill="#C26445" />
                <circle cx="78" cy="22" r="2.2" fill="#F2B544" />
                <circle cx="86" cy="22" r="2.2" fill="#1F2C3C" opacity="0.4" />
                <line x1="58" y1="31" x2="154" y2="31" stroke="#E2E8F0" strokeWidth="1.5" />
                <rect x="106" y="40" width="14" height="14" rx="3.5" fill="#C26445" />
                <rect x="106" y="64" width="14" height="14" rx="3.5" fill="#455A65" />
                <rect x="125" y="43" width="20" height="3.5" rx="1.5" fill="#CBD5E1" />
                <rect x="125" y="49" width="14" height="3" rx="1.5" fill="#E2E8F0" />
                <rect x="125" y="67" width="20" height="3.5" rx="1.5" fill="#CBD5E1" />
                <rect x="125" y="73" width="14" height="3" rx="1.5" fill="#E2E8F0" />
                <path
                  d="M72 58 H88 C94 58 94 47 100 47 H106 M88 58 C94 58 94 71 100 71 H106"
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="1.6"
                />
                <circle cx="70" cy="58" r="3" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.6" />
                <path
                  d="M154 44 H178 L194 24 M154 54 H196 M154 64 H178 L194 82"
                  fill="none"
                  stroke="#F2B544"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="196" cy="22" r="4" fill="#FFFBEB" stroke="#F2B544" strokeWidth="2.2" />
                <circle cx="198" cy="54" r="4" fill="#FFFBEB" stroke="#F2B544" strokeWidth="2.2" />
                <circle cx="196" cy="84" r="4" fill="#FFFBEB" stroke="#F2B544" strokeWidth="2.2" />
              </svg>
            </div>

            <div className="relative pt-1 pb-2">
              <div className="grid grid-cols-4 gap-2.5">
                <div className={MINI_TILE}>
                  <svg viewBox="0 0 40 30" className="h-8 w-10" aria-hidden="true">
                    <rect x="2" y="3" width="36" height="24" rx="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
                    <rect x="6" y="8" width="12" height="2.5" rx="1" fill="#94A3B8" />
                    <rect x="26" y="16" width="3" height="7" rx="1" fill="#C26445" />
                    <rect x="31" y="12" width="3" height="11" rx="1" fill="#F2B544" />
                  </svg>
                </div>
                <div className={MINI_TILE}>
                  <span className="rounded-lg border border-[#1F2C3C]/15 bg-white px-2 py-1 text-[10px] font-bold text-[#455A65] shadow-sm">
                    API
                  </span>
                </div>
                <div className={MINI_TILE}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#455A65]" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <ellipse cx="12" cy="5" rx="8" ry="3" />
                    <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
                  </svg>
                </div>
                <div className={MINI_TILE}>
                  <svg viewBox="0 0 44 28" className="h-6 w-10" aria-hidden="true">
                    <rect x="3" y="4" width="12" height="8" rx="2" fill="#F2B544" />
                    <rect x="29" y="16" width="12" height="8" rx="2" fill="#455A65" />
                    <path d="M15 8 H22 V20 H29" fill="none" stroke="#94A3B8" strokeWidth="2" />
                  </svg>
                </div>
              </div>
              <div className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#C26445] px-4 py-1 text-[11px] font-semibold text-white shadow-[0_6px_14px_-4px_rgba(194,100,69,0.55)]">
                Built with Next.js &amp; React
              </div>
            </div>
          </article>

          {/* 2. E-Commerce Stores */}
          <article className={CARD_STYLE}>
            <div className="min-h-[60px]">
              <h3 className="text-xl font-bold tracking-tight text-[#1F2C3C]">
                E-Commerce Stores
              </h3>
              <p className="mt-1 text-sm text-[#455A65]">
                High-conversion digital storefronts &amp; checkouts
              </p>
            </div>

            <div className="my-5 flex h-28 items-center justify-between gap-2.5">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center">
                <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-[0_6px_8px_rgba(31,44,60,0.12)]" aria-hidden="true">
                  <path d="M18 28 h34 l3 38 H15 z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
                  <path d="M26 28 v-6 a9 9 0 0 1 18 0 v6" fill="none" stroke="#94A3B8" strokeWidth="2.5" />
                  <path
                    d="M36 46 h6 l5 18 h19 l4 -12 H45"
                    fill="none"
                    stroke="#C26445"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="50" cy="69" r="3" fill="#C26445" />
                  <circle cx="64" cy="69" r="3" fill="#C26445" />
                </svg>
              </div>
              <div className="grid flex-1 grid-cols-2 gap-2">
                <div className={`${SUB_TILE} flex flex-col items-center p-2`}>
                  <div className="mb-1.5 flex h-10 w-full items-center justify-center rounded-lg bg-[#F1F5F9]">
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#64748B]" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                      <path d="M16 10a4 4 0 0 1-8 0" />
                    </svg>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#CBD5E1]" />
                  <div className="mt-1.5 h-2 w-9 self-end rounded-full bg-[#C26445]" />
                </div>
                <div className={`${SUB_TILE} flex flex-col items-center p-2`}>
                  <div className="mb-1.5 flex h-10 w-full items-center justify-center rounded-lg bg-[#F1F5F9]">
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#64748B]" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <circle cx="9" cy="21" r="1" />
                      <circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                  </div>
                  <div className="text-[8px] leading-none text-[#F2B544]">★★★★</div>
                  <div className="mt-1.5 h-2 w-9 self-end rounded-full bg-[#C26445]" />
                </div>
              </div>
            </div>

            <div className="relative pt-1 pb-2">
              <div className="grid grid-cols-4 gap-2.5">
                <div className={MINI_TILE}>
                  <div className="grid grid-cols-2 gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#CBD5E1]" />
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#94A3B8]" />
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#94A3B8]" />
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#CBD5E1]" />
                  </div>
                </div>
                <div className={MINI_TILE}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#F2B544]" fill="currentColor">
                    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                    <circle cx="7" cy="7" r="1.5" fill="#FFFFFF" />
                  </svg>
                </div>
                <div className={MINI_TILE}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#455A65]" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                </div>
                <div className={MINI_TILE}>
                  <svg viewBox="0 0 40 26" className="h-6 w-9" aria-hidden="true">
                    <path d="M4 21 L14 14 L22 17 L34 6" fill="none" stroke="#C26445" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M28 6 H34 V12" fill="none" stroke="#C26445" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <div className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#F2B544] px-4 py-1 text-[11px] font-semibold text-[#1F2C3C] shadow-[0_6px_14px_-4px_rgba(242,181,68,0.55)]">
                Shopify &amp; WooCommerce
              </div>
            </div>
          </article>

          {/* 3. WordPress & CMS Sites */}
          <article className={CARD_STYLE}>
            <div className="min-h-[60px]">
              <h3 className="text-xl font-bold tracking-tight text-[#1F2C3C]">
                WordPress &amp; CMS Sites
              </h3>
              <p className="mt-1 text-sm text-[#455A65]">
                Easy-to-manage marketing sites &amp; blogs
              </p>
            </div>

            <div className="my-5 flex h-28 items-center justify-between gap-2.5">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 border-[#E2E8F0] bg-gradient-to-b from-white to-[#EEF2F6] text-4xl font-serif font-bold text-[#94A3B8] shadow-[inset_0_2px_4px_rgba(255,255,255,1),0_8px_16px_-6px_rgba(31,44,60,0.2)]">
                W
              </div>
              <div className={`${SUB_TILE} flex h-20 flex-1 gap-1.5 p-2`}>
                <div className="w-1/4 rounded-md bg-[#455A65]/15 p-1">
                  <div className="h-2 w-full rounded bg-[#455A65]" />
                </div>
                <div className="flex flex-1 flex-col gap-1.5">
                  <div className="h-6 rounded-md bg-[#E2E8F0]/70" />
                  <div className="flex-1 rounded-md border border-dashed border-[#94A3B8]/60" />
                </div>
              </div>
              <div className="flex h-20 w-10 shrink-0 flex-col items-center justify-center gap-1.5">
                <div className="h-8 w-8 rounded-lg bg-[#C26445] shadow-md shadow-[#C26445]/30" />
                <div className="h-8 w-8 rounded-lg bg-[#F2B544] shadow-md shadow-[#F2B544]/30" />
              </div>
            </div>

            <div className="relative pt-1 pb-2">
              <div className="grid grid-cols-4 gap-2.5">
                <div className={MINI_TILE}>
                  <svg viewBox="0 0 36 28" className="h-6 w-8" aria-hidden="true">
                    <rect x="2" y="3" width="32" height="22" rx="3" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
                    <line x1="2" y1="8" x2="34" y2="8" stroke="#CBD5E1" strokeWidth="1.5" />
                    <rect x="6" y="12" width="10" height="9" rx="1.5" fill="#E2E8F0" />
                    <rect x="19" y="12" width="11" height="4" rx="1" fill="#CBD5E1" />
                  </svg>
                </div>
                <div className={MINI_TILE}>
                  <span className="rounded-lg bg-[#C26445] px-2 py-1 text-[10px] font-semibold text-white shadow-sm">
                    Publish
                  </span>
                </div>
                <div className={MINI_TILE}>
                  <svg viewBox="0 0 36 26" className="h-6 w-8" aria-hidden="true">
                    <rect x="13" y="2" width="10" height="6" rx="1.5" fill="#94A3B8" />
                    <rect x="3" y="17" width="8" height="6" rx="1.5" fill="#CBD5E1" />
                    <rect x="14" y="17" width="8" height="6" rx="1.5" fill="#CBD5E1" />
                    <rect x="25" y="17" width="8" height="6" rx="1.5" fill="#CBD5E1" />
                    <path d="M18 8 V13 M7 17 V13 H29 V17 M18 13 V17" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
                  </svg>
                </div>
                <div className={MINI_TILE}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#455A65]" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="M21 15l-5-5L5 21" />
                  </svg>
                </div>
              </div>
              <div className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#1F2C3C] px-4 py-1 text-[11px] font-semibold text-white shadow-[0_6px_14px_-4px_rgba(31,44,60,0.45)]">
                No-Code Content Management
              </div>
            </div>
          </article>

          {/* 4. SaaS & Web Portals */}
          <article className={CARD_STYLE}>
            <div className="min-h-[60px]">
              <h3 className="text-xl font-bold tracking-tight text-[#1F2C3C]">
                SaaS &amp; Web Portals
              </h3>
              <p className="mt-1 text-sm text-[#455A65]">
                Subscription platforms, user portals &amp; dashboards
              </p>
            </div>

            <div className="my-5 flex h-28 items-center justify-between gap-2">
              <div className="flex w-24 shrink-0 flex-col gap-2">
                <div className={`${SUB_TILE} flex items-center gap-1.5 p-1.5`}>
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C26445]/20 text-[9px] text-[#C26445]">
                    ●
                  </span>
                  <div className="flex-1 space-y-1">
                    <div className="h-1.5 w-full rounded-full bg-[#94A3B8]" />
                    <div className="h-1.5 w-2/3 rounded-full bg-[#CBD5E1]" />
                  </div>
                </div>
                <div className={`${SUB_TILE} flex items-center gap-1.5 p-1.5`}>
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#455A65]/20 text-[9px] text-[#455A65]">
                    ●
                  </span>
                  <div className="flex-1 space-y-1">
                    <div className="h-1.5 w-full rounded-full bg-[#94A3B8]" />
                    <div className="h-1.5 w-1/2 rounded-full bg-[#CBD5E1]" />
                  </div>
                </div>
              </div>
              <div className={`${SUB_TILE} flex h-20 flex-1 flex-col p-2`}>
                <div className="mb-1.5 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C26445]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F2B544]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1F2C3C]/30" />
                </div>
                <svg viewBox="0 0 120 48" className="h-full w-full" aria-hidden="true">
                  <rect x="8" y="30" width="12" height="16" rx="2" fill="#CBD5E1" />
                  <rect x="28" y="22" width="12" height="24" rx="2" fill="#CBD5E1" />
                  <rect x="48" y="26" width="12" height="20" rx="2" fill="#94A3B8" />
                  <rect x="68" y="14" width="12" height="32" rx="2" fill="#94A3B8" />
                  <rect x="88" y="8" width="12" height="38" rx="2" fill="#455A65" />
                  <path d="M8 32 L34 18 L58 24 L98 6" fill="none" stroke="#1F2C3C" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </div>
            </div>

            <div className="relative pt-1 pb-2">
              <div className="grid grid-cols-4 gap-2.5">
                <div className={MINI_TILE}>
                  <svg viewBox="0 0 40 24" className="h-6 w-9" aria-hidden="true">
                    <path d="M2 20 Q 10 12, 18 16 T 38 4" fill="none" stroke="#C26445" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </div>
                <div className={MINI_TILE}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#455A65]" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                  </svg>
                </div>
                <div className={MINI_TILE}>
                  <div className="space-y-1.5">
                    <div className="flex h-3 w-7 items-center justify-end rounded-full bg-[#F2B544] p-0.5">
                      <span className="h-2 w-2 rounded-full bg-white" />
                    </div>
                    <div className="flex h-3 w-7 items-center justify-start rounded-full bg-[#CBD5E1] p-0.5">
                      <span className="h-2 w-2 rounded-full bg-white" />
                    </div>
                  </div>
                </div>
                <div className={MINI_TILE}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#455A65]" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" stroke="#C26445" strokeWidth="2" />
                  </svg>
                </div>
              </div>
              <div className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#C26445] px-4 py-1 text-[11px] font-semibold text-white shadow-[0_6px_14px_-4px_rgba(194,100,69,0.55)]">
                Scale &amp; Automate
              </div>
            </div>
          </article>

          {/* 5. Corporate & Agency */}
          <article className={CARD_STYLE}>
            <div className="min-h-[60px]">
              <h3 className="text-xl font-bold tracking-tight text-[#1F2C3C]">
                Corporate &amp; Agency
              </h3>
              <p className="mt-1 text-sm text-[#455A65]">
                Services, case studies &amp; booking flows
              </p>
            </div>

            <div className="my-5 flex h-28 items-center justify-between gap-2.5">
              <div className={`${SUB_TILE} flex h-20 w-20 shrink-0 items-center justify-center`}>
                <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#1F2C3C]" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                  <circle cx="9" cy="15" r="1.5" fill="#C26445" stroke="none" />
                  <circle cx="15" cy="15" r="1.5" fill="#F2B544" stroke="none" />
                </svg>
              </div>
              <div className="flex flex-1 flex-col gap-2">
                {["Consultation booked", "Case study viewed", "Quote requested"].map((item, i) => (
                  <div key={item} className={`${SUB_TILE} flex items-center justify-between px-2.5 py-1.5`}>
                    <span className="truncate text-[10px] font-semibold text-[#1F2C3C]">{item}</span>
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: i === 0 ? "#C26445" : i === 1 ? "#F2B544" : "#455A65" }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="relative pt-1 pb-2">
              <div className="grid grid-cols-4 gap-2.5">
                <div className={MINI_TILE}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#1F2C3C]" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M3 21h18M5 21V7l7-4 7 4v14" />
                  </svg>
                </div>
                <div className={MINI_TILE}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#C26445]" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="2" y="7" width="20" height="14" rx="2" />
                    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                  </svg>
                </div>
                <div className={MINI_TILE}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#F2B544]" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 3" />
                  </svg>
                </div>
                <div className={MINI_TILE}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#455A65]" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
              </div>
              <div className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#1F2C3C] px-4 py-1 text-[11px] font-semibold text-white shadow-[0_6px_14px_-4px_rgba(31,44,60,0.45)]">
                Lead-Gen &amp; Booking Ready
              </div>
            </div>
          </article>

          {/* 6. E-Learning & LMS */}
          <article className={CARD_STYLE}>
            <div className="min-h-[60px]">
              <h3 className="text-xl font-bold tracking-tight text-[#1F2C3C]">
                E-Learning &amp; LMS
              </h3>
              <p className="mt-1 text-sm text-[#455A65]">
                Video lessons, quizzes &amp; progress tracking
              </p>
            </div>

            <div className="my-5 flex h-28 items-center justify-between gap-2.5">
              <div className={`${SUB_TILE} flex h-20 w-20 shrink-0 items-center justify-center`}>
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C26445] text-white shadow-md shadow-[#C26445]/35">
                  <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
              </div>
              <div className={`${SUB_TILE} flex h-20 flex-1 flex-col justify-between p-2.5`}>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-[#1F2C3C]">Course Progress</span>
                  <span className="text-[10px] font-bold text-[#C26445]">78%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#455A65]/15">
                  <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-[#C26445] to-[#F2B544]" />
                </div>
                <div className="flex gap-1.5">
                  <span className="h-1.5 w-1/2 rounded-full bg-[#CBD5E1]" />
                  <span className="h-1.5 w-1/4 rounded-full bg-[#E2E8F0]" />
                </div>
              </div>
            </div>

            <div className="relative pt-1 pb-2">
              <div className="grid grid-cols-4 gap-2.5">
                <div className={MINI_TILE}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#455A65]" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <polygon points="10 9 15 12 10 15 10 9" fill="#C26445" stroke="none" />
                  </svg>
                </div>
                <div className={MINI_TILE}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#1F2C3C]" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
                </div>
                <div className={MINI_TILE}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#F2B544]" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                  </svg>
                </div>
                <div className={MINI_TILE}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#C26445]" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M9 11l3 3L22 4" />
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                  </svg>
                </div>
              </div>
              <div className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#455A65] px-4 py-1 text-[11px] font-semibold text-white shadow-[0_6px_14px_-4px_rgba(69,90,101,0.45)]">
                Courses &amp; Certificates
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}