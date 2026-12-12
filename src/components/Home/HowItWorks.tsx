"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

type RevealStyle = CSSProperties & {
  "--delay"?: string;
};

const NAV_OFFSET = 88; // px, height of your fixed navbar
const BOTTOM_SPACE = 40; // px kept free under the pinned content
const TRACK_HEIGHT = 300; // vh of scrolling used while the diagram plays

const STAGES = [
  { tab: "Discover", at: 0.12 },
  { tab: "Design & Build", at: 0.47 },
  { tab: "Launch", at: 0.85 },
];

/* ------------------------------------------------------------------ */
/* SMALL PIECES                                                        */
/* ------------------------------------------------------------------ */

function Arrow({ className = "size-3" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function ShieldLock({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <rect x="9" y="10.5" width="6" height="5" rx="1" />
      <path d="M10.5 10.5V9a1.5 1.5 0 0 1 3 0v1.5" />
    </svg>
  );
}

/** Horizontal connector that sits in the gap on the left edge of a panel. */
function HLink({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -left-[72px] top-1/2 z-20 hidden h-11 w-[72px] -translate-y-1/2 items-center justify-center lg:flex"
    >
      <span
        className={`absolute inset-x-0 top-1/2 border-t border-dashed transition-colors duration-700 ${
          on ? "border-[#C26445]" : "border-[#455A65]/30"
        }`}
      />
      {on && <span className="how-dot" />}
      <span className="relative">{children}</span>
    </div>
  );
}

/** Vertical connector used on small screens between stacked panels. */
function VLink() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto my-3 h-12 w-px border-l border-dashed border-[#C26445] lg:hidden"
    >
      <span className="how-dot-y" />
    </div>
  );
}

function Panel({
  on,
  focus,
  children,
  className = "",
  link,
}: {
  on: boolean;
  focus: boolean;
  children: ReactNode;
  className?: string;
  link?: ReactNode;
}) {
  return (
    <div
      className={`relative rounded-2xl border bg-white p-4 transition-all duration-700 sm:p-5 lg:h-[clamp(290px,42svh,370px)] ${
        on
          ? "border-[#F2B544] shadow-[0_18px_50px_rgba(31,47,64,.10)]"
          : "border-[#F2B544]/30 opacity-45 saturate-50"
      } ${focus ? "ring-4 ring-[#F2B544]/20" : ""} ${className}`}
    >
      {link}
      {children}
    </div>
  );
}

function GroupLabel({
  n,
  children,
  on,
}: {
  n: string;
  children: ReactNode;
  on: boolean;
}) {
  return (
    <div className="mb-3 flex flex-col items-center gap-2">
      <div className="flex items-center gap-2">
        <span
          className={`flex size-5 items-center justify-center rounded-full text-[10px] font-semibold transition-colors duration-500 ${
            on ? "bg-[#C26445] text-white" : "bg-[#1F2F40]/10 text-[#455A65]"
          }`}
        >
          {n}
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-[.18em] text-[#1F2F40]">
          {children}
        </span>
      </div>
      <span
        className={`h-[3px] w-full rounded-full transition-colors duration-700 ${
          on ? "bg-[#F2B544]/70" : "bg-[#1F2F40]/[.07]"
        }`}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* SECTION                                                             */
/* ------------------------------------------------------------------ */

const inputs = [
  { t: "Your goals", c: "#F2B544" },
  { t: "Your audience", c: "#C26445" },
  { t: "Competitors", c: "#62787F" },
  { t: "Brand & content", c: "#2B424F" },
];

const browserRows: { l: number; w: number; c: string }[][] = [
  [
    { l: 4, w: 22, c: "#F2B544" },
    { l: 30, w: 14, c: "#C26445" },
    { l: 48, w: 30, c: "#8DA0A8" },
  ],
  [
    { l: 10, w: 34, c: "#8DA0A8" },
    { l: 50, w: 18, c: "#F2B544" },
  ],
  [
    { l: 0, w: 16, c: "#C26445" },
    { l: 20, w: 28, c: "#F2B544" },
    { l: 52, w: 22, c: "#62787F" },
  ],
  [
    { l: 18, w: 40, c: "#E9DFCF" },
    { l: 62, w: 20, c: "#C26445" },
  ],
];

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [inView, setInView] = useState(false);
  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(0);

  /* reveal on enter */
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
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [inView]);

  /* scroll progress inside the pinned track -> stage */
  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const track = trackRef.current;
      if (!track) return;

      if (window.innerWidth < 1024) {
        setStage(2);
        setProgress(1);
        return;
      }

      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight + NAV_OFFSET);
      const p = Math.min(1, Math.max(0, (NAV_OFFSET - rect.top) / scrollable));
      const next = p < 0.3 ? 0 : p < 0.62 ? 1 : 2;

      setProgress(p);
      setStage((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;

    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight + NAV_OFFSET);
    const trackTop = window.scrollY + track.getBoundingClientRect().top;
    const target = trackTop - NAV_OFFSET + STAGES[i].at * scrollable;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
  };

  const reveal = (delay: string): RevealStyle => ({ "--delay": delay });

  const on1 = stage >= 0;
  const on2 = stage >= 1;
  const on3 = stage >= 2;

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-heading"
      className={`how-section relative isolate w-full bg-white px-5 pt-16 text-[#1F2F40] sm:px-8 sm:pt-20 lg:px-12 lg:pt-24 xl:px-16 ${
        inView ? "how-in" : ""
      }`}
    >
      <style>{`
        @keyframes howFloatA {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -6px, 0); }
        }

        @keyframes howFlowX {
          0% { left: 0; opacity: 0; }
          12% { opacity: 1; }
          88% { opacity: 1; }
          100% { left: calc(100% - 8px); opacity: 0; }
        }

        @keyframes howFlowY {
          0% { top: 0; opacity: 0; }
          12% { opacity: 1; }
          88% { opacity: 1; }
          100% { top: calc(100% - 8px); opacity: 0; }
        }

        @keyframes howSheen {
          0% { transform: translateX(-140%) skewX(-18deg); }
          60%, 100% { transform: translateX(260%) skewX(-18deg); }
        }

        @keyframes howPulse {
          0% { transform: scale(.9); opacity: .55; }
          100% { transform: scale(1.9); opacity: 0; }
        }

        .how-reveal {
          opacity: 0;
          transform: translateY(22px);
          transition:
            opacity .8s cubic-bezier(.22,1,.36,1),
            transform .8s cubic-bezier(.22,1,.36,1);
          transition-delay: var(--delay, 0s);
        }

        .how-in .how-reveal {
          opacity: 1;
          transform: none;
        }

        .how-float { animation: howFloatA 6s ease-in-out infinite; }

        .how-dot,
        .how-dot-y {
          position: absolute;
          width: 8px;
          height: 8px;
          border-radius: 9999px;
          background: #C26445;
          box-shadow: 0 0 0 4px rgba(194, 100, 69, .18), 0 0 14px rgba(194, 100, 69, .7);
        }

        .how-dot {
          top: 50%;
          margin-top: -4px;
          animation: howFlowX 2.2s linear infinite;
        }

        .how-dot-y {
          left: 50%;
          margin-left: -4px;
          animation: howFlowY 1.8s linear infinite;
        }

        .how-sheen {
          position: absolute;
          inset: 0 auto 0 0;
          width: 40%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.16), transparent);
          animation: howSheen 4.2s ease-in-out infinite;
        }

        .how-pulse { animation: howPulse 2.4s ease-out infinite; }

        .how-bar {
          transform-origin: left center;
          transition: transform .9s cubic-bezier(.22,1,.36,1);
        }

        .how-track { position: relative; }
        .how-stick { position: relative; }

        @media (min-width: 1024px) {
          .how-track { height: ${TRACK_HEIGHT}vh; }
          .how-stick {
            position: sticky;
            top: ${NAV_OFFSET}px;
            height: calc(100svh - ${NAV_OFFSET}px);
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding-bottom: ${BOTTOM_SPACE}px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .how-reveal {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }

          .how-float,
          .how-dot,
          .how-dot-y,
          .how-sheen,
          .how-pulse {
            animation: none !important;
          }

          .how-dot,
          .how-dot-y { opacity: 1; }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1280px]">
        {/* HEADER */}
        <div className="mx-auto max-w-3xl text-center">
          <p
            className="how-reveal text-[11px] font-semibold uppercase tracking-[.2em] text-[#455A65]"
            style={reveal(".05s")}
          >
            How it works
          </p>

          <h2
            id="how-heading"
            className="how-reveal mt-4 text-[clamp(2.1rem,4.2vw,3.75rem)] font-semibold leading-[1.1] tracking-[-.05em] text-[#1F2F40]"
            style={reveal(".12s")}
          >
            From your idea to a website that{" "}
            <span className="relative inline-block text-[#C26445]">
              works.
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
            className="how-reveal mx-auto mt-7 max-w-xl text-[15px] leading-7 text-[#455A65] sm:text-base"
            style={reveal(".2s")}
          >
            You share your business. We shape it into a fast, secure website
            that is live, tracked and ready to bring in enquiries.
          </p>
        </div>

        {/* PINNED TRACK */}
        <div ref={trackRef} className="how-track mt-10 sm:mt-12">
          <div className="how-stick">
            <div className="how-reveal" style={reveal(".28s")}>
              <div className="grid gap-x-[72px] lg:grid-cols-[1fr_1.18fr_1fr]">
                {/* COLUMN 1: YOUR BUSINESS */}
                <div className="flex flex-col">
                  <GroupLabel n="1" on={on1}>
                    Your business
                  </GroupLabel>

                  <Panel on={on1} focus={stage === 0}>
                    <div className="flex h-full items-center">
                      <div className="relative flex-1">
                        <div className="flex flex-col gap-2.5 pr-5">
                          {inputs.map((it) => (
                            <div
                              key={it.t}
                              className="relative rounded-md border border-[#1F2F40]/10 bg-white px-3 py-2.5 text-[12px] font-semibold text-[#1F2F40] shadow-sm"
                            >
                              {it.t}
                              <span className="absolute left-full top-1/2 h-px w-5 border-t border-dashed border-[#455A65]/50" />
                              <span
                                className="absolute -right-[24px] top-1/2 size-2 -translate-y-1/2 rounded-full"
                                style={{ background: it.c }}
                              />
                            </div>
                          ))}
                        </div>
                        <span className="absolute bottom-[11%] right-0 top-[11%] border-l border-dashed border-[#455A65]/50" />
                      </div>

                      <span className="h-px w-4 border-t border-dashed border-[#455A65]/50" />

                      <div className="relative w-[34%] shrink-0">
                        {stage === 0 && (
                          <span className="how-pulse absolute inset-0 rounded-lg border-2 border-[#F2B544]" />
                        )}
                        <div className="relative rounded-lg border border-[#C69322] bg-gradient-to-b from-[#F8CE77] to-[#F2B544] px-2 py-4 text-center shadow-[0_8px_20px_rgba(242,181,68,.35)]">
                          <p className="text-[8px] font-semibold uppercase tracking-[.14em] text-[#1F2F40]/60">
                            Free
                          </p>
                          <p className="mt-0.5 text-[12px] font-bold leading-tight text-[#1F2F40]">
                            Discovery
                            <br />
                            <span className="font-medium italic">call</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </Panel>

                  <p
                    className={`mx-auto mt-4 max-w-[300px] text-center text-[13px] leading-6 transition-colors duration-500 sm:text-sm ${
                      stage === 0 ? "text-[#1F2F40]" : "text-[#455A65]"
                    }`}
                  >
                    Tell us about your goals, customers and brand. No technical
                    knowledge needed, we take it from there.
                  </p>
                </div>

                <VLink />

                {/* COLUMN 2: OUR STUDIO */}
                <div className="flex flex-col">
                  <GroupLabel n="2" on={on2}>
                    Our studio
                  </GroupLabel>

                  <Panel
                    on={on2}
                    focus={stage === 1}
                    link={
                      <HLink on={on2}>
                        <span className="flex size-7 items-center justify-center rounded-full border border-[#1F2F40]/10 bg-white text-[#C26445] shadow-md">
                          <Arrow />
                        </span>
                      </HLink>
                    }
                  >
                    <div className="flex h-full flex-col items-center justify-between gap-2">
                      <div className="flex w-full justify-center gap-2.5">
                        <span className="rounded-md border border-[#1F2F40]/10 bg-white px-2.5 py-1.5 text-[10px] font-semibold text-[#1F2F40] shadow-sm sm:text-[11px]">
                          Strategy &amp; SEO
                        </span>
                        <span className="rounded-md border border-[#1F2F40]/10 bg-white px-2.5 py-1.5 text-[10px] font-semibold text-[#1F2F40] shadow-sm sm:text-[11px]">
                          Brand &amp; UX
                        </span>
                      </div>

                      <span className="h-3 border-l border-dashed border-[#455A65]/50" />

                      <div
                        className={`relative w-[82%] max-w-[300px] rounded-xl p-[2px] ${
                          on2 ? "how-float" : ""
                        }`}
                        style={{
                          background:
                            "linear-gradient(135deg,#F2B544,#C26445 35%,#62787F 70%,#F2B544)",
                        }}
                      >
                        <div className="relative overflow-hidden rounded-[10px] bg-gradient-to-br from-[#2B424F] to-[#121C27] px-5 py-5 text-center">
                          <span className="how-sheen" />
                          <p className="relative text-[9px] font-semibold uppercase tracking-[.2em] text-[#F2B544]">
                            Our studio
                          </p>
                          <p className="relative mt-1.5 text-[clamp(1.1rem,1.7vw,1.5rem)] font-semibold leading-tight tracking-[-.03em] text-white">
                            Design + Build
                          </p>
                          <div className="relative mt-3 flex justify-center gap-1.5">
                            <span className="h-1 w-6 rounded-full bg-[#F2B544]" />
                            <span className="h-1 w-6 rounded-full bg-[#C26445]" />
                            <span className="h-1 w-6 rounded-full bg-[#8DA0A8]" />
                          </div>
                        </div>
                      </div>

                      <span className="h-3 border-l border-dashed border-[#455A65]/50" />

                      <span className="rounded-md border border-[#1F2F40]/10 bg-white px-3 py-1.5 text-[10px] font-semibold text-[#1F2F40] shadow-sm sm:text-[11px]">
                        Tested on every device
                      </span>
                    </div>
                  </Panel>

                  <p
                    className={`mx-auto mt-4 max-w-[330px] text-center text-[13px] leading-6 transition-colors duration-500 sm:text-sm ${
                      stage === 1 ? "text-[#1F2F40]" : "text-[#455A65]"
                    }`}
                  >
                    Strategy, design and development under one roof. One team,
                    one plan, nothing lost in handoffs.
                  </p>
                </div>

                <VLink />

                {/* COLUMN 3: YOUR LIVE WEBSITE */}
                <div className="flex flex-col">
                  <GroupLabel n="3" on={on3}>
                    Your live website
                  </GroupLabel>

                  <Panel
                    on={on3}
                    focus={stage === 2}
                    link={
                      <HLink on={on3}>
                        <span className="relative flex size-11 items-center justify-center rounded-xl border border-[#F2B544]/60 bg-[#14202C] text-[#F2B544] shadow-[0_8px_20px_rgba(20,32,44,.35)]">
                          {on3 && (
                            <span className="how-pulse absolute inset-0 rounded-xl border border-[#F2B544]" />
                          )}
                          <ShieldLock />
                        </span>
                      </HLink>
                    }
                  >
                    <div className="flex h-full items-center">
                      <div className="relative w-full overflow-hidden rounded-lg border border-[#1F2F40]/15 bg-white shadow-[0_10px_28px_rgba(31,47,64,.12)]">
                        <div className="flex items-center gap-1.5 border-b border-[#1F2F40]/10 px-3 py-2">
                          <span className="size-1.5 rounded-full bg-[#C26445]" />
                          <span className="size-1.5 rounded-full bg-[#F2B544]" />
                          <span className="size-1.5 rounded-full bg-[#62787F]" />
                          <span className="ml-2 h-1.5 w-20 rounded-full bg-[#1F2F40]/10" />
                        </div>

                        <div className="flex">
                          <div className="w-[16%] space-y-2 border-r border-[#1F2F40]/10 px-2 py-3">
                            {[0, 1, 2, 3, 4].map((i) => (
                              <span
                                key={i}
                                className={`block h-1 rounded-full ${
                                  i === 0 ? "bg-[#C26445]" : "bg-[#1F2F40]/15"
                                }`}
                              />
                            ))}
                          </div>

                          <div className="flex-1 space-y-2.5 px-3 py-3">
                            <div className="flex items-center justify-between">
                              <span className="h-1.5 w-14 rounded-full bg-[#1F2F40]/20" />
                              <span className="rounded-full bg-[#F2B544]/25 px-2 py-0.5 text-[9px] font-semibold text-[#C26445]">
                                +128% enquiries
                              </span>
                            </div>

                            {browserRows.map((row, r) => (
                              <div
                                key={r}
                                className="relative h-2 rounded-full bg-[#1F2F40]/[.04]"
                              >
                                {row.map((seg, s) => (
                                  <span
                                    key={s}
                                    className="how-bar absolute top-0 h-full rounded-full"
                                    style={{
                                      left: `${seg.l}%`,
                                      width: `${seg.w}%`,
                                      background: seg.c,
                                      transform: on3 ? "scaleX(1)" : "scaleX(0)",
                                      transitionDelay: `${r * 90 + s * 70}ms`,
                                    }}
                                  />
                                ))}
                              </div>
                            ))}

                            <div className="flex items-center gap-2 pt-1">
                              <span className="size-1.5 rounded-full bg-emerald-500" />
                              <span className="text-[9px] font-semibold uppercase tracking-[.14em] text-[#455A65]">
                                Live and secure
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Panel>

                  <p
                    className={`mx-auto mt-4 max-w-[300px] text-center text-[13px] leading-6 transition-colors duration-500 sm:text-sm ${
                      stage === 2 ? "text-[#1F2F40]" : "text-[#455A65]"
                    }`}
                  >
                    A fast, secure website that is live, tracked and supported,
                    built to bring in real enquiries.
                  </p>
                </div>
              </div>

              {/* PROGRESS (desktop) */}
              <div className="mx-auto mt-7 hidden max-w-md flex-col items-center gap-3 lg:flex">
                <div className="inline-flex items-center gap-1 rounded-full border border-[#1F2F40]/10 bg-white p-1 shadow-sm">
                  {STAGES.map((s, i) => (
                    <button
                      key={s.tab}
                      type="button"
                      onClick={() => goTo(i)}
                      aria-current={stage === i}
                      className={`rounded-full px-4 py-1.5 text-[12px] font-medium transition-colors duration-300 ${
                        stage === i
                          ? "bg-[#1F2F40] text-white shadow-sm"
                          : "text-[#455A65] hover:text-[#1F2F40]"
                      }`}
                    >
                      {s.tab}
                    </button>
                  ))}
                </div>

                <div
                  className="h-[3px] w-56 overflow-hidden rounded-full bg-[#1F2F40]/10"
                  aria-hidden="true"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#F2B544] to-[#C26445]"
                    style={{ width: `${Math.max(4, progress * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="flex justify-center pb-16 pt-10 sm:pb-20 lg:pb-24">
          <Link
            href="/contact-us"
            className="group inline-flex min-h-12 items-center gap-3 rounded-md bg-[#C26445] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(194,100,69,.28)] transition duration-300 hover:-translate-y-1 hover:bg-[#1F2F40] hover:shadow-[0_10px_25px_rgba(31,47,64,.25)]"
          >
            Start with a free conversation
            <Arrow className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}