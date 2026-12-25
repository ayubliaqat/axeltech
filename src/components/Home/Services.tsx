"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

const SANS = "var(--font-inter), Inter, sans-serif";
const HEADING_FONT = "var(--font-manrope), Manrope, sans-serif";

function IconRing({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex aspect-square size-12 rounded-full border border-[#455A65]/20 bg-[#FFFFFF] before:absolute before:-inset-2 before:rounded-full before:border before:border-[#C26445]/20">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="m-auto size-5 text-[#C26445]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </div>
  );
}

function Copy({ title, text, chips }: { title: string; text: string; chips?: string[] }) {
  return (
    <div className="space-y-2">
      <h3
        style={{ fontFamily: HEADING_FONT }}
        className="text-lg font-semibold tracking-[-0.02em] text-[#1F2C3C]"
      >
        {title}
      </h3>
      <p style={{ fontFamily: SANS }} className="max-w-xs text-sm leading-6 text-[#455A65]">
        {text}
      </p>
      {chips && (
        <ul className="flex flex-wrap gap-1.5 pt-1.5">
          {chips.map((c) => (
            <li
              key={c}
              style={{ fontFamily: SANS }}
              className="rounded-full border border-[#C26445]/20 bg-[#f4e8e6]/70 px-2.5 py-1 text-[11px] font-medium text-[#1F2C3C]"
            >
              {c}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Card({
  className = "",
  d = 0,
  children,
}: {
  className?: string;
  d?: number;
  children: ReactNode;
}) {
  const move = (e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 5}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 7}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const leave = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };
  return (
    <div
      onMouseMove={move}
      onMouseLeave={leave}
      className={`sv-card relative overflow-hidden rounded-2xl border p-6 ${className}`}
      style={{ ["--d" as string]: `${d}s` }}
    >
      {children}
    </div>
  );
}

const leads = [
  { n: "Sara M.", t: "Asked for a quote", c: "#C26445" },
  { n: "Daniel R.", t: "Booked a call", c: "#F2B544" },
  { n: "Priya K.", t: "Sent an enquiry", c: "#2B424F" },
];

const content = [
  { t: "Reels", c: "#C26445", side: "l" },
  { t: "Posts", c: "#F2B544", side: "r" },
  { t: "Stories", c: "#2B424F", side: "l" },
];

export default function ServicesSection() {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      const f = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(f);
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="services"
      aria-labelledby="services-heading"
      style={{ fontFamily: SANS }}
      className={`relative w-full overflow-hidden bg-[#FFFFFF] py-12 text-[#1F2C3C] sm:py-16 ${
        inView ? "sv-in" : ""
      }`}
    >
      <style>{`
        @keyframes svDraw { from { stroke-dashoffset: 260; } to { stroke-dashoffset: 0; } }
        @keyframes svDrop { 0% { transform: translateY(0); opacity: 0; } 20% { opacity: 1; } 100% { transform: translateY(70px); opacity: 0; } }
        @keyframes svPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.08); } }
        @keyframes svRow { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: none; } }
        @keyframes svSpin { to { transform: rotate(360deg); } }

        .sv-reveal { opacity: 0; transform: translateY(20px); transition: opacity .7s cubic-bezier(.22,1,.36,1), transform .7s cubic-bezier(.22,1,.36,1); transition-delay: var(--d,0s); }
        .sv-in .sv-reveal { opacity: 1; transform: none; }
        @keyframes svRise { from { opacity: 0; transform: perspective(900px) translateY(28px) scale(.97); } to { opacity: 1; transform: perspective(900px) translateY(0) scale(1); } }

        .sv-card {
          --rx: 0deg; --ry: 0deg; --ty: 0px;
          opacity: 0;
          background: linear-gradient(180deg, #ffffff 0%, #fdf9f6 100%);
          border-color: rgba(31,47,64,.08);
          box-shadow: inset 0 1px 0 #fff, 0 1px 2px rgba(31,47,64,.06), 0 10px 20px -8px rgba(31,47,64,.16), 0 26px 44px -22px rgba(31,47,64,.30);
          transform: perspective(900px) translateY(var(--ty)) rotateX(var(--rx)) rotateY(var(--ry));
          transition: transform .18s ease-out, box-shadow .3s, border-color .3s;
          will-change: transform;
        }
        .sv-in .sv-card { opacity: 1; animation: svRise .85s cubic-bezier(.22,1,.36,1) var(--d,0s) backwards; }
        .sv-in .sv-card:hover { --ty: -6px; border-color: rgba(194,100,69,.4); box-shadow: inset 0 1px 0 #fff, 0 2px 4px rgba(31,47,64,.08), 0 20px 32px -10px rgba(31,47,64,.24), 0 44px 64px -26px rgba(194,100,69,.38); }
        .sv-card::after { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity .3s; background: radial-gradient(340px circle at var(--mx,50%) var(--my,0%), rgba(242,181,68,.18), transparent 60%); }
        .sv-card:hover::after { opacity: 1; }
        .sv-el { transform-box: fill-box; transform-origin: center; }
        .sv-pulse { animation: svPulse 2.2s ease-in-out infinite; }
        .sv-spin { animation: svSpin 30s linear infinite; }
        .sv-drop { animation: svDrop 2.6s ease-in infinite; }
        .sv-line { stroke-dasharray: 260; stroke-dashoffset: 260; }
        .sv-in .sv-line { animation: svDraw 1.6s ease-out .6s forwards; }
        .sv-row { opacity: 0; }
        .sv-in .sv-row { animation: svRow .55s ease-out forwards; animation-delay: var(--d,0s); }

        @media (prefers-reduced-motion: reduce) {
          .sv-reveal { opacity: 1 !important; transform: none !important; transition: none !important; }
          .sv-card { opacity: 1 !important; animation: none !important; transform: none !important; transition: none !important; }
          .sv-card::after { display: none; }
          .sv-pulse, .sv-spin, .sv-drop { animation: none !important; }
          .sv-line { stroke-dashoffset: 0 !important; animation: none !important; }
          .sv-row { opacity: 1 !important; animation: none !important; }
        }
      `}</style>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto">
          <div className="sv-reveal mx-auto mb-10 max-w-2xl text-center" style={{ ["--d" as string]: "0s" }}>
            <h2
              id="services-heading"
              style={{ fontFamily: HEADING_FONT }}
              className="text-3xl font-bold tracking-[-0.03em] text-[#1F2C3C] sm:text-4xl"
            >
              We are one-stop solution for all your digital needs
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#455A65]">
              Strategy, design and growth under one roof, built to bring you
              customers and keep them coming.
            </p>
          </div>

          <div className="grid grid-cols-6 gap-5">
            {/* 1. Website design */}
            <Card className="col-span-full sm:col-span-3 lg:col-span-2" d={0.05}>
              <svg viewBox="0 0 240 130" className="mx-auto h-32 w-full" aria-hidden="true">
                <rect x="14" y="8" width="212" height="114" rx="10" fill="#fff" stroke="#2B424F" strokeOpacity=".25" strokeWidth="1.5" />
                <path d="M14 18 a10 10 0 0 1 10 -10 h192 a10 10 0 0 1 10 10 v8 h-212 z" fill="#f4e8e6" />
                <circle cx="27" cy="17" r="2.6" fill="#C26445" />
                <circle cx="37" cy="17" r="2.6" fill="#F2B544" />
                <circle cx="47" cy="17" r="2.6" fill="#2B424F" />
                <rect x="26" y="36" width="110" height="10" rx="5" fill="#1F2F40" />
                <rect x="26" y="52" width="80" height="6" rx="3" fill="#2B424F" opacity=".35" />
                <rect x="26" y="63" width="94" height="6" rx="3" fill="#2B424F" opacity=".35" />
                <g className="sv-el sv-pulse">
                  <rect x="26" y="80" width="54" height="16" rx="8" fill="#C26445" />
                  <rect x="36" y="86.5" width="34" height="3" rx="1.5" fill="#fff" />
                </g>
                <rect x="150" y="36" width="64" height="60" rx="8" fill="#1F2F40" />
                <polyline points="158,86 172,74 184,80 198,60 208,52" fill="none" stroke="#F2B544" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="mt-5 space-y-3">
                <IconRing>
                  <rect x="3" y="4" width="18" height="13" rx="2" />
                  <path d="M8 21h8M12 17v4" />
                </IconRing>
                <Copy title="Website Design" text="Fast, modern websites that turn visitors into customers." chips={["Mobile-first", "Fast loading", "Built to convert"]} />
              </div>
            </Card>

            {/* 2. SEO */}
            <Card className="col-span-full sm:col-span-3 lg:col-span-2" d={0.15}>
              <svg viewBox="0 0 240 130" className="mx-auto h-32 w-full" aria-hidden="true">
                <defs>
                  <linearGradient id="sv-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C26445" stopOpacity=".28" />
                    <stop offset="100%" stopColor="#C26445" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M10 112 L52 98 L88 104 L128 72 L164 78 L206 34 L206 122 L10 122 Z" fill="url(#sv-area)" />
                <polyline className="sv-line" points="10,112 52,98 88,104 128,72 164,78 206,34" fill="none" stroke="#C26445" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <g className="sv-el sv-pulse">
                  <circle cx="206" cy="34" r="12" fill="#1F2F40" />
                  <text x="206" y="38" fontSize="11" fontWeight="800" fill="#FFE7A8" textAnchor="middle" fontFamily={HEADING_FONT}>#1</text>
                </g>
                <circle cx="206" cy="34" r="18" fill="none" stroke="#F2B544" strokeOpacity=".6" strokeWidth="1.5" strokeDasharray="3 5" className="sv-el sv-spin" />
              </svg>
              <div className="mt-5 space-y-3">
                <IconRing>
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </IconRing>
                <Copy title="SEO" text="Rank higher on Google and get found by people ready to buy." chips={["Keyword research", "On-page SEO", "Local SEO"]} />
              </div>
            </Card>

            {/* 3. Ad funnels */}
            <Card className="col-span-full sm:col-span-3 lg:col-span-2" d={0.25}>
              <svg viewBox="0 0 240 130" className="mx-auto h-32 w-full" aria-hidden="true">
                <path d="M30 10 H210 L184 46 H56 Z" fill="#1F2F40" />
                <path d="M60 52 H180 L162 86 H78 Z" fill="#C26445" />
                <path d="M84 92 H156 L146 122 H94 Z" fill="#F2B544" />
                <text x="120" y="33" fontSize="10" fontWeight="700" fill="#fff" textAnchor="middle" fontFamily={HEADING_FONT}>Clicks</text>
                <text x="120" y="74" fontSize="10" fontWeight="700" fill="#fff" textAnchor="middle" fontFamily={HEADING_FONT}>Leads</text>
                <text x="120" y="111" fontSize="10" fontWeight="700" fill="#1F2F40" textAnchor="middle" fontFamily={HEADING_FONT}>Sales</text>
                {[70, 120, 170].map((x, i) => (
                  <circle key={x} className="sv-drop" cx={x} cy="4" r="3" fill="#F2B544" style={{ animationDelay: `${i * 0.8}s` }} />
                ))}
              </svg>
              <div className="mt-5 space-y-3">
                <IconRing>
                  <path d="M3 5h18l-7 8v6l-4-2v-4z" />
                </IconRing>
                <Copy title="Ad Funnels" text="Paid ads that reach the right people and convert." chips={["Google Ads", "Meta Ads", "Retargeting"]} />
              </div>
            </Card>

            {/* 4. Lead generation */}
            <Card className="col-span-full lg:col-span-3" d={0.1}>
              <div className="grid h-full gap-6 sm:grid-cols-2">
                <div className="relative z-10 flex flex-col justify-between space-y-10">
                  <IconRing>
                    <circle cx="9" cy="8" r="3.5" />
                    <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.5a3.5 3.5 0 0 1 0 7M18 14.3c2.2.7 3.5 2.6 3.5 5.7" />
                  </IconRing>
                  <Copy title="Lead Generation" text="A steady flow of enquiries, ready to become clients." chips={["Landing pages", "Forms & chat", "Follow-up"]} />
                </div>
                <div className="relative -mb-6 -mr-6 rounded-tl-2xl border-l border-t border-[#455A65]/15 bg-[#f6f3ed] p-4 pt-8 sm:ml-2">
                  <div className="absolute left-3 top-2.5 flex gap-1">
                    <span className="size-2 rounded-full bg-[#C26445]/70" />
                    <span className="size-2 rounded-full bg-[#F2B544]" />
                    <span className="size-2 rounded-full bg-[#455A65]/40" />
                  </div>
                  <ul className="space-y-2.5">
                    {leads.map((l, i) => (
                      <li
                        key={l.n}
                        className="sv-row flex items-center gap-2.5 rounded-xl bg-[#FFFFFF] p-2.5 shadow-sm"
                        style={{ ["--d" as string]: `${0.8 + i * 0.25}s` }}
                      >
                        <span
                          style={{ fontFamily: HEADING_FONT, background: l.c, color: l.c === "#F2B544" ? "#1F2C3C" : "#FFFFFF" }}
                          className="flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                        >
                          {l.n[0]}
                        </span>
                        <span className="min-w-0 leading-tight">
                          <span style={{ fontFamily: HEADING_FONT }} className="block truncate text-xs font-semibold text-[#1F2C3C]">
                            {l.n}
                          </span>
                          <span style={{ fontFamily: SANS }} className="block truncate text-[11px] text-[#455A65]">
                            {l.t}
                          </span>
                        </span>
                        <span
                          style={{ fontFamily: SANS }}
                          className="ml-auto rounded-full bg-[#C26445]/10 px-2 py-0.5 text-[10px] font-semibold text-[#C26445]"
                        >
                          New
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>

            {/* 5. Social & content */}
            <Card className="col-span-full lg:col-span-3" d={0.2}>
              <div className="grid h-full gap-6 sm:grid-cols-2">
                <div className="relative z-10 flex flex-col justify-between space-y-10">
                  <IconRing>
                    <path d="M4 5h16v11H9l-5 4z" />
                    <path d="M8 9.5h8M8 12.5h5" />
                  </IconRing>
                  <Copy title="Social & Content" text="Content that builds trust and keeps you top of mind." chips={["Content plans", "Short video", "Community"]} />
                </div>
                <div className="relative mt-2 before:absolute before:inset-y-0 before:left-1/2 before:w-px before:bg-[#455A65]/20 sm:-my-6 sm:-mr-6">
                  <div className="relative flex h-full flex-col justify-center space-y-6 py-6">
                    {content.map((c, i) => (
                      <div
                        key={c.t}
                        className={`sv-row relative flex w-[calc(50%+0.875rem)] items-center gap-2 ${
                          c.side === "l" ? "justify-end" : "ml-[calc(50%-0.875rem)]"
                        }`}
                        style={{ ["--d" as string]: `${0.9 + i * 0.25}s` }}
                      >
                        {c.side === "l" && (
                          <span
                            style={{ fontFamily: SANS }}
                            className="rounded-lg border border-[#455A65]/15 bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#1F2C3C] shadow-sm"
                          >
                            {c.t}
                          </span>
                        )}
                        <span
                          className="size-7 shrink-0 rounded-full ring-4 ring-[#FFFFFF]"
                          style={{ background: c.c }}
                        />
                        {c.side === "r" && (
                          <span
                            style={{ fontFamily: SANS }}
                            className="rounded-lg border border-[#455A65]/15 bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#1F2C3C] shadow-sm"
                          >
                            {c.t}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div
            className="sv-reveal relative mt-5 flex flex-col items-center justify-between gap-4 overflow-hidden rounded-2xl border border-white/10 p-6 text-center shadow-[0_24px_48px_-20px_rgba(31,47,64,.55)] sm:flex-row sm:p-7 sm:text-left"
            style={{ ["--d" as string]: "0.35s", background: "linear-gradient(120deg,#1F2F40 0%,#2B424F 100%)" }}
          >
            <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-16 size-48 rounded-full bg-[#F2B544]/20 blur-2xl" />
            <div className="relative">
              <p style={{ fontFamily: HEADING_FONT }} className="text-lg font-semibold text-white">
                Not sure where to start?
              </p>
              <p style={{ fontFamily: SANS }} className="mt-1 text-sm text-white/70">
                Book a free call and we&apos;ll map the right mix for your business.
              </p>
            </div>
            <a
              href="#contact"
              style={{ fontFamily: HEADING_FONT }}
              className="relative inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#C26445] px-7 py-3 text-sm font-semibold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="3" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
              Book a meeting
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}