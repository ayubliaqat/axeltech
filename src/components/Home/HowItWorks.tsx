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

const SANS = "var(--font-inter), Inter, sans-serif";
const HEADING_FONT = "var(--font-manrope), Manrope, sans-serif";

const STAGES = [
  { tab: "Discover", id: "step-discover" },
  { tab: "Design & Build", id: "step-build" },
  { tab: "Launch", id: "step-launch" },
];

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
function HLink({ children }: { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -left-[72px] top-1/2 z-20 hidden h-11 w-[72px] -translate-y-1/2 items-center justify-center lg:flex"
    >
      <span className="absolute inset-x-0 top-1/2 border-t border-dashed border-[#C26445]" />
      <span className="how-dot" />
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
  focus,
  children,
  className = "",
  link,
}: {
  focus: boolean;
  children: ReactNode;
  className?: string;
  link?: ReactNode;
}) {
  return (
    <div
      className={`relative rounded-2xl border border-[#455A65]/25 bg-[#FFFFFF] p-4 shadow-[0_18px_50px_rgba(31,44,60,.10)] transition-shadow duration-500 sm:p-5 lg:h-[clamp(290px,42svh,370px)] ${
        focus ? "border-[#C26445]/60 ring-4 ring-[#F2B544]/20" : ""
      } ${className}`}
    >
      {link}
      {children}
    </div>
  );
}

function GroupLabel({ n, children }: { n: string; children: ReactNode }) {
  return (
    <div className="mb-3 flex flex-col items-center gap-2">
      <div className="flex items-center gap-2">
        <span
          style={{ fontFamily: HEADING_FONT }}
          className="flex size-5 items-center justify-center rounded-full bg-[#C26445] text-[10px] font-semibold text-[#FFFFFF]"
        >
          {n}
        </span>
        <span
          style={{ fontFamily: HEADING_FONT }}
          className="text-[11px] font-semibold uppercase tracking-[.18em] text-[#1F2C3C]"
        >
          {children}
        </span>
      </div>
      <span className="h-[3px] w-full rounded-full bg-[#F2B544]/75" />
    </div>
  );
}

const inputs = [
  { t: "Your goals", c: "#F2B544" },
  { t: "Your audience", c: "#C26445" },
  { t: "Competitors", c: "#455A65" },
  { t: "Brand & content", c: "#1F2C3C" },
];

const browserRows: { l: number; w: number; c: string }[][] = [
  [
    { l: 4, w: 22, c: "#F2B544" },
    { l: 30, w: 14, c: "#C26445" },
    { l: 48, w: 30, c: "#455A65" },
  ],
  [
    { l: 10, w: 34, c: "#455A65" },
    { l: 50, w: 18, c: "#F2B544" },
  ],
  [
    { l: 0, w: 16, c: "#C26445" },
    { l: 20, w: 28, c: "#F2B544" },
    { l: 52, w: 22, c: "#1F2C3C" },
  ],
  [
    { l: 18, w: 40, c: "#F7F8FA" },
    { l: 62, w: 20, c: "#C26445" },
  ],
];

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const [inView, setInView] = useState(false);
  const [activeStage, setActiveStage] = useState(0);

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
      { threshold: 0.1 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [inView]);

  const goTo = (i: number) => {
    setActiveStage(i);
    const el = document.getElementById(STAGES[i].id);
    if (!el) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    el.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "nearest",
    });
  };

  const reveal = (delay: string): RevealStyle => ({ "--delay": delay });

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-heading"
      style={{ fontFamily: SANS }}
      className={`how-section relative isolate w-full bg-[#FFFFFF] px-5 pt-8 text-[#1F2C3C] sm:px-8 sm:pt-10 lg:px-12 lg:pt-12 xl:px-16 ${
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
          <h2
            id="how-heading"
            style={{ ...reveal(".12s"), fontFamily: HEADING_FONT }}
            className="how-reveal mt-2 text-[clamp(2rem,3.4vw,3.5rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-[#1F2C3C]"
          >
            Our Steps to a Live Website
          </h2>

          <p
            className="how-reveal mx-auto mt-2.5 max-w-xl text-sm font-normal leading-6 text-[#455A65]"
            style={reveal(".2s")}
          >
            You share your business. We shape it into a fast, secure website
            that is live, tracked and ready to bring in enquiries.
          </p>

          {/* STAGE TABS */}
          <div
            className="how-reveal mt-4 flex justify-center"
            style={reveal(".24s")}
          >
            <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#455A65]/15 bg-[#F7F8FA] p-1 shadow-sm">
              {STAGES.map((s, i) => (
                <button
                  key={s.tab}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={activeStage === i ? "step" : undefined}
                  style={{ fontFamily: HEADING_FONT }}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-300 ${
                    activeStage === i
                      ? "bg-[#1F2C3C] text-[#FFFFFF] shadow-sm"
                      : "text-[#455A65] hover:text-[#1F2C3C]"
                  }`}
                >
                  {s.tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* DIAGRAM */}
        <div className="mt-6 sm:mt-8">
          <div className="how-reveal" style={reveal(".28s")}>
            <div className="grid gap-x-[72px] lg:grid-cols-[1fr_1.18fr_1fr]">
              {/* COLUMN 1: YOUR BUSINESS */}
              <div id="step-discover" className="flex flex-col">
                <GroupLabel n="1">Your business</GroupLabel>

                <Panel focus={activeStage === 0}>
                  <div className="flex h-full items-center">
                    <div className="relative flex-1">
                      <div className="flex flex-col gap-2.5 pr-5">
                        {inputs.map((it) => (
                          <div
                            key={it.t}
                            className="relative rounded-md border border-[#455A65]/15 bg-[#FFFFFF] px-3 py-2.5 text-[12px] font-semibold text-[#1F2C3C] shadow-sm"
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
                      <span className="how-pulse absolute inset-0 rounded-lg border-2 border-[#F2B544]" />
                      <div className="relative rounded-lg border border-[#C26445]/40 bg-gradient-to-b from-[#F2B544] to-[#F2B544] px-2 py-4 text-center shadow-[0_8px_20px_rgba(242,181,68,.35)]">
                        <p className="text-[8px] font-semibold uppercase tracking-[.14em] text-[#1F2C3C]/70">
                          Free
                        </p>
                        <p
                          style={{ fontFamily: HEADING_FONT }}
                          className="mt-0.5 text-[12px] font-bold leading-tight text-[#1F2C3C]"
                        >
                          Discovery
                          <br />
                          <span className="font-medium italic">call</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </Panel>

                <p
                  className={`mx-auto mt-4 max-w-[300px] text-center text-sm font-normal leading-6 transition-colors duration-300 ${
                    activeStage === 0 ? "text-[#1F2C3C]" : "text-[#455A65]"
                  }`}
                >
                  Tell us about your goals, customers and brand. No technical
                  knowledge needed, we take it from there.
                </p>
              </div>

              <VLink />

              {/* COLUMN 2: OUR STUDIO */}
              <div id="step-build" className="flex flex-col">
                <GroupLabel n="2">Our studio</GroupLabel>

                <Panel
                  focus={activeStage === 1}
                  link={
                    <HLink>
                      <span className="flex size-7 items-center justify-center rounded-full border border-[#455A65]/15 bg-[#FFFFFF] text-[#C26445] shadow-md">
                        <Arrow />
                      </span>
                    </HLink>
                  }
                >
                  <div className="flex h-full flex-col items-center justify-between gap-2">
                    <div className="flex w-full justify-center gap-2.5">
                      <span className="rounded-md border border-[#455A65]/15 bg-[#FFFFFF] px-2.5 py-1.5 text-[10px] font-semibold text-[#1F2C3C] shadow-sm sm:text-[11px]">
                        Strategy &amp; SEO
                      </span>
                      <span className="rounded-md border border-[#455A65]/15 bg-[#FFFFFF] px-2.5 py-1.5 text-[10px] font-semibold text-[#1F2C3C] shadow-sm sm:text-[11px]">
                        Brand &amp; UX
                      </span>
                    </div>

                    <span className="h-3 border-l border-dashed border-[#455A65]/50" />

                    <div
                      className="how-float relative w-[82%] max-w-[300px] rounded-xl p-[2px]"
                      style={{
                        background:
                          "linear-gradient(135deg,#F2B544,#C26445 45%,#455A65 80%,#F2B544)",
                      }}
                    >
                      <div className="relative overflow-hidden rounded-[10px] bg-gradient-to-br from-[#455A65] to-[#1F2C3C] px-5 py-5 text-center">
                        <span className="how-sheen" />
                        <p className="relative text-[9px] font-semibold uppercase tracking-[.2em] text-[#F2B544]">
                          Our studio
                        </p>
                        <p
                          style={{ fontFamily: HEADING_FONT }}
                          className="relative mt-1.5 text-[clamp(1.1rem,1.7vw,1.5rem)] font-semibold leading-tight tracking-[-.03em] text-[#FFFFFF]"
                        >
                          Design + Build
                        </p>
                        <div className="relative mt-3 flex justify-center gap-1.5">
                          <span className="h-1 w-6 rounded-full bg-[#F2B544]" />
                          <span className="h-1 w-6 rounded-full bg-[#C26445]" />
                          <span className="h-1 w-6 rounded-full bg-[#F7F8FA]" />
                        </div>
                      </div>
                    </div>

                    <span className="h-3 border-l border-dashed border-[#455A65]/50" />

                    <span className="rounded-md border border-[#455A65]/15 bg-[#FFFFFF] px-3 py-1.5 text-[10px] font-semibold text-[#1F2C3C] shadow-sm sm:text-[11px]">
                      Tested on every device
                    </span>
                  </div>
                </Panel>

                <p
                  className={`mx-auto mt-4 max-w-[330px] text-center text-sm font-normal leading-6 transition-colors duration-300 ${
                    activeStage === 1 ? "text-[#1F2C3C]" : "text-[#455A65]"
                  }`}
                >
                  Strategy, design and development under one roof. One team, one
                  plan, nothing lost in handoffs.
                </p>
              </div>

              <VLink />

              {/* COLUMN 3: YOUR LIVE WEBSITE */}
              <div id="step-launch" className="flex flex-col">
                <GroupLabel n="3">Your live website</GroupLabel>

                <Panel
                  focus={activeStage === 2}
                  link={
                    <HLink>
                      <span className="relative flex size-11 items-center justify-center rounded-xl border border-[#F2B544]/60 bg-[#1F2C3C] text-[#F2B544] shadow-[0_8px_20px_rgba(31,44,60,.35)]">
                        <span className="how-pulse absolute inset-0 rounded-xl border border-[#F2B544]" />
                        <ShieldLock />
                      </span>
                    </HLink>
                  }
                >
                  <div className="flex h-full items-center">
                    <div className="relative w-full overflow-hidden rounded-lg border border-[#455A65]/15 bg-[#FFFFFF] shadow-[0_10px_28px_rgba(31,44,60,.12)]">
                      <div className="flex items-center gap-1.5 border-b border-[#455A65]/15 px-3 py-2">
                        <span className="size-1.5 rounded-full bg-[#C26445]" />
                        <span className="size-1.5 rounded-full bg-[#F2B544]" />
                        <span className="size-1.5 rounded-full bg-[#455A65]" />
                        <span className="ml-2 h-1.5 w-20 rounded-full bg-[#1F2C3C]/10" />
                      </div>

                      <div className="flex">
                        <div className="w-[16%] space-y-2 border-r border-[#455A65]/15 px-2 py-3">
                          {[0, 1, 2, 3, 4].map((i) => (
                            <span
                              key={i}
                              className={`block h-1 rounded-full ${
                                i === 0 ? "bg-[#C26445]" : "bg-[#1F2C3C]/15"
                              }`}
                            />
                          ))}
                        </div>

                        <div className="flex-1 space-y-2.5 px-3 py-3">
                          <div className="flex items-center justify-between">
                            <span className="h-1.5 w-14 rounded-full bg-[#1F2C3C]/20" />
                            <span className="rounded-full bg-[#F2B544]/25 px-2 py-0.5 text-[9px] font-semibold text-[#C26445]">
                              +128% enquiries
                            </span>
                          </div>

                          {browserRows.map((row, r) => (
                            <div
                              key={r}
                              className="relative h-2 rounded-full bg-[#1F2C3C]/[.05]"
                            >
                              {row.map((seg, s) => (
                                <span
                                  key={s}
                                  className="how-bar absolute top-0 h-full rounded-full"
                                  style={{
                                    left: `${seg.l}%`,
                                    width: `${seg.w}%`,
                                    background: seg.c,
                                    transform: "scaleX(1)",
                                    transitionDelay: `${r * 90 + s * 70}ms`,
                                  }}
                                />
                              ))}
                            </div>
                          ))}

                          <div className="flex items-center gap-2 pt-1">
                            <span className="size-1.5 rounded-full bg-emerald-600" />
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
                  className={`mx-auto mt-4 max-w-[300px] text-center text-sm font-normal leading-6 transition-colors duration-300 ${
                    activeStage === 2 ? "text-[#1F2C3C]" : "text-[#455A65]"
                  }`}
                >
                  A fast, secure website that is live, tracked and supported,
                  built to bring in real enquiries.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="flex justify-center pb-16 pt-10 sm:pb-20 lg:pb-24">
          <Link
            href="/contact-us"
            style={{ fontFamily: HEADING_FONT }}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#C26445] px-8 py-3.5 text-sm font-semibold text-[#FFFFFF] shadow-[0_6px_20px_rgba(194,100,69,.28)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#1F2C3C] hover:shadow-[0_10px_25px_rgba(31,44,60,.25)]"
          >
            Start with a free conversation
          </Link>
        </div>
      </div>
    </section>
  );
}
