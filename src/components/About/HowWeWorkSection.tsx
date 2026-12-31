"use client";

import { useRef, useState, type ReactNode } from "react";

type Point = { text: string; color: string };

type HowWeWorkProps = {
  eyebrow?: string;
  title?: string;
  points?: Point[];
  className?: string;
};

const defaultPoints: Point[] = [
  { text: "One clear plan before we build", color: "var(--burnt-orange)" },
  { text: "Design, tech and marketing in one team", color: "var(--slate)" },
  { text: "Updates in plain language", color: "var(--amber)" },
  { text: "Support long after launch", color: "var(--navy)" },
];

/* ---------- tiny building blocks ---------- */

function Logo() {
  return (
    <span className="grid h-4.5 w-4.5 shrink-0 place-items-center rounded-[4px] bg-burnt-orange font-heading text-[9px] font-extrabold leading-none text-white">
      A
    </span>
  );
}

function Skel({ w = "100%", dark = false }: { w?: string; dark?: boolean }) {
  return (
    <span
      className={`block h-1.5 rounded-full ${dark ? "bg-slate/35" : "bg-slate/15"}`}
      style={{ width: w }}
    />
  );
}

function Tick({ color = "var(--burnt-orange)", size = 11 }: { color?: string; size?: number }) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} fill="none" aria-hidden>
      <path
        d="M2 6.3l2.5 2.5L10 3.2"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ---------- the four cascading 3D windows ---------- */

function ProjectWindow() {
  const rows = [
    { label: "Discovery", state: "done", time: "1 wk" },
    { label: "Strategy", state: "done", time: "1 wk" },
    { label: "Design", state: "active", time: "2 wks" },
    { label: "Build and launch", state: "idle", time: "3 wks" },
  ];
  return (
    <div className="h-full rounded-xl bg-gradient-to-r from-amber via-burnt-orange to-slate p-[2px] shadow-[0_24px_50px_rgba(31,44,60,0.18)]">
      <div className="flex h-full overflow-hidden rounded-[10px] bg-white">
        {/* sidebar */}
        <div className="flex w-10 shrink-0 flex-col items-center gap-3 border-r border-slate/10 py-3.5">
          <span className="h-4 w-4 rounded-md border-2 border-slate/40" />
          <span className="grid h-5 w-5 place-items-center rounded-full bg-burnt-orange">
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
          </span>
          <span className="h-3.5 w-3.5 rounded-full border-2 border-slate/25" />
          <span className="h-3.5 w-3.5 rounded-full border-2 border-slate/25" />
          <span className="mt-auto h-3.5 w-3.5 rounded-full border-2 border-slate/25" />
        </div>

        {/* main content */}
        <div className="flex min-w-0 flex-1 flex-col p-3.5">
          <div className="flex items-center gap-2">
            <Logo />
            <span className="font-heading text-[11px] font-bold text-navy tracking-tight">Your project</span>
            <span className="ml-auto flex -space-x-1.5">
              <span className="h-4 w-4 rounded-full border-2 border-white bg-amber" />
              <span className="h-4 w-4 rounded-full border-2 border-white bg-slate" />
            </span>
            <span className="rounded bg-burnt-orange px-2 py-0.5 text-[8px] font-bold tracking-wide text-white">
              KICKOFF
            </span>
          </div>

          <p className="mt-3.5 text-[8px] font-bold tracking-widest text-slate/60">PHASES</p>
          <div className="mt-1.5 space-y-1.5">
            {rows.map((r) => (
              <div key={r.label} className="flex items-center gap-2.5 rounded-md bg-surface-tertiary px-2.5 py-1.5">
                {r.state === "done" ? (
                  <span className="grid h-4.5 w-4.5 place-items-center rounded-full bg-burnt-orange">
                    <Tick color="#fff" size={9} />
                  </span>
                ) : r.state === "active" ? (
                  <span className="h-4.5 w-4.5 rounded-full border-[3px] border-amber/30 border-t-amber motion-safe:animate-spin" />
                ) : (
                  <span className="h-4.5 w-4.5 rounded-full border-2 border-slate/25" />
                )}
                <span className={`text-[10px] font-semibold ${r.state === "idle" ? "text-slate/50" : "text-navy"}`}>
                  {r.label}
                </span>
                <span className="ml-auto w-12">
                  <Skel dark={r.state !== "idle"} />
                </span>
                <span className="w-9 text-right text-[9px] font-semibold text-slate">{r.time}</span>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-3">
            <div className="h-1.5 overflow-hidden rounded-full bg-slate/15">
              <div className="h-full w-[58%] rounded-full bg-gradient-to-r from-amber to-burnt-orange" />
            </div>
            <div className="mt-1.5 flex justify-between text-[8px] font-bold text-slate">
              <span>58% planned</span>
              <span className="text-burnt-orange">Phase 3 of 4</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StrategyCard() {
  const cols = ["Goals", "Audience", "Plan"];
  return (
    <div className="h-full overflow-hidden rounded-xl bg-white shadow-[0_22px_44px_rgba(31,44,60,0.15)] ring-1 ring-slate/15">
      <div className="flex items-center gap-2 px-3 pt-2.5">
        <Logo />
        <span className="text-[6px] font-bold tracking-widest text-slate/50">GOALS</span>
        <span className="text-[6px] font-bold tracking-widest text-burnt-orange">STRATEGY</span>
        <span className="text-[6px] font-bold tracking-widest text-slate/50">PLAN</span>
        <span className="ml-auto rounded bg-slate/15 px-1.5 py-0.5 text-[6px] font-bold text-slate/70">
          SHARE
        </span>
      </div>
      <p className="mt-2 text-center font-heading text-[11px] font-bold text-burnt-orange">
        Project strategy
      </p>
      <div className="mt-2 grid grid-cols-3 gap-1.5 px-3">
        {cols.map((c, i) => (
          <div
            key={c}
            className={`rounded-md bg-white px-1.5 py-1.5 ${
              i === 1 ? "ring-2 ring-burnt-orange shadow-sm" : "ring-1 ring-slate/15"
            }`}
          >
            <p className="text-center font-heading text-[8px] font-bold text-navy">{c}</p>
            <div className="mt-1.5 space-y-1">
              {[0, 1, 2].map((n) => (
                <div key={n} className="flex items-center gap-1">
                  <Tick color={i === 1 ? "var(--burnt-orange)" : "var(--slate)"} size={7} />
                  <Skel w={`${55 + n * 12}%`} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2.5 grid grid-cols-3 gap-1.5 px-3">
        <span className="h-2 rounded-full bg-slate/20" />
        <span className="h-2 rounded-full bg-burnt-orange" />
        <span className="h-2 rounded-full bg-slate/20" />
      </div>
    </div>
  );
}

function DesignCard() {
  const tabs = ["HOME", "ABOUT", "SERVICES"];
  return (
    <div className="h-full overflow-hidden rounded-xl bg-surface-secondary shadow-[0_22px_44px_rgba(31,44,60,0.15)] ring-1 ring-slate/15">
      <div className="flex items-center gap-2 bg-navy px-2.5 py-1.5">
        <Logo />
        <span className="h-1.5 w-16 rounded-full bg-white/30" />
        <span className="ml-auto h-3.5 w-3.5 rounded-full bg-amber" />
      </div>
      <div className="flex gap-2.5 p-2.5">
        <div className="w-[72px] shrink-0">
          <p className="mb-1.5 font-heading text-[9px] font-bold text-navy">Review design</p>
          <div className="space-y-1">
            {tabs.map((t, i) => (
              <span
                key={t}
                className={`block rounded px-1.5 py-1 text-[7px] font-bold tracking-wide ${
                  i === 0
                    ? "bg-burnt-orange text-white"
                    : "bg-white text-slate ring-1 ring-slate/15"
                }`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="flex-1 rounded-md bg-white p-2 ring-1 ring-slate/10">
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5">
              <Tick size={8} />
              <Skel w="70%" />
            </div>
            <div className="flex items-center gap-1.5">
              <Tick size={8} />
              <Skel w="50%" />
            </div>
            <Skel w="85%" />
            <Skel w="60%" />
          </div>
          <span className="ml-auto mt-2 block h-3 w-12 rounded-full bg-slate" />
        </div>
      </div>
    </div>
  );
}

function LaunchCard() {
  return (
    <div className="h-full overflow-hidden rounded-xl bg-gradient-to-b from-slate/25 to-slate/10 p-[1.5px] shadow-[0_26px_52px_rgba(31,44,60,0.22)]">
      <div className="h-full rounded-[10px] bg-surface-tertiary px-3.5 pt-2.5">
        <div className="flex items-center gap-2">
          <Logo />
          <span className="text-[6px] font-bold tracking-widest text-slate/60">AXELTECH SITE</span>
          <span className="ml-auto h-2 w-10 rounded-full bg-slate/20" />
        </div>
        <div className="mx-auto mt-2 rounded-t-lg bg-white px-3.5 pb-3.5 pt-2.5 shadow-sm">
          <p className="text-center font-heading text-[10px] font-bold leading-tight text-navy">
            Your new site is live
          </p>
          <div className="mx-auto mt-1.5 w-3/4 space-y-1">
            <Skel />
            <Skel w="70%" />
          </div>
          <div className="mt-2.5 flex items-center gap-2 rounded-md bg-surface-amber p-1.5 ring-1 ring-amber/25">
            <span className="h-6 w-6 shrink-0 rounded bg-amber" />
            <div className="min-w-0 flex-1">
              <p className="font-heading text-[8px] font-bold text-navy leading-tight">Go live</p>
              <p className="text-[7px] text-slate leading-none">Launch day, handled</p>
            </div>
            <span className="rounded bg-burnt-orange px-2 py-1 text-[7px] font-extrabold text-white">
              LAUNCH
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- main section ---------- */

export default function HowWeWorkSection({
  eyebrow = "How we work",
  title = "From first call to launch, one clear process.",
  points = defaultPoints,
  className = "",
}: HowWeWorkProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, hovering: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setTilt({
      x: (0.5 - py) * 6, // natural 3D tilt degree
      y: (px - 0.5) * 8,
      hovering: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, hovering: false });
  };

  return (
    <section
      className={`overflow-hidden px-6 py-8 font-sans sm:py-12 ${className}`}
    >
      <style>{`
        @keyframes axel-flow { to { stroke-dashoffset: -24; } }
        @keyframes axel-float-1 {
          0%, 100% { transform: translateZ(24px) translateY(0); }
          50% { transform: translateZ(32px) translateY(-4px); }
        }
        @keyframes axel-float-2 {
          0%, 100% { transform: translateZ(42px) translateY(0); }
          50% { transform: translateZ(52px) translateY(-5px); }
        }
        @keyframes axel-float-3 {
          0%, 100% { transform: translateZ(56px) translateY(0); }
          50% { transform: translateZ(66px) translateY(-5px); }
        }
        @keyframes axel-float-4 {
          0%, 100% { transform: translateZ(76px) translateY(0); }
          50% { transform: translateZ(88px) translateY(-6px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hww-stage-3d,
          .hww-win {
            animation: none !important;
            transform: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div style={{ perspective: "1400px" }} className="mx-auto flex justify-center">
        <div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="hww-stage-3d relative mx-auto max-w-md rounded-3xl p-5 sm:max-w-xl lg:h-[560px] lg:w-[1040px] lg:max-w-none lg:p-0"
          style={{
            transformStyle: "preserve-3d",
            transform: tilt.hovering
              ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
              : "rotateX(0deg) rotateY(0deg)",
            transition: tilt.hovering
              ? "transform 140ms ease-out"
              : "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {/* Connector lines tracking between the 3D windows */}
          <svg
            className="pointer-events-none absolute left-0 top-0 hidden h-[400px] w-[1040px] lg:block"
            style={{ transform: "translateZ(12px)" }}
            viewBox="0 0 1040 400"
            fill="none"
            aria-hidden
          >
            <g
              strokeWidth="2"
              strokeDasharray="5 7"
              strokeLinecap="round"
              className="motion-safe:animate-[axel-flow_1.4s_linear_infinite]"
            >
              <path d="M440 130 C 480 130, 490 85, 540 85" stroke="var(--slate)" />
              <path d="M440 170 C 530 170, 560 200, 640 200" stroke="var(--amber)" />
              <path d="M440 210 C 580 210, 620 315, 710 315" stroke="var(--burnt-orange)" />
            </g>
            <circle cx="440" cy="130" r="3.5" fill="var(--slate)" />
            <circle cx="440" cy="170" r="3.5" fill="var(--amber)" />
            <circle cx="440" cy="210" r="3.5" fill="var(--burnt-orange)" />
            <circle cx="540" cy="85" r="3.5" fill="var(--slate)" />
            <circle cx="640" cy="200" r="3.5" fill="var(--amber)" />
            <circle cx="710" cy="315" r="3.5" fill="var(--burnt-orange)" />
          </svg>

          {/* Floating windows: stacked on mobile, cascading in 3D on desktop */}
          <div className="relative flex flex-col gap-4" style={{ transformStyle: "preserve-3d" }} aria-hidden>
            <div className="hww-win h-[260px] lg:absolute lg:left-[24px] lg:top-[30px] lg:z-10 lg:w-[440px] lg:animate-[axel-float-1_6.5s_ease-in-out_infinite]">
              <ProjectWindow />
            </div>
            <div className="hww-win lg:absolute lg:left-[540px] lg:top-[12px] lg:z-10 lg:h-[180px] lg:w-[290px] lg:animate-[axel-float-2_7s_ease-in-out_0.4s_infinite]">
              <StrategyCard />
            </div>
            <div className="hww-win lg:absolute lg:left-[640px] lg:top-[132px] lg:z-20 lg:h-[150px] lg:w-[260px] lg:animate-[axel-float-3_6.8s_ease-in-out_0.8s_infinite]">
              <DesignCard />
            </div>
            <div className="hww-win lg:absolute lg:left-[710px] lg:top-[230px] lg:z-30 lg:h-[185px] lg:w-[280px] lg:animate-[axel-float-4_6.2s_ease-in-out_1.2s_infinite]">
              <LaunchCard />
            </div>
          </div>

          {/* Headline, Subtitle, and 2-Column Checklist */}
          <div
            className="relative z-10 mt-8 lg:absolute lg:left-[24px] lg:top-[320px] lg:mt-0 lg:w-[490px]"
            style={{ transform: "translateZ(35px)" }}
          >
            <p className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-burnt-orange">
              {eyebrow}
            </p>
            <h2 className="mt-2.5 font-heading text-navy leading-tight">{title}</h2>
            
            <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {points.map((p) => (
                <li key={p.text} className="flex items-start gap-2.5 text-[13px] font-medium text-slate sm:text-sm">
                  <span className="mt-0.5 shrink-0">
                    <Tick color={p.color} size={15} />
                  </span>
                  <span>{p.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}