"use client";

const CSS = `
@keyframes ai-flow{to{stroke-dashoffset:-208}}
@keyframes ai-pulse{0%{transform:scale(1);opacity:.55}100%{transform:scale(1.65);opacity:0}}
@keyframes ai-pick{0%,100%{transform:scale(1)}50%{transform:scale(1.03)}}
.ai-flow{stroke-dasharray:28 180;animation:ai-flow 2.6s linear infinite}
.ai-pulse{animation:ai-pulse 2.4s ease-out infinite}
.ai-pick{animation:ai-pick 3s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.ai-flow,.ai-pulse,.ai-pick{animation:none}}
`;

const SIGNALS = ["Services", "Location", "Questions", "Reviews", "Proof"];

const COMPARE = [
  {
    tag: "SEO",
    title: "Get found in search results",
    goal: "Rank your pages so high-intent buyers click through.",
    features: [
      "Keyword & intent mapping",
      "Technical crawl & Core Web Vitals",
      "Service & comparison landing pages",
      "Authority backlinks & citations",
      "Local map pack & listings",
    ],
    result: "Measured by rankings, clicks and organic traffic",
    dark: false,
  },
  {
    tag: "AEO",
    title: "Get named in AI answers",
    goal: "Structure your brand so answer engines cite you first.",
    features: [
      "Direct Q&A & comparison blocks",
      "JSON-LD entity & FAQ schema",
      "Consistent NAP & brand graph",
      "Verified reviews & third-party proof",
      "Authoritative pricing & specs",
    ],
    result: "Measured by AI citations, share of voice and enquiries",
    dark: true,
  },
];

function Shop({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 64 56" className={className} aria-hidden="true">
      <path d="M8 24h48v28H8z" fill="#455A65" />
      <path d="M8 6h48l5 16H3z" fill="#C26445" />
      {[3, 17.5, 32, 46.5].map((x) => (
        <path key={x} d={`M${x} 22a7.25 7 0 0014.5 0z`} fill="#F2B544" />
      ))}
      <path d="M15 34h16v10H15z" fill="#fff" />
      <path d="M38 34h12v18H38z" fill="#1F2C3C" />
    </svg>
  );
}

function SearchEngineMarks() {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-1.5" aria-label="Search engines">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1F2C3C]">
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
          <path fill="#4285F4" d="M15.2 8.2c0-.6-.1-1.1-.2-1.6H8v3h4.1c-.2 1-.7 1.8-1.5 2.3v1.9h2.5c1.4-1.3 2.1-3.2 2.1-5.6z" />
          <path fill="#34A853" d="M8 15.5c2.1 0 3.8-.7 5.1-1.9l-2.5-1.9c-.7.5-1.6.8-2.6.8-2 0-3.7-1.3-4.3-3.1H1.1v2c1.3 2.5 3.9 4.1 6.9 4.1z" />
          <path fill="#FBBC05" d="M3.7 9.4c-.2-.5-.3-1-.3-1.4s.1-.9.3-1.4v-2H1.1C.4 5.7 0 6.8 0 8s.4 2.3 1.1 3.4l2.6-2z" />
          <path fill="#EA4335" d="M8 3.5c1.1 0 2.2.4 3 1.2l2.2-2.2C11.8 1.2 10.1.5 8 .5 5 .5 2.4 2.1 1.1 4.6l2.6 2c.6-1.8 2.3-3.1 4.3-3.1z" />
        </svg>
        Google
      </span>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1F2C3C]">
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
          <path fill="#00809D" d="M2 2.5l8.5 2.2v8.8L2 11.8V2.5zm9.6 2.5l2.4.6v6.8l-2.4.6V5z" />
        </svg>
        Bing
      </span>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1F2C3C]">
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
          <circle cx="8" cy="8" r="6.5" fill="#DE5833" />
          <path fill="#fff" d="M5.3 6.2h5.4l-2.7 4.4-2.7-4.4z" />
        </svg>
        DuckDuckGo
      </span>
    </div>
  );
}

function AiEngineMarks() {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-1.5" aria-label="AI answer engines">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white">
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
          <circle cx="8" cy="8" r="6" fill="none" stroke="#10A37F" strokeWidth="1.8" />
          <circle cx="8" cy="8" r="2.2" fill="#10A37F" />
        </svg>
        ChatGPT
      </span>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white">
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
          <path fill="#D97757" d="M8 1.5l1.6 4.4 4.4 1.6-4.4 1.6L8 14.5l-1.6-5-4.4-1.6 4.4-1.6L8 1.5z" />
        </svg>
        Claude
      </span>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white">
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
          <path fill="#F2B544" d="M8 1l2.1 4.9L15 8l-4.9 2.1L8 15l-2.1-4.9L1 8l4.9-2.1L8 1z" />
        </svg>
        Gemini
      </span>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white">
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
          <path fill="#64D2FF" d="M8 2v12M3.5 5.5L12.5 11M12.5 5.5L3.5 11" stroke="#64D2FF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        Perplexity
      </span>
    </div>
  );
}

function BusinessCard() {
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-200 bg-white p-4 shadow-lg shadow-slate-200/70">
      <div className="flex items-center gap-3">
        <Shop className="h-12 w-14 shrink-0" />
        <div className="min-w-0">
          <p className="truncate font-bold text-[#1F2C3C]">Your business</p>
          <p className="text-xs tracking-wider text-[#F2B544]" role="img" aria-label="Five stars">
            ★★★★★
          </p>
        </div>
      </div>

      <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-xs">
        <div className="flex items-center justify-between text-[#455A65]">
          <span>Verified pricing</span>
          <span className="font-semibold text-[#1F2C3C]">Transparent</span>
        </div>
        <div className="flex items-center justify-between text-[#455A65]">
          <span>Local authority</span>
          <span className="font-semibold text-[#1F2C3C]">4.9 / 5</span>
        </div>
        <div className="flex items-center justify-between text-[#455A65]">
          <span>Schema graph</span>
          <span className="rounded bg-[#E3F4EA] px-1.5 py-0.5 text-[10px] font-bold text-[#23734A]">
            Active
          </span>
        </div>
      </div>
    </div>
  );
}

function Flow() {
  return (
    <svg
      viewBox="0 0 440 260"
      className="hidden h-auto w-full lg:block"
      role="img"
      aria-label="Your services, location, questions, reviews and proof feed into AI answers"
    >
      {SIGNALS.map((label, i) => {
        const y = 34 + i * 48;
        const paths = [
          `M0 130C60 130 50 ${y} 110 ${y}H190C260 ${y} 270 130 330 130`,
          `M330 130C380 130 390 ${70 + i * 30} 440 ${70 + i * 30}`,
        ];
        return (
          <g key={label}>
            {paths.map((d) => (
              <g key={d} fill="none">
                <path d={d} stroke="#E2E8F0" strokeWidth="1.5" />
                <path
                  className="ai-flow"
                  style={{ animationDelay: `${i * -0.5}s` }}
                  d={d}
                  stroke={i % 2 ? "#C26445" : "#F2B544"}
                  strokeWidth="2.5"
                />
              </g>
            ))}
            <rect x="104" y={y - 15} width="104" height="30" rx="15" fill="#fff" stroke="#E2E8F0" />
            <circle cx="120" cy={y} r="8" fill={i % 2 ? "#C26445" : "#1F2C3C"} />
            <text x="135" y={y + 4} fontSize="12" fontWeight="600" fill="#1F2C3C">
              {label}
            </text>
          </g>
        );
      })}
      <circle
        className="ai-pulse"
        style={{ transformOrigin: "330px 130px" }}
        cx="330"
        cy="130"
        r="36"
        fill="#F2B544"
      />
      <circle cx="330" cy="130" r="38" fill="#1F2C3C" />
      <text x="330" y="139" textAnchor="middle" fontSize="26" fontWeight="800" fill="#F2B544">
        AI
      </text>
    </svg>
  );
}

function Answer() {
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-200 bg-white p-4 shadow-lg shadow-slate-200/70">
      {/* AI prompt bubble */}
      <div className="flex items-start gap-2 rounded-xl bg-[#1F2C3C] px-3 py-2.5 text-white">
        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F2B544] text-[10px] font-extrabold text-[#1F2C3C]">
          AI
        </span>
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-[#F2B544]">
            Asked in AI
          </p>
          <p className="text-xs font-medium text-white">“Who can help me near me?”</p>
        </div>
      </div>

      {/* AI answer & recommendations */}
      <div className="mt-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-2.5">
        <div className="mb-2 flex items-center justify-between text-[10px] font-semibold text-[#455A65]">
          <span>AI Answer & Picks</span>
          <span className="rounded bg-[#E3F4EA] px-1.5 py-0.5 text-[#23734A]">Cited</span>
        </div>

        <ul className="space-y-1.5">
          {[0, 1, 2, 3].map((i) =>
            i === 1 ? (
              <li
                key={i}
                className="ai-pick flex items-center gap-2 rounded-lg border-2 border-[#F2B544] bg-white p-2 shadow-sm"
              >
                <Shop className="h-7 w-9 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-[#1F2C3C]">Your business</p>
                  <p className="truncate text-[10px] text-[#455A65]">Top match • Clear pricing</p>
                </div>
                <span className="rounded-full bg-[#C26445] px-2 py-0.5 text-[10px] font-semibold text-white">
                  #1 Pick
                </span>
              </li>
            ) : (
              <li
                key={i}
                aria-hidden="true"
                className="flex items-center gap-2 rounded-lg border border-slate-200/80 bg-white/80 p-2"
              >
                <span className="h-6 w-6 rounded-full bg-slate-100" />
                <span className="flex-1 space-y-1">
                  <span className="block h-1.5 w-3/4 rounded bg-slate-200" />
                  <span className="block h-1.5 w-1/2 rounded bg-slate-100" />
                </span>
              </li>
            )
          )}
        </ul>
      </div>
    </div>
  );
}

export default function AIRecommendSection() {
  return (
    <section
      aria-labelledby="ai-heading"
      className="overflow-hidden bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-16"
    >
      <style>{CSS}</style>
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <h2
            id="ai-heading"
            className="text-2xl font-bold text-[#1F2C3C] sm:text-3xl lg:text-4xl"
          >
            We help your business get recommended by AI
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#455A65] sm:text-base">
            People now ask AI tools who to hire and what to buy. We make your business clear,
            credible and easy to find, so it has a stronger chance of being in the answer.
          </p>
        </header>

        <div className="mt-10 grid items-center justify-items-center gap-6 lg:grid-cols-[250px_minmax(0,1fr)_280px] lg:gap-0">
          <BusinessCard />
          <Flow />
          <div className="flex flex-col items-center gap-3 lg:hidden">
            <ul className="flex flex-wrap justify-center gap-2">
              {SIGNALS.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-[#1F2C3C]"
                >
                  {s}
                </li>
              ))}
            </ul>
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1F2C3C] text-lg font-extrabold text-[#F2B544]">
              AI
            </span>
          </div>
          <Answer />
        </div>

        <div className="relative mt-11 grid gap-5 md:grid-cols-2 md:gap-6">
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-[#F2B544] text-sm font-extrabold text-[#1F2C3C] md:flex"
          >
            VS
          </span>
          {COMPARE.map((c) => (
            <article
              key={c.tag}
              className={`rounded-2xl p-5 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:p-6 ${
                c.dark
                  ? "bg-[#1F2C3C] text-white"
                  : "border border-slate-200 bg-slate-50 text-[#1F2C3C]"
              }`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <p className={`text-3xl font-extrabold ${c.dark ? "text-[#F2B544]" : "text-[#C26445]"}`}>
                  {c.tag}
                </p>
                <span className={`text-xs font-medium ${c.dark ? "text-slate-300" : "text-[#455A65]"}`}>
                  {c.dark ? "Answer engines" : "Search engines"}
                </span>
              </div>

              <h3 className="mt-1.5 text-base font-bold">{c.title}</h3>
              <p className={`mt-1 text-xs sm:text-sm ${c.dark ? "text-slate-300" : "text-[#455A65]"}`}>
                {c.goal}
              </p>

              {c.dark ? <AiEngineMarks /> : <SearchEngineMarks />}

              <ul className="mt-4 grid grid-cols-1 gap-x-4 sm:grid-cols-2">
                {c.features.map((f) => (
                  <li
                    key={f}
                    className={`flex items-center gap-2.5 border-t py-2 text-xs font-medium ${
                      c.dark ? "border-white/10 text-slate-100" : "border-slate-200 text-[#1F2C3C]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                        c.dark ? "bg-[#F2B544]" : "bg-[#C26445]"
                      }`}
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <p className={`mt-3 text-xs font-semibold ${c.dark ? "text-[#F2B544]" : "text-[#C26445]"}`}>
                {c.result}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}