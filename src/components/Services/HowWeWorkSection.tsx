"use client";

import { useEffect, useRef, useState } from "react";

const CARD = "bg-white shadow-[0_18px_40px_-18px_rgba(31,44,60,0.25)]";
const CHIP = `${CARD} absolute flex items-center justify-center rounded-lg`;

function Icon({ d, className = "size-4" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

const PHONE = "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z";
const CALENDAR = "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4";
const SHIELD = "M12 3l8 3v6c0 5-3.5 8-8 9-4.500-1-8-4-8-9V6zM9 12l2 2 4-4";

const STEPS = [
  {
    title: "Discovery Call",
    text: "Tell us about your goals. We learn your business, your audience and what you need.",
    visual: (
      <>
        <div className="absolute left-7 top-5 space-y-2.5">
          {["w-28", "w-36", "w-16", "w-24"].map((w, i) => (
            <div key={w} className={`hw-write h-2 rounded-full bg-slate/15 ${w}`} style={{ animationDelay: `${i * 0.3}s` }} />
          ))}
        </div>
        <div className="absolute bottom-4 left-3 flex w-48 items-center gap-3 rounded-xl bg-burnt-orange p-3 shadow-[0_18px_30px_-14px_rgba(31,44,60,0.35)]">
          <span className="hw-ring flex size-8 items-center justify-center rounded-lg bg-white text-burnt-orange">
            <Icon d={PHONE} />
          </span>
          <span className="h-1.5 flex-1 rounded-full bg-white" />
        </div>
      </>
    ),
  },
  {
    title: "Strategy & Plan",
    text: "We agree on the scope, timeline and channels, so you know what happens and when.",
    visual: (
      <>
        <div className={`${CARD} absolute left-6 top-6 w-40 space-y-4 rounded-xl p-4`}>
          {["w-20", "w-14", "w-16"].map((w, i) => (
            <div key={w} className="flex items-center gap-2.5">
              <span className="hw-pop flex size-5 items-center justify-center rounded-full bg-[#F2B544] text-[11px] font-bold text-navy" style={{ animationDelay: `${i * 0.6}s` }}>✓</span>
              <span className={`hw-write h-2 rounded-full bg-slate/20 ${w}`} style={{ animationDelay: `${i * 0.6}s` }} />
            </div>
          ))}
        </div>
        <span className={`${CHIP} hw-bob right-3 top-2 size-12 text-burnt-orange`}>
          <Icon d={CALENDAR} className="size-6" />
        </span>
      </>
    ),
  },
  {
    title: "Design",
    text: "We design your website and visuals, then refine them using your feedback.",
    visual: (
      <>
        <div className={`${CARD} absolute left-4 top-5 w-44 rounded-xl p-3`}>
          <div className="flex gap-1.5">
            <span className="size-2 rounded-full bg-burnt-orange" />
            <span className="size-2 rounded-full bg-[#F2B544]" />
            <span className="size-2 rounded-full bg-slate/30" />
          </div>
          <div className="hw-pop mt-3 h-12 rounded-md bg-navy" />
          <div className="mt-2 grid grid-cols-3 gap-2">
            <div className="hw-pop h-8 rounded-md bg-slate/15" style={{ animationDelay: "0.4s" }} />
            <div className="hw-pop h-8 rounded-md bg-slate/15" style={{ animationDelay: "0.8s" }} />
            <div className="hw-pop h-8 rounded-md bg-burnt-orange" style={{ animationDelay: "1.2000000000000002s" }} />
          </div>
        </div>
        <div className={`${CHIP} bottom-2 right-1 gap-1.5 p-2.5`}>
          <span className="hw-dot size-5 rounded-full bg-navy" style={{ animationDelay: "0.0s" }} />
          <span className="hw-dot size-5 rounded-full bg-burnt-orange" style={{ animationDelay: "0.3s" }} />
          <span className="hw-dot size-5 rounded-full bg-[#F2B544]" style={{ animationDelay: "0.6s" }} />
        </div>
      </>
    ),
  },
  {
    title: "Build & Test",
    text: "We develop your website and test its speed, forms and layout on every screen size.",
    visual: (
      <>
        <div className="absolute bottom-6 left-9 flex h-28 items-end gap-2.5">
          {[68, 22, 100, 52, 62].map((h, i) => (
            <span key={i} className="hw-grow w-5 rounded-sm bg-burnt-orange" style={{ height: `${h}%`, animationDelay: `${i * 0.2}s` }} />
          ))}
        </div>
        <span className={`${CHIP} right-2 top-3 size-12`}>
          <span className="hw-pop flex size-8 items-center justify-center rounded-full bg-navy text-white" style={{ animationDelay: "1.4s" }}>
            <Icon d={SHIELD} />
          </span>
        </span>
      </>
    ),
  },
  {
    title: "Launch & Grow",
    text: "We go live, then keep improving SEO, ads and content to bring you more enquiries.",
    visual: (
      <>
        <div className="absolute right-6 top-2 h-40 w-36 rounded-xl bg-burnt-orange p-4 text-white shadow-[0_22px_36px_-18px_rgba(31,44,60,0.4)]">
          <p className="text-xs font-semibold">Growth</p>
          <svg viewBox="0 0 112 60" className="mt-8 w-full" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <path className="hw-draw" pathLength={1} d="M4 54L30 38L52 44L78 22L106 6M92 6h14v14" />
          </svg>
        </div>
        <div className={`${CHIP} hw-pop left-1 top-20 px-3 py-2 text-xs font-medium text-navy`} style={{ animationDelay: "1.6s" }}>
          + New enquiry
        </div>
      </>
    ),
  },
];

export default function HowWeWorkSection() {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} aria-labelledby="how-we-work-heading" className={`w-full overflow-hidden bg-white py-14 text-navy sm:py-20 ${inView ? "hw-in" : ""}`}>
      <style>{`
        @keyframes hw-write { 0% { transform: scaleX(0); } 30%, 90% { transform: scaleX(1); } 100% { transform: scaleX(0); } }
        @keyframes hw-pop { 0% { opacity: 0; transform: scale(.4); } 18% { opacity: 1; transform: scale(1.12); } 26%, 90% { opacity: 1; transform: scale(1); } 100% { opacity: 0; transform: scale(.4); } }
        @keyframes hw-grow { 0% { transform: scaleY(.08); } 35%, 85% { transform: scaleY(1); } 100% { transform: scaleY(.08); } }
        @keyframes hw-draw { 0% { stroke-dashoffset: 1; } 45%, 90% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 1; } }
        @keyframes hw-ring { 0%, 50%, 100% { transform: rotate(0); } 5%, 15%, 25% { transform: rotate(-18deg); } 10%, 20%, 30% { transform: rotate(18deg); } }
        @keyframes hw-bob { 50% { transform: translateY(-8px); } }
        @keyframes hw-dot { 50% { transform: scale(1.35); } }
        .hw-write { transform-origin: left; animation: hw-write 4.5s ease-out infinite backwards; }
        .hw-pop { animation: hw-pop 4.5s ease-out infinite backwards; }
        .hw-grow { transform-origin: bottom; animation: hw-grow 4.5s ease-out infinite backwards; }
        .hw-draw { stroke-dasharray: 1; animation: hw-draw 4.5s ease-in-out infinite; }
        .hw-ring { animation: hw-ring 2.4s ease-in-out infinite; }
        .hw-bob { animation: hw-bob 2.4s ease-in-out infinite; }
        .hw-dot { animation: hw-dot 1.5s ease-in-out infinite; }
        @keyframes hw-flow { to { stroke-dashoffset: -16; } }
        .hw-flow { animation: hw-flow 1s linear infinite; }
        .hw-step { opacity: 0; transform: translateY(32px); transition: opacity .7s ease, transform .7s ease; }
        .hw-in .hw-step { opacity: 1; transform: none; }
        @media (prefers-reduced-motion: reduce) {
          .hw-step { opacity: 1; transform: none; transition: none; }
          .hw-flow { animation: none; }
          .hw-write, .hw-pop, .hw-grow, .hw-draw, .hw-ring, .hw-bob, .hw-dot { animation: none; }
        }
      `}</style>
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-xl text-center">
          <h2 id="how-we-work-heading" className="text-3xl font-semibold tracking-tight sm:text-5xl">
            How We Work
          </h2>
          <p className="mt-4 text-base leading-7 text-slate">
            Five clear steps take you from the first call to a live website and campaigns that keep growing.
          </p>
        </div>

        <ol className="mt-14 grid gap-y-16 sm:grid-cols-2 lg:grid-cols-6">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              style={{ transitionDelay: `${i * 0.25}s` }}
              className={`hw-step group relative flex flex-col items-center text-center lg:col-span-2 ${
                i === 3 ? "lg:col-start-2" : ""
              } ${i === 4 ? "sm:col-span-2" : ""}`}
            >
              {/* Dotted line to the next step (desktop only, not across rows) */}
              {i !== 2 && i !== 4 && (
                <svg aria-hidden="true" viewBox="0 0 100 40" preserveAspectRatio="none" className="pointer-events-none absolute left-[calc(50%+7rem)] top-16 hidden h-12 w-[calc(100%-14rem)] text-slate/40 lg:block" fill="none">
                  <path className="hw-flow" d={i === 1 ? "M0 10C30 45 70 45 100 10" : "M0 30C30 -5 70 -5 100 30"} stroke="currentColor" strokeWidth="2" strokeDasharray="1 7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </svg>
              )}

              <div aria-hidden="true" className="relative h-44 w-56 max-w-full transition-transform duration-300 group-hover:-translate-y-1.5 motion-reduce:transition-none">
                {s.visual}
              </div>

              <h3 className="mt-7 text-xl font-semibold transition-colors group-hover:text-burnt-orange">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-3 max-w-[17rem] text-sm leading-6 text-slate">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}