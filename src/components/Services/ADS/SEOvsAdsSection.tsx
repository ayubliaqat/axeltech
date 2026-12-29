"use client";

const HEADING_FONT = "var(--font-manrope), Manrope, sans-serif";
const BODY_FONT = "var(--font-inter), Inter, system-ui, sans-serif";

const INK = "#1F2C3C";
const SLATE = "#455A65";
const AMBER = "#F2B544";
const RUST = "#C26445";

const CSS = `
@keyframes vs-float-seo {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-5px); }
}
@keyframes vs-float-ads {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-7px); }
}
@keyframes vs-pulse-ring {
  0% { transform: scale(0.88); opacity: 0.65; }
  100% { transform: scale(1.38); opacity: 0; }
}
@keyframes vs-arrow-rise {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(2px, -3px); }
}
@keyframes vs-sweep {
  0% { transform: translateX(-140%); }
  100% { transform: translateX(240%); }
}

.vs-float-seo {
  animation: vs-float-seo 4.2s ease-in-out infinite;
}
.vs-float-ads {
  animation: vs-float-ads 3.4s ease-in-out infinite;
}
.vs-ring {
  transform-box: fill-box;
  transform-origin: center;
  animation: vs-pulse-ring 2.2s ease-out infinite;
}
.vs-arrow {
  transform-box: fill-box;
  transform-origin: center;
  animation: vs-arrow-rise 2.4s ease-in-out infinite;
}
.vs-sweep {
  animation: vs-sweep 4.2s ease-in-out infinite;
}

.group\\/seo:hover .vs-icon-badge,
.group\\/ads:hover .vs-icon-badge {
  transform: translateX(3px) scale(1.06);
}

@media (prefers-reduced-motion: reduce) {
  .vs-float-seo, .vs-float-ads, .vs-ring, .vs-arrow, .vs-sweep {
    animation: none !important;
  }
}
`;

const SIDES = {
  seo: {
    title: "SEO",
    color: INK,
    pillBg: "#F4F5F7",
    items: [
      { text: "Organic traffic", d: "M4 20c0-9 6-15 16-16-1 10-7 16-16 16zM4 20l8-8" },
      { text: "Long-term results", d: "M4 18l5-6 4 3 7-9M15 6h5v5" },
      { text: "Builds trust and authority", d: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4" },
      { text: "Sustainable growth", d: "M5 20v-6M12 20V9M19 20V4" },
      { text: "Better value over time", d: "M12 3v18M16 7H10a2.5 2.5 0 000 5h4a2.5 2.5 0 010 5H7" },
    ],
  },
  ads: {
    title: "Google Ads",
    color: RUST,
    pillBg: "#FDF0D5",
    items: [
      { text: "Instant visibility", d: "M13 3L5 14h6l-1 7 9-12h-6z" },
      { text: "Quick results", d: "M12 4a8 8 0 100 16 8 8 0 000-16zM12 8v4l3 2" },
      { text: "Targeted advertising", d: "M12 3a9 9 0 100 18 9 9 0 000-18zM12 8a4 4 0 100 8 4 4 0 000-8z" },
      { text: "Pay per click", d: "M5 3l14 7-6 2-2 6z" },
      { text: "Stops when you stop paying", d: "M12 3a9 9 0 100 18 9 9 0 000-18zM9 9v6M15 9v6" },
    ],
  },
} as const;

function List({ side, className }: { side: keyof typeof SIDES; className: string }) {
  const s = SIDES[side];
  const filled = side === "ads";

  return (
    <div
      className={`group/${side} rounded-2xl border border-[#E2E6EA] bg-white p-5 shadow-[0_10px_28px_-14px_rgba(31,44,60,0.2),0_2px_6px_rgba(31,44,60,0.05)] transition duration-300 hover:-translate-y-1 ${
        filled ? "hover:border-[#C26445]" : "hover:border-[#1F2C3C]"
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <h3
          style={{ fontFamily: HEADING_FONT, color: s.color }}
          className="text-2xl font-extrabold"
        >
          {s.title}
        </h3>
        <span
          className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
          style={{ backgroundColor: s.pillBg, color: s.color }}
        >
          {filled ? "Paid" : "Organic"}
        </span>
      </div>

      <ul className="mt-3">
        {s.items.map((item) => (
          <li
            key={item.text}
            className="flex items-center gap-3 border-b border-[#E2E6EA]/80 py-3 transition-colors last:border-0 hover:bg-[#F4F5F7]/60"
          >
            <span
              className="vs-icon-badge flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition duration-200"
              style={{
                borderColor: s.color,
                backgroundColor: filled ? s.color : "#FFFFFF",
                color: filled ? "#FFFFFF" : s.color,
              }}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={item.d} />
              </svg>
            </span>
            <span className="text-sm font-semibold text-[#1F2C3C]">{item.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Laptop({ side }: { side: keyof typeof SIDES }) {
  const seo = side === "seo";

  return (
    <svg viewBox="0 0 300 220" className="h-auto w-full" aria-hidden="true">
      {seo && (
        <g fill={SLATE} opacity=".75">
          {[
            [118, 68, -65],
            [142, 42, -20],
            [170, 46, 28],
            [190, 72, 68],
          ].map(([x, y, r]) => (
            <ellipse
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              rx="14"
              ry="34"
              transform={`rotate(${r} ${x} ${y})`}
            />
          ))}
        </g>
      )}
      <rect x="50" y="70" width="180" height="120" rx="9" fill={INK} />
      <rect x="57" y="77" width="166" height="106" rx="3" fill="#FFFFFF" />
      <path d="M26 190h228l-8 12H34z" fill="#B8C2CE" />
      <path d="M70 92h40" stroke={seo ? INK : RUST} strokeWidth="7" strokeLinecap="round" />
      <path d="M70 112h100M70 128h120M70 144h84M70 160h108" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />
      {seo ? (
        <g className="vs-float-seo">
          {[
            [236, 40],
            [252, 66],
            [268, 100],
          ].map(([x, h]) => (
            <rect key={x} x={x} y={190 - h} width="12" height={h} rx="2" fill={SLATE} />
          ))}
          <g className="vs-arrow">
            <path d="M228 132q34-18 48-66M262 70l15-6 3 16" fill="none" stroke={AMBER} strokeWidth="5" strokeLinecap="round" />
          </g>
          <path d="M62 180l-34 30" stroke={INK} strokeWidth="13" strokeLinecap="round" />
          <circle cx="94" cy="154" r="38" fill="#FDF0D5" stroke={INK} strokeWidth="7" />
          <text x="94" y="162" textAnchor="middle" fontSize="23" fontWeight="800" fill={INK}>
            SEO
          </text>
        </g>
      ) : (
        <g className="vs-float-ads">
          <rect x="70" y="100" width="26" height="14" rx="3" fill={RUST} />
          <text x="83" y="110" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FFFFFF">
            Ad
          </text>
          <circle className="vs-ring" cx="232" cy="138" r="34" fill="none" stroke={AMBER} strokeWidth="3" />
          <circle cx="232" cy="138" r="34" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="3" />
          <path d="M214 132l30-15v42l-30-11z" fill={RUST} />
          <path d="M218 148l5 15h9l-5-13z" fill={INK} />
          {[196, 185, 174].map((y) => (
            <g key={y}>
              <path d={`M236 ${y}v8c0 9 44 9 44 0v-8`} fill="#C98F25" />
              <ellipse cx="258" cy={y} rx="22" ry="7" fill={AMBER} />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

function Vs({ className }: { className: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#F2B544] font-extrabold text-[#1F2C3C] shadow-md ${className}`}
    >
      VS
    </span>
  );
}

export default function SEOvsAdsSection() {
  return (
    <section
      aria-labelledby="vs-heading"
      style={{ fontFamily: BODY_FONT }}
      className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
    >
      <style>{CSS}</style>
      <div className="mx-auto max-w-6xl">
        <header className="text-center">
          <h2
            id="vs-heading"
            style={{ fontFamily: HEADING_FONT }}
            className="flex flex-wrap items-center justify-center gap-3 text-3xl font-extrabold sm:gap-4 sm:text-5xl"
          >
            <span className="text-[#1F2C3C]">SEO</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1F2C3C] text-sm text-white sm:h-12 sm:w-12 sm:text-lg">
              VS
            </span>
            <span>
              <span className="text-[#C26445]">Google</span>{" "}
              <span className="text-[#1F2C3C]">Ads</span>
            </span>
          </h2>
          <p className="mt-3 text-sm font-bold text-[#1F2C3C] sm:text-lg">
            Which is better for long-term business growth?
          </p>
          <div aria-hidden="true" className="mt-3 flex justify-center gap-1">
            <span className="h-1 w-14 rounded bg-[#1F2C3C]" />
            <span className="h-1 w-14 rounded bg-[#F2B544]" />
          </div>
        </header>

        <div className="mt-10 grid items-center gap-8 md:grid-cols-2 lg:grid-cols-[240px_minmax(0,1fr)_240px] lg:gap-5">
          <div className="relative grid gap-8 p-2 sm:grid-cols-2 sm:gap-8 md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
            {(["seo", "ads"] as const).map((side) => (
              <div key={side} className="mx-auto w-full max-w-xs text-center">
                <Laptop side={side} />
                <p
                  className="mt-2 inline-block rounded-md px-6 py-2.5 text-sm font-bold text-white shadow-sm"
                  style={{ backgroundColor: SIDES[side].color }}
                >
                  {side === "seo" ? "Long-term growth" : "Immediate results"}
                </p>
              </div>
            ))}
            <span
              aria-hidden="true"
              className="absolute inset-y-4 left-1/2 hidden w-px bg-[#E2E6EA] sm:block"
            />
            <Vs className="absolute left-1/2 top-1/2 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 border-4 border-white !bg-[#1F2C3C] text-sm !text-white sm:inline-flex" />
          </div>
          <List side="seo" className="lg:col-start-1 lg:row-start-1" />
          <List side="ads" className="lg:col-start-3 lg:row-start-1" />
        </div>

        <div className="relative mx-auto mt-10 flex max-w-2xl items-center gap-4 overflow-hidden rounded-xl border border-[#E2E6EA] bg-white p-4 shadow-[0_8px_24px_-14px_rgba(31,44,60,0.18)]">
          <span className="vs-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#F2B544]/20 to-transparent" />
          <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1F2C3C]">
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke={AMBER}
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M9 18h6M10 21h4M8 14a6 6 0 118 0c-1 1-1 2-1 2H9s0-1-1-2z" />
            </svg>
          </span>
          <p className="relative text-sm font-semibold text-[#1F2C3C]">
            The best strategy? Use <span className="font-extrabold">SEO</span> for
            long-term growth and{" "}
            <span className="font-extrabold text-[#C26445]">Google Ads</span> for
            immediate results.
          </p>
        </div>
        <p
          style={{ fontFamily: HEADING_FONT }}
          className="mt-6 text-center text-lg font-extrabold text-[#1F2C3C]"
        >
          Axel<span className="text-[#C26445]">Tech</span>
        </p>
      </div>
    </section>
  );
}