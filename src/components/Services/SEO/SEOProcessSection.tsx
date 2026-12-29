"use client";

const HEADING_FONT = "var(--font-manrope), Manrope, sans-serif";
const BODY_FONT = "var(--font-inter), Inter, system-ui, sans-serif";

const CSS = `
@keyframes pr-arc{
  0%{stroke-dashoffset:150}
  55%{stroke-dashoffset:34}
  100%{stroke-dashoffset:34}
}
@keyframes pr-needle{
  0%,100%{transform:rotate(-26deg)}
  55%{transform:rotate(24deg)}
}
@keyframes pr-bar{
  0%{transform:scaleX(0.18)}
  100%{transform:scaleX(1)}
}
@keyframes pr-line{
  0%{stroke-dashoffset:260}
  65%{stroke-dashoffset:0}
  100%{stroke-dashoffset:0}
}
@keyframes pr-dash{
  to{stroke-dashoffset:-24}
}
@keyframes pr-node-pulse{
  0%,100%{transform:scale(1)}
  50%{transform:scale(1.12)}
}
@keyframes pr-scan{
  0%,100%{transform:translateY(0)}
  50%{transform:translateY(14px)}
}

.pr-arc{
  stroke-dasharray:150;
  animation:pr-arc 2.4s cubic-bezier(0.22,1,0.36,1) infinite alternate;
}
.pr-needle{
  transform-box:fill-box;
  transform-origin:bottom center;
  animation:pr-needle 3.2s ease-in-out infinite;
}
.pr-bar{
  transform-box:fill-box;
  transform-origin:left;
  animation:pr-bar 1.8s cubic-bezier(0.22,1,0.36,1) both;
}
.pr-line{
  stroke-dasharray:260;
  animation:pr-line 3.2s ease-out infinite;
}
.pr-dash{
  animation:pr-dash 1.8s linear infinite;
}
.pr-node{
  transform-box:fill-box;
  transform-origin:center;
  animation:pr-node-pulse 2.4s ease-in-out infinite;
}
.pr-scan{
  animation:pr-scan 2.6s ease-in-out infinite;
}

.group:hover .pr-arc{animation-duration:1.3s}
.group:hover .pr-needle{animation-duration:1.6s}
.group:hover .pr-line{animation-duration:1.8s}
.group:hover .pr-dash{animation-duration:0.9s}

@media (prefers-reduced-motion:reduce){
  .pr-arc,.pr-needle,.pr-bar,.pr-line,.pr-dash,.pr-node,.pr-scan{animation:none !important}
}
`;

const INK = "#1F2C3C";
const SLATE = "#455A65";
const AMBER = "#F2B544";
const RUST = "#C26445";

function Checks({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-2 text-xs font-medium text-[#1F2C3C]">
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C26445]" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function Gauge() {
  return (
    <svg viewBox="0 0 120 70" className="h-24 w-full" aria-hidden="true" fill="none" strokeLinecap="round">
      <path d="M15 62a45 45 0 0190 0" stroke="#E2E6EA" strokeWidth="11" />
      <path className="pr-arc" d="M15 62a45 45 0 0190 0" stroke={AMBER} strokeWidth="11" />
      <g className="pr-needle">
        <path d="M60 62L78 34" stroke={INK} strokeWidth="4" />
      </g>
      <circle cx="60" cy="62" r="6" fill={INK} />
    </svg>
  );
}

function Keywords() {
  return (
    <div className="flex h-24 flex-col justify-center gap-2.5" aria-hidden="true">
      {[
        ["services near me", "w-11/12", "0s"],
        ["how much does it cost", "w-3/4", "0.18s"],
        ["best company for", "w-1/2", "0.36s"],
      ].map(([k, w, delay]) => (
        <div key={k}>
          <p className="mb-1 text-[11px] text-[#455A65]">{k}</p>
          <span
            className={`pr-bar block h-1.5 rounded-full bg-[#C26445] ${w}`}
            style={{ animationDelay: delay }}
          />
        </div>
      ))}
    </div>
  );
}

function Sitemap() {
  return (
    <svg viewBox="0 0 200 90" className="h-24 w-full" aria-hidden="true">
      <path className="pr-dash" d="M100 24v18M36 62V42h128v20M100 42v20" fill="none" stroke={SLATE} strokeWidth="2" strokeDasharray="4 4" />
      <rect x="76" y="4" width="48" height="22" rx="5" fill={INK} />
      {[12, 76, 140].map((x, i) => (
        <rect
          key={x}
          x={x}
          y="62"
          width="48"
          height="22"
          rx="5"
          fill={i === 1 ? RUST : AMBER}
        />
      ))}
    </svg>
  );
}

function Page() {
  return (
    <div className="flex h-24 items-center gap-3" aria-hidden="true">
      <div className="relative flex-1 space-y-2 overflow-hidden rounded-lg border border-[#E2E6EA] bg-white p-3">
        <span className="pr-scan pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-[#F2B544]/25 to-transparent" />
        <span className="pr-bar block h-2.5 w-3/4 rounded bg-[#1F2C3C]" />
        <span className="pr-bar block h-1.5 rounded bg-[#E2E6EA]" style={{ animationDelay: "0.1s" }} />
        <span className="pr-bar block h-1.5 w-5/6 rounded bg-[#E2E6EA]" style={{ animationDelay: "0.2s" }} />
        <span className="pr-bar block h-1.5 w-2/3 rounded bg-[#F2B544]" style={{ animationDelay: "0.3s" }} />
      </div>
      <span className="rounded-lg bg-[#1F2C3C] px-3 py-4 font-mono text-sm text-[#F2B544]">{"</>"}</span>
    </div>
  );
}

function Links() {
  return (
    <svg viewBox="0 0 200 90" className="h-24 w-full" aria-hidden="true">
      <path
        className="pr-dash"
        d="M100 45L30 18M100 45l70-27M100 45L30 72M100 45l70 27"
        stroke={SLATE}
        strokeWidth="2"
        strokeDasharray="4 4"
      />
      {[
        [30, 18],
        [170, 18],
        [30, 72],
        [170, 72],
      ].map(([x, y], i) => (
        <circle
          key={i}
          className="pr-node"
          style={{ animationDelay: `${i * 0.25}s` }}
          cx={x}
          cy={y}
          r="11"
          fill={i % 2 ? RUST : AMBER}
        />
      ))}
      <circle cx="100" cy="45" r="21" fill={INK} />
      <path d="M100 55c-11-13-9-20 0-20s11 7 0 20z" fill="#FFFFFF" />
    </svg>
  );
}

function Growth() {
  return (
    <svg viewBox="0 0 200 90" className="h-24 w-full" aria-hidden="true">
      <path d="M8 22h184M8 50h184M8 78h184" stroke="#E2E6EA" />
      <path d="M8 76L45 66 78 70 112 46 146 50 192 12V84H8z" fill={AMBER} opacity=".18" />
      <path className="pr-line" d="M8 76L45 66 78 70 112 46 146 50 192 12" fill="none" stroke={RUST} strokeWidth="3.5" />
      <circle className="pr-node" cx="192" cy="12" r="5" fill={INK} />
    </svg>
  );
}

const STEPS = [
  {
    phase: "Phase 01",
    title: "Audit your site",
    text: "We check speed, health and what is holding you back.",
    visual: <Gauge />,
    items: ["Technical and content audit", "Core Web Vitals check", "Competitor review"],
  },
  {
    phase: "Phase 02",
    title: "Research and plan",
    text: "We learn what your customers search and ask.",
    visual: <Keywords />,
    items: ["Keywords and search intent", "Customer questions", "Priority roadmap"],
  },
  {
    phase: "Phase 03",
    title: "Fix the foundations",
    text: "We make the site easy to crawl, index and use.",
    visual: <Sitemap />,
    items: ["Sitemap and site structure", "Indexing and crawl errors", "Speed and mobile fixes"],
  },
  {
    phase: "Phase 04",
    title: "Optimise the content",
    text: "We improve pages so people and search tools understand them.",
    visual: <Page />,
    items: ["Titles and headings", "Helpful answers and FAQs", "Schema markup"],
  },
  {
    phase: "Phase 05",
    title: "Build trust",
    text: "We grow your reputation locally and across the web.",
    visual: <Links />,
    items: ["Quality backlinks and mentions", "Google Business Profile", "Review strategy"],
  },
  {
    phase: "Phase 06",
    title: "Track and improve",
    text: "We report what changed and decide what to do next.",
    visual: <Growth />,
    items: ["Rankings and traffic", "Enquiries and AI mentions", "Monthly report and next steps"],
  },
];

export default function SEOProcessSection() {
  return (
    <section
      aria-labelledby="process-heading"
      style={{ fontFamily: BODY_FONT }}
      className="bg-gradient-to-b from-white via-[#F4F5F7]/75 to-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <style>{CSS}</style>
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <h2
            id="process-heading"
            style={{ fontFamily: HEADING_FONT }}
            className="text-2xl font-bold tracking-tight text-[#1F2C3C] sm:text-3xl lg:text-4xl"
          >
            Our SEO process
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#455A65] sm:text-base">
            Six clear steps, from finding the problems to measuring the progress.
          </p>
        </header>

        <div className="mt-10 overflow-hidden rounded-3xl border border-[#E2E6EA] bg-[#F4F5F7] shadow-[0_14px_34px_-16px_rgba(31,44,60,0.2)]">
          <div aria-hidden="true" className="flex items-center gap-2 bg-[#1F2C3C] px-5 py-3">
            {[RUST, AMBER, SLATE].map((c) => (
              <span key={c} className="h-3 w-3 rounded-full" style={{ backgroundColor: c }} />
            ))}
            <span className="mx-auto w-full max-w-xs rounded-full bg-white px-4 py-1 text-center text-xs font-medium text-[#455A65]">
              yoursite.com
            </span>
          </div>

          <ol className="grid gap-4 p-4 sm:p-6 md:grid-cols-2 lg:grid-cols-3">
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                className="group flex flex-col rounded-2xl border border-[#E2E6EA] bg-white p-5 shadow-[0_4px_14px_-8px_rgba(31,44,60,0.12)] transition duration-300 hover:-translate-y-1 hover:border-[#C26445] hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1F2C3C] text-sm font-bold text-[#F2B544]">
                      {i + 1}
                    </span>
                    <h3
                      style={{ fontFamily: HEADING_FONT }}
                      className="font-bold text-[#1F2C3C]"
                    >
                      {s.title}
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold text-[#455A65]">{s.phase}</span>
                </div>

                <p className="mt-2 min-h-[2.5rem] text-[13px] leading-snug text-[#455A65]">
                  {s.text}
                </p>

                <div className="my-4 rounded-xl border border-[#E2E6EA]/70 bg-[#F4F5F7]/60 px-3 py-1">
                  {s.visual}
                </div>

                <div className="mt-auto border-t border-[#E2E6EA] pt-4">
                  <Checks items={s.items} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}