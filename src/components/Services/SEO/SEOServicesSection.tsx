"use client";

const HEADING_FONT = "var(--font-manrope), Manrope, sans-serif";
const BODY_FONT = "var(--font-inter), Inter, system-ui, sans-serif";

const INK = "#1F2C3C";
const SLATE = "#455A65";
const AMBER = "#F2B544";
const RUST = "#C26445";

const pin = (x: number, y: number, fill: string, delay = "0s") => (
  <g transform={`translate(${x} ${y})`}>
    <circle
      className="seo-ping"
      style={{ transformOrigin: "0px 3px", animationDelay: delay }}
      cx="0"
      cy="3"
      r="13"
      fill="none"
      stroke={fill}
      strokeWidth="2"
    />
    <path d="M0 30C-10 17-15 11-15 3a15 15 0 0130 0c0 8-5 14-15 27z" fill={fill} />
    <circle cy="3" r="5.5" fill="#FFFFFF" />
  </g>
);

const ART = {
  onPage: (
    <>
      <rect x="62" y="30" width="116" height="82" rx="7" fill={INK} />
      <rect x="68" y="36" width="104" height="70" rx="3" fill="#FFFFFF" />
      <path d="M46 112h148l-8 10H54z" fill={SLATE} />
      <path className="seo-bar" d="M78 48h50" stroke={RUST} strokeWidth="6" />
      <path className="seo-bar" style={{ animationDelay: "0.12s" }} d="M78 62h82" stroke="#CBD5E1" strokeWidth="4" />
      <path className="seo-bar" style={{ animationDelay: "0.24s" }} d="M78 72h68" stroke="#CBD5E1" strokeWidth="4" />
      <path className="seo-bar" style={{ animationDelay: "0.36s" }} d="M78 82h76" stroke="#CBD5E1" strokeWidth="4" />
      <path className="seo-bar" style={{ animationDelay: "0.48s" }} d="M78 92h44" stroke="#CBD5E1" strokeWidth="4" />
      <g className="seo-search-sweep">
        <circle cx="176" cy="78" r="23" fill="#FDF0D5" fillOpacity="0.92" stroke={AMBER} strokeWidth="7" />
        <path d="M193 95l18 18" stroke={AMBER} strokeWidth="9" />
        <text x="176" y="83" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={INK}>
          SEO
        </text>
      </g>
    </>
  ),
  offPage: (
    <>
      <path
        className="seo-dash"
        d="M120 72L52 36M120 72l68-36M120 72l-66 42M120 72l66 42"
        stroke={SLATE}
        strokeWidth="2"
        strokeDasharray="5 5"
      />
      {[
        [52, 36],
        [188, 36],
        [54, 114],
        [186, 114],
      ].map(([x, y], i) => (
        <g key={i} className="seo-node" style={{ animationDelay: `${i * 0.22}s` }}>
          <circle cx={x} cy={y} r="18" fill="#FFFFFF" stroke={i % 2 ? RUST : AMBER} strokeWidth="3" />
          <circle cx={x} cy={y - 5} r="5" fill={INK} />
          <path d={`M${x - 9} ${y + 10}a9 8 0 0118 0z`} fill={INK} />
        </g>
      ))}
      <g className="seo-pulse-hub" style={{ transformOrigin: "120px 72px" }}>
        <circle cx="120" cy="72" r="32" fill={RUST} />
        <path
          d="M113 79l14-14M110 69l-5 5a9 9 0 0013 13l5-5M130 75l5-5a9 9 0 00-13-13l-5 5"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="5"
        />
      </g>
    </>
  ),
  technical: (
    <>
      <rect x="44" y="26" width="132" height="96" rx="9" fill={INK} />
      <path d="M44 46h132" stroke={SLATE} strokeWidth="2" />
      {[56, 66, 76].map((x) => (
        <circle key={x} cx={x} cy="36" r="3" fill={AMBER} />
      ))}
      <rect className="seo-crawl-beam" x="52" y="54" width="116" height="8" rx="4" fill={AMBER} fillOpacity="0.28" />
      <path className="seo-code-l" d="M78 66L62 80l16 14" fill="none" stroke="#FFFFFF" strokeWidth="5" />
      <path className="seo-code-r" d="M112 66l16 14-16 14" fill="none" stroke="#FFFFFF" strokeWidth="5" />
      <path d="M101 60l-12 40" fill="none" stroke={AMBER} strokeWidth="4.5" />
      <g transform="translate(178 96)">
        <g className="seo-spin">
          <circle r="21" fill="none" stroke={AMBER} strokeWidth="11" strokeDasharray="9 7.5" />
          <circle r="17" fill={AMBER} />
          <circle r="7" fill="#FFFFFF" />
        </g>
      </g>
    </>
  ),
  local: (
    <>
      <path d="M40 112l60-28 100 16-62 32z" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
      <path d="M72 101l96 14M118 87l-42 34" stroke="#CBD5E1" strokeWidth="4" />
      {[
        [92, 56, 22, 42],
        [118, 36, 24, 62],
        [146, 62, 20, 40],
      ].map(([x, y, w, h], idx) => (
        <g key={x} className="seo-building" style={{ animationDelay: `${idx * 0.2}s` }}>
          <rect x={x} y={y} width={w} height={h} fill={SLATE} />
          <path
            d={`M${x + 6} ${y + 10}h${w - 12}M${x + 6} ${y + 20}h${w - 12}`}
            stroke="#FFFFFF"
            strokeWidth="3"
          />
        </g>
      ))}
      <g className="seo-pin-drop">
        {pin(66, 62, RUST, "0s")}
        {pin(184, 58, AMBER, "0.9s")}
      </g>
    </>
  ),
  aeo: (
    <>
      <path
        className="seo-bubble-q"
        d="M40 34h112a10 10 0 0110 10v30a10 10 0 01-10 10H74l-20 16V84H40a10 10 0 01-10-10V44a10 10 0 0110-10z"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="3"
      />
      <path d="M48 52h88M48 66h60" stroke="#CBD5E1" strokeWidth="5" />
      <g className="seo-bubble-a">
        <path
          d="M100 76h100a10 10 0 0110 10v26a10 10 0 01-10 10h-8v14l-18-14h-74a10 10 0 01-10-10V86a10 10 0 0110-10z"
          fill={INK}
        />
        <path className="seo-check" d="M110 99l8 8 15-16" fill="none" stroke={AMBER} strokeWidth="6" />
        <path d="M146 94h46M146 106h32" stroke="#FFFFFF" strokeWidth="5" />
      </g>
      <circle className="seo-q-badge" style={{ transformOrigin: "188px 40px" }} cx="188" cy="40" r="20" fill={RUST} />
      <text x="188" y="49" textAnchor="middle" fontSize="26" fontWeight="800" fill="#FFFFFF">
        ?
      </text>
    </>
  ),
  geo: (
    <>
      <path className="seo-dash" d="M120 75L58 42M120 75l-70 30M120 75l66-38M120 75l68 36" stroke={SLATE} strokeWidth="2" />
      {[
        [58, 42, AMBER],
        [50, 105, RUST],
        [186, 37, RUST],
        [188, 111, AMBER],
      ].map(([x, y, c], i) => (
        <circle
          key={String(x)}
          className="seo-orbit-dot"
          style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${i * 0.35}s` }}
          cx={x}
          cy={y}
          r="12"
          fill={String(c)}
        />
      ))}
      <rect x="86" y="41" width="68" height="68" rx="16" fill={INK} />
      <text x="120" y="86" textAnchor="middle" fontSize="30" fontWeight="800" fill="#FFFFFF">
        AI
      </text>
      <path
        className="seo-sparkle"
        style={{ transformOrigin: "168px 73px" }}
        d="M158 58l5 13 13 5-13 5-5 13-5-13-13-5 13-5z"
        fill={AMBER}
      />
    </>
  ),
};

const SERVICES: {
  art: keyof typeof ART;
  family: "Core SEO" | "Search & Entity" | "AI Search";
  roleTag: string;
  name: string;
  text: string;
  points: string[];
  advanced?: boolean;
}[] = [
  {
    art: "onPage",
    family: "Core SEO",
    roleTag: "Live SERP & keyword scan",
    name: "On-Page SEO",
    text: "We shape every page around what your customers search for.",
    points: [
      "Keyword and search intent research",
      "Titles, descriptions and headings",
      "Content improvement",
      "Internal linking and image SEO",
    ],
  },
  {
    art: "offPage",
    family: "Search & Entity",
    roleTag: "Backlink flow & authority",
    name: "Off-Page SEO",
    text: "We build your reputation beyond your own website.",
    points: [
      "Quality backlink building",
      "Digital PR and guest articles",
      "Brand mentions",
      "Backlink profile review",
    ],
  },
  {
    art: "technical",
    family: "Core SEO",
    roleTag: "Crawl beam & index gear",
    name: "Technical SEO",
    text: "We fix what stops search engines from reading your site.",
    points: [
      "Full technical audit",
      "Speed and Core Web Vitals",
      "Crawling, indexing and sitemaps",
      "Mobile checks and schema markup",
    ],
  },
  {
    art: "local",
    family: "Search & Entity",
    roleTag: "Map radar & local pins",
    name: "Local SEO",
    text: "We help nearby customers find and choose your business.",
    points: [
      "Google Business Profile setup",
      "Google Maps visibility",
      "Consistent name, address and phone",
      "Review strategy and local pages",
    ],
  },
  {
    art: "aeo",
    family: "AI Search",
    roleTag: "Q&A match & snippet reply",
    name: "Answer Engine Optimisation",
    text: "We turn your knowledge into clear answers search tools can use.",
    points: [
      "Customer question research",
      "Direct answer content and FAQs",
      "Featured snippet targeting",
      "Voice search readiness",
    ],
    advanced: true,
  },
  {
    art: "geo",
    family: "AI Search",
    roleTag: "Citation orbit & AI signal",
    name: "Generative Engine Optimisation",
    text: "We improve your chances of being cited in AI-generated answers.",
    points: [
      "AI visibility check",
      "Citable, evidence-based content",
      "Trusted third-party mentions",
      "Mention and referral tracking",
    ],
    advanced: true,
  },
];

const CSS = `
@keyframes seo-search-sweep{
  0%{transform:translate(6px,22px)}
  35%{transform:translate(-56px,-18px)}
  70%{transform:translate(-34px,12px)}
  100%{transform:translate(6px,22px)}
}
@keyframes seo-bar{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.86)}}
@keyframes seo-dash{to{stroke-dashoffset:-24}}
@keyframes seo-node{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes seo-pulse-hub{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes seo-crawl-beam{0%,100%{transform:translateY(0);opacity:.25}50%{transform:translateY(54px);opacity:.6}}
@keyframes seo-code-l{0%,100%{transform:translateX(0)}50%{transform:translateX(-4px)}}
@keyframes seo-code-r{0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}}
@keyframes seo-spin{to{transform:rotate(360deg)}}
@keyframes seo-building{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.92)}}
@keyframes seo-pin-drop{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
@keyframes seo-ping{0%{transform:scale(.8);opacity:.8}100%{transform:scale(2);opacity:0}}
@keyframes seo-bubble-q{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes seo-bubble-a{0%,100%{transform:translate(0,0)}50%{transform:translate(-6px,-5px)}}
@keyframes seo-q-badge{0%,100%{transform:scale(1)}50%{transform:scale(1.14)}}
@keyframes seo-orbit-dot{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}
@keyframes seo-sparkle{0%,100%{transform:scale(.86) rotate(0deg)}50%{transform:scale(1.22) rotate(36deg)}}

.seo-bar{transform-box:fill-box;transform-origin:left}
.seo-building{transform-box:fill-box;transform-origin:bottom}

.seo-search-sweep{animation:seo-search-sweep 5.5s ease-in-out infinite}
.seo-dash{animation:seo-dash 2.2s linear infinite}
.seo-crawl-beam{animation:seo-crawl-beam 3.6s ease-in-out infinite}
.seo-spin{animation:seo-spin 9s linear infinite}
.seo-ping{animation:seo-ping 2.6s ease-out infinite}
.seo-bubble-a{animation:seo-bubble-a 3.8s ease-in-out infinite}
.seo-orbit-dot{animation:seo-orbit-dot 2.8s ease-in-out infinite}

.group:hover .seo-search-sweep{animation-duration:2.6s}
.group:hover .seo-bar{animation:seo-bar 1.5s ease-in-out infinite}
.group:hover .seo-dash{animation-duration:1.1s}
.group:hover .seo-node{animation:seo-node 1.5s ease-in-out infinite}
.group:hover .seo-pulse-hub{animation:seo-pulse-hub 1.5s ease-in-out infinite}
.group:hover .seo-crawl-beam{animation-duration:1.8s}
.group:hover .seo-code-l{animation:seo-code-l 1.1s ease-in-out infinite}
.group:hover .seo-code-r{animation:seo-code-r 1.1s ease-in-out infinite}
.group:hover .seo-spin{animation-duration:3.2s}
.group:hover .seo-building{animation:seo-building 1.5s ease-in-out infinite}
.group:hover .seo-pin-drop{animation:seo-pin-drop 1.3s ease-in-out infinite}
.group:hover .seo-ping{animation-duration:1.5s}
.group:hover .seo-bubble-q{animation:seo-bubble-q 1.6s ease-in-out infinite}
.group:hover .seo-bubble-a{animation-duration:1.6s}
.group:hover .seo-q-badge{animation:seo-q-badge 1.4s ease-in-out infinite}
.group:hover .seo-orbit-dot{animation-duration:1.3s}
.group:hover .seo-sparkle{animation:seo-sparkle 1.6s ease-in-out infinite}

@media (prefers-reduced-motion:reduce){
  [class*="seo-"]{animation:none !important}
}
`;

const FAMILY_STYLES: Record<
  "Core SEO" | "Search & Entity" | "AI Search",
  { badge: string; artBg: string; border: string; footerBg: string }
> = {
  "Core SEO": {
    badge: "bg-[#1F2C3C]/10 text-[#1F2C3C]",
    artBg: "bg-white",
    border: "hover:border-[#1F2C3C]",
    footerBg: "bg-white text-[#455A65]",
  },
  "Search & Entity": {
    badge: "bg-[#455A65]/12 text-[#455A65]",
    artBg: "bg-white",
    border: "hover:border-[#455A65]",
    footerBg: "bg-white text-[#455A65]",
  },
  "AI Search": {
    badge: "bg-[#F2B544]/20 text-[#1F2C3C] ring-1 ring-[#F2B544]/60",
    artBg: "bg-white",
    border: "hover:border-[#C26445]",
    footerBg: "bg-white text-[#1F2C3C]",
  },
};

export default function SEOServicesSection() {
  return (
    <section
      aria-labelledby="seo-heading"
      style={{ fontFamily: BODY_FONT }}
      className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <style>{CSS}</style>
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <h2
            id="seo-heading"
            style={{ fontFamily: HEADING_FONT }}
            className="text-2xl font-bold tracking-tight text-[#1F2C3C] sm:text-3xl lg:text-4xl"
          >
            Our SEO services
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#455A65] sm:text-base">
            From strong search foundations to visibility in AI answers.
          </p>
        </header>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => {
            const fam = FAMILY_STYLES[s.family];
            return (
              <article
                key={s.name}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-[#E2E6EA] bg-white shadow-[0_10px_28px_-14px_rgba(31,44,60,0.22),0_2px_6px_rgba(31,44,60,0.06)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_40px_-16px_rgba(31,44,60,0.28),0_6px_14px_rgba(31,44,60,0.08)] ${fam.border}`}
              >
                <div className={`relative flex flex-col px-4 pt-3 ${fam.artBg}`}>
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${fam.badge}`}>
                      {s.family}
                    </span>
                    {s.advanced && (
                      <span className="text-[11px] font-semibold text-[#C26445]">Advanced</span>
                    )}
                  </div>

                  <svg
                    viewBox="0 0 240 150"
                    className="mx-auto h-auto w-full max-w-[280px]"
                    aria-hidden="true"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M45 30C80-4 125 26 160 12s72 14 62 56 4 70-52 70-70-16-112-6S4 108 24 82 18 56 45 30z"
                      fill={s.advanced ? AMBER : SLATE}
                      opacity=".12"
                    />
                    {ART[s.art]}
                  </svg>

                  <div className={`-mx-4 mt-1 flex items-center justify-between border-t border-[#E2E6EA]/80 px-4 py-1.5 text-[11px] font-medium ${fam.footerBg}`}>
                    <span>What this header shows</span>
                    <span className="font-semibold text-[#1F2C3C]">{s.roleTag}</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col bg-white p-6">
                  <h3
                    style={{ fontFamily: HEADING_FONT }}
                    className="text-lg font-bold text-[#1F2C3C]"
                  >
                    {s.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#455A65]">{s.text}</p>
                  <ul className="mt-4 space-y-2 border-t border-[#E2E6EA] pt-4">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-sm text-[#1F2C3C]">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C26445]"
                        />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}