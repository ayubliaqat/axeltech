import type { ReactNode } from "react";

type Point = { text: string; color: string };

type HowWeWorkProps = {
  eyebrow?: string;
  title?: string;
  points?: Point[];
  className?: string;
};

const defaultPoints: Point[] = [
  { text: "One clear plan before we build", color: "#C26445" },
  { text: "Design, tech and marketing in one team", color: "#455A65" },
  { text: "Updates in plain language", color: "#F2B544" },
  { text: "Support long after launch", color: "#1F2C3C" },
];

/* ---------- tiny building blocks ---------- */

function Logo() {
  return (
    <span className="grid h-4 w-4 shrink-0 place-items-center rounded-[4px] bg-[#C26445] text-[8px] font-bold leading-none text-white">
      A
    </span>
  );
}

function Skel({ w = "100%", dark = false }: { w?: string; dark?: boolean }) {
  return (
    <span
      className={`block h-1.5 rounded-full ${dark ? "bg-[#455A65]/35" : "bg-[#455A65]/15"}`}
      style={{ width: w }}
    />
  );
}

function Tick({ color = "#C26445", size = 10 }: { color?: string; size?: number }) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} fill="none" aria-hidden>
      <path d="M2 6.3l2.5 2.5L10 3.2" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Card({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`w-full overflow-hidden rounded-xl bg-white shadow-xl shadow-[#1F2C3C]/15 ring-1 ring-[#455A65]/15 ${className}`}>
      {children}
    </div>
  );
}

/* ---------- the four floating "windows" ---------- */

function ProjectWindow() {
  const rows = [
    { label: "Discovery", state: "done", time: "1 wk" },
    { label: "Strategy", state: "done", time: "1 wk" },
    { label: "Design", state: "active", time: "2 wks" },
    { label: "Build and launch", state: "idle", time: "3 wks" },
  ];
  return (
    <div className="h-full rounded-xl bg-gradient-to-r from-[#F2B544] via-[#C26445] to-[#455A65] p-[2px] shadow-xl shadow-[#1F2C3C]/20">
      <div className="flex h-full overflow-hidden rounded-[10px] bg-white">
        {/* sidebar */}
        <div className="flex w-9 shrink-0 flex-col items-center gap-3 border-r border-[#455A65]/10 py-3">
          <span className="h-4 w-4 rounded-md border-2 border-[#455A65]/40" />
          <span className="grid h-5 w-5 place-items-center rounded-full bg-[#C26445]">
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
          </span>
          <span className="h-3.5 w-3.5 rounded-full border-2 border-[#455A65]/25" />
          <span className="h-3.5 w-3.5 rounded-full border-2 border-[#455A65]/25" />
          <span className="mt-auto h-3.5 w-3.5 rounded-full border-2 border-[#455A65]/25" />
        </div>

        {/* main */}
        <div className="flex min-w-0 flex-1 flex-col p-3">
          <div className="flex items-center gap-2">
            <Logo />
            <span className="text-[11px] font-semibold text-[#1F2C3C]">Your project</span>
            <span className="ml-auto flex -space-x-1.5">
              <span className="h-4 w-4 rounded-full border-2 border-white bg-[#F2B544]" />
              <span className="h-4 w-4 rounded-full border-2 border-white bg-[#455A65]" />
            </span>
            <span className="rounded bg-[#C26445] px-2 py-0.5 text-[8px] font-bold tracking-wide text-white">KICKOFF</span>
          </div>

          <p className="mt-3 text-[8px] font-bold tracking-widest text-[#455A65]/60">PHASES</p>
          <div className="mt-1.5 space-y-1.5">
            {rows.map((r) => (
              <div key={r.label} className="flex items-center gap-2 rounded-md bg-[#EEF1F4] px-2 py-1.5">
                {r.state === "done" ? (
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-[#C26445]">
                    <Tick color="#fff" size={9} />
                  </span>
                ) : r.state === "active" ? (
                  <span className="h-4 w-4 rounded-full border-[3px] border-[#F2B544]/30 border-t-[#F2B544] motion-safe:animate-spin" />
                ) : (
                  <span className="h-4 w-4 rounded-full border-2 border-[#455A65]/25" />
                )}
                <span className={`text-[10px] font-medium ${r.state === "idle" ? "text-[#455A65]/60" : "text-[#1F2C3C]"}`}>
                  {r.label}
                </span>
                <span className="ml-auto w-10">
                  <Skel dark={r.state !== "idle"} />
                </span>
                <span className="w-9 text-right text-[9px] font-semibold text-[#455A65]">{r.time}</span>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-3">
            <div className="h-1.5 overflow-hidden rounded-full bg-[#455A65]/15">
              <div className="h-full w-[58%] rounded-full bg-gradient-to-r from-[#F2B544] to-[#C26445]" />
            </div>
            <p className="mt-1 text-[8px] font-semibold text-[#455A65]">58% planned</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StrategyCard() {
  const cols = ["Goals", "Audience", "Plan"];
  return (
    <Card className="h-full bg-gradient-to-b from-[#F6E7DF] to-white">
      <div className="flex items-center gap-2 px-3 pt-2.5">
        <Logo />
        <span className="text-[6px] font-bold tracking-widest text-[#455A65]/50">GOALS</span>
        <span className="text-[6px] font-bold tracking-widest text-[#C26445]">STRATEGY</span>
        <span className="text-[6px] font-bold tracking-widest text-[#455A65]/50">PLAN</span>
        <span className="ml-auto rounded bg-[#455A65]/15 px-1.5 py-0.5 text-[6px] font-bold text-[#455A65]/70">SHARE</span>
      </div>
      <p className="mt-2 text-center text-xs font-semibold text-[#C26445]">Project strategy</p>
      <div className="mt-2 grid grid-cols-3 gap-1.5 px-3">
        {cols.map((c, i) => (
          <div
            key={c}
            className={`rounded-md bg-white px-1.5 py-1.5 ${i === 1 ? "ring-2 ring-[#C26445]" : "ring-1 ring-[#455A65]/15"}`}
          >
            <p className="text-center text-[8px] font-semibold text-[#1F2C3C]">{c}</p>
            <div className="mt-1.5 space-y-1">
              {[0, 1, 2].map((n) => (
                <div key={n} className="flex items-center gap-1">
                  <Tick color={i === 1 ? "#C26445" : "#455A65"} size={7} />
                  <Skel w={`${55 + n * 12}%`} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1.5 px-3">
        <span className="h-2.5 rounded-full bg-[#455A65]/30" />
        <span className="h-2.5 rounded-full bg-[#C26445]" />
        <span className="h-2.5 rounded-full bg-[#455A65]/30" />
      </div>
    </Card>
  );
}

function DesignCard() {
  const tabs = ["HOME", "ABOUT", "SERVICES"];
  return (
    <Card className="h-full bg-[#F7F9FA]">
      <div className="flex items-center gap-2 bg-[#1F2C3C] px-2.5 py-1.5">
        <Logo />
        <span className="h-1.5 w-16 rounded-full bg-white/30" />
        <span className="ml-auto h-3.5 w-3.5 rounded-full bg-[#F2B544]" />
      </div>
      <div className="flex gap-2.5 p-2.5">
        <div className="w-[72px] shrink-0">
          <p className="mb-1.5 text-[9px] font-semibold text-[#1F2C3C]">Review design</p>
          <div className="space-y-1">
            {tabs.map((t, i) => (
              <span
                key={t}
                className={`block rounded px-1.5 py-1 text-[7px] font-bold tracking-wide ${
                  i === 0 ? "bg-[#C26445] text-white" : "bg-white text-[#455A65] ring-1 ring-[#455A65]/15"
                }`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="flex-1 rounded-md bg-white p-2 ring-1 ring-[#455A65]/10">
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
          <span className="ml-auto mt-2 block h-3 w-12 rounded-full bg-[#455A65]" />
        </div>
      </div>
    </Card>
  );
}

function LaunchCard() {
  return (
    <div className="h-full overflow-hidden rounded-xl bg-gradient-to-b from-[#455A65]/25 to-[#455A65]/10 p-[1.5px] shadow-xl shadow-[#1F2C3C]/15">
      <div className="h-full rounded-[10px] bg-[#EEF1F4] px-3 pt-2.5">
        <div className="flex items-center gap-2">
          <Logo />
          <span className="text-[6px] font-bold tracking-widest text-[#455A65]/60">AXELTECH SITE</span>
          <span className="ml-auto h-2 w-10 rounded-full bg-[#455A65]/20" />
        </div>
        <div className="mx-auto mt-2 rounded-t-lg bg-white px-3 pb-3 pt-2.5 shadow-sm">
          <p className="text-center text-[11px] font-semibold leading-tight text-[#1F2C3C]">Your new site is live</p>
          <div className="mx-auto mt-1.5 w-3/4 space-y-1">
            <Skel />
            <Skel w="70%" />
          </div>
          <div className="mt-2.5 flex items-center gap-2 rounded-md bg-[#F2B544]/20 p-1.5">
            <span className="h-6 w-6 shrink-0 rounded bg-[#F2B544]" />
            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-semibold text-[#1F2C3C]">Go live</p>
              <p className="text-[7px] text-[#455A65]">Launch day, handled</p>
            </div>
            <span className="rounded bg-[#C26445] px-2 py-1 text-[7px] font-bold text-white">LAUNCH</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- section ---------- */

export default function HowWeWorkSection({
  eyebrow = "How we work",
  title = "From first call to launch, one clear process.",
  points = defaultPoints,
  className = "",
}: HowWeWorkProps) {
  return (
    <section className={`overflow-hidden bg-white px-6 py-16 sm:py-20 ${className}`}>
      <style>{`
        @keyframes axel-flow { to { stroke-dashoffset: -24 } }
      `}</style>

      <div className="relative mx-auto max-w-md rounded-3xl bg-[#EEF1F4] p-5 sm:max-w-xl lg:h-[540px] lg:w-[960px] lg:max-w-none lg:bg-transparent lg:p-0">
        {/* grey panel behind the lower part (desktop) */}
        <div className="absolute -inset-x-8 bottom-0 top-[100px] hidden rounded-3xl bg-gradient-to-b from-[#E6ECF0] to-[#F7F9FA] lg:block" />

        {/* connector lines (desktop) */}
        <svg
          className="pointer-events-none absolute left-0 top-0 hidden h-[390px] w-[960px] lg:block"
          viewBox="0 0 960 390"
          fill="none"
          aria-hidden
        >
          <g strokeWidth="1.6" strokeDasharray="5 7" strokeLinecap="round" className="motion-safe:animate-[axel-flow_1.4s_linear_infinite]">
            <path d="M430 120 C 465 120, 465 85, 500 85" stroke="#455A65" />
            <path d="M430 160 C 520 160, 540 190, 610 190" stroke="#F2B544" />
            <path d="M430 200 C 560 200, 600 300, 670 300" stroke="#C26445" />
          </g>
          <circle cx="430" cy="120" r="3" fill="#455A65" />
          <circle cx="430" cy="160" r="3" fill="#F2B544" />
          <circle cx="430" cy="200" r="3" fill="#C26445" />
          <circle cx="500" cy="85" r="3" fill="#455A65" />
          <circle cx="610" cy="190" r="3" fill="#F2B544" />
          <circle cx="670" cy="300" r="3" fill="#C26445" />
        </svg>

        {/* floating windows: stacked on mobile, cascading on desktop */}
        <div className="relative flex flex-col gap-4" aria-hidden>
          <div className="h-[250px] lg:absolute lg:left-0 lg:top-[24px] lg:z-10 lg:w-[430px]">
            <ProjectWindow />
          </div>
          <div className="lg:absolute lg:left-[500px] lg:top-0 lg:z-10 lg:h-[170px] lg:w-[280px]">
            <StrategyCard />
          </div>
          <div className="lg:absolute lg:left-[610px] lg:top-[120px] lg:z-20 lg:h-[140px] lg:w-[250px]">
            <DesignCard />
          </div>
          <div className="lg:absolute lg:left-[670px] lg:top-[215px] lg:z-30 lg:h-[175px] lg:w-[270px]">
            <LaunchCard />
          </div>
        </div>

        {/* heading + checklist */}
        <div className="relative z-10 mt-8 lg:absolute lg:left-8 lg:top-[300px] lg:mt-0 lg:w-[440px]">
          <p className="text-xs font-bold uppercase tracking-widest text-[#C26445]">{eyebrow}</p>
          <h2 className="mt-2 text-[#1F2C3C]">{title}</h2>
          <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p.text} className="flex items-start gap-2.5 text-sm text-[#455A65]">
                <span className="mt-0.5 shrink-0">
                  <Tick color={p.color} size={16} />
                </span>
                {p.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}