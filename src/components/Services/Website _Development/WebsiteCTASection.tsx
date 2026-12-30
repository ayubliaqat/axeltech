import Link from "next/link";

const CSS = `
@keyframes wc-float{50%{transform:translateY(-10px)}}
@keyframes wc-grow{0%,100%{transform:scaleY(.72)}50%{transform:scaleY(1)}}
@keyframes wc-slide{to{transform:translateY(-50%)}}
@keyframes wc-dash{to{stroke-dashoffset:-20}}
@keyframes wc-knob{50%{transform:translateX(96px)}}
.wc-float{animation:wc-float 6s ease-in-out infinite}
.wc-grow{transform-box:fill-box;transform-origin:bottom;animation:wc-grow 4s ease-in-out infinite}
.wc-slide{animation:wc-slide 18s linear infinite}
.wc-dash{stroke-dasharray:5 5;animation:wc-dash 1.2s linear infinite}
.wc-knob{animation:wc-knob 5s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.wc-float,.wc-grow,.wc-slide,.wc-dash,.wc-knob{animation:none}}
`;

const INK = "#1F2C3C";
const SLATE = "#455A65";
const AMBER = "#F2B544";
const RUST = "#C26445";

function Estimator() {
  return (
    <svg viewBox="0 0 440 280" className="h-auto w-full overflow-visible" aria-hidden="true">
      <defs>
        <filter id="wc-shadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#0F172A" floodOpacity="0.24" />
        </filter>
      </defs>

      {/* Dashed orbit guides */}
      <path
        className="wc-dash"
        d="M62 204C22 154 44 74 106 68M338 92c54 4 72 56 44 104"
        fill="none"
        stroke={AMBER}
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Main estimator sheet */}
      <g filter="url(#wc-shadow)">
        <rect x="110" y="18" width="220" height="244" rx="18" fill="#FFFFFF" />
      </g>

      {/* Header block */}
      <rect x="128" y="34" width="184" height="60" rx="11" fill={INK} />
      <rect x="142" y="48" width="68" height="7" rx="3.5" fill="#FFFFFF" opacity=".35" />
      <rect x="142" y="65" width="118" height="16" rx="8" fill={AMBER} />

      {/* Aligned sliders */}
      {[
        { y: 122, color: RUST, delay: "0s" },
        { y: 149, color: SLATE, delay: "-1.7s" },
        { y: 176, color: AMBER, delay: "-3.2s" },
      ].map(({ y, color, delay }) => (
        <g key={y}>
          <rect x="134" y={y - 3} width="172" height="6" rx="3" fill="#E2E8F0" />
          <rect x="134" y={y - 3} width="76" height="6" rx="3" fill={color} opacity=".35" />
          <g className="wc-knob" style={{ animationDelay: delay }}>
            <circle cx="164" cy={y} r="9.5" fill={color} stroke="#FFFFFF" strokeWidth="3" />
          </g>
        </g>
      ))}

      {/* Baseline + animated bars */}
      <line x1="134" y1="242" x2="306" y2="242" stroke="#E2E8F0" strokeWidth="2" />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const h = 16 + i * 6;
        return (
          <rect
            key={i}
            className="wc-grow"
            style={{ animationDelay: `${i * -0.5}s` }}
            x={136 + i * 29}
            y={241 - h}
            width="18"
            height={h}
            rx="4"
            fill={i === 5 ? RUST : SLATE}
            opacity={i === 5 ? 1 : 0.28 + i * 0.12}
          />
        );
      })}

      {/* Floating coin stack */}
      <g className="wc-float" filter="url(#wc-shadow)">
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(66 ${234 - i * 14})`}>
            <path d="M-32 0v8c0 14 64 14 64 0V0" fill="#C98F25" />
            <ellipse rx="32" ry="10.5" fill={AMBER} />
            <ellipse rx="23" ry="6.5" fill="none" stroke="#FFFBEB" strokeOpacity=".45" strokeWidth="1.5" />
          </g>
        ))}
      </g>

      {/* Floating confirmation badge */}
      <g className="wc-float" style={{ animationDelay: "-3s" }} filter="url(#wc-shadow)">
        <circle cx="378" cy="220" r="32" fill={RUST} />
        <path
          d="M364 220l9.5 9.5 19-19.5"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/* Tiny website layouts used in the inspiration wall */
function Thumb({ v }: { v: number }) {
  const dark = v % 3 === 1;
  const accent = [RUST, AMBER, SLATE][v % 3];
  return (
    <svg viewBox="0 0 120 90" className="h-auto w-full rounded-lg shadow-md" aria-hidden="true">
      <rect width="120" height="90" fill={dark ? INK : "#FFFFFF"} />
      <circle cx="12" cy="11" r="3.5" fill={accent} />
      <path d="M72 11h9M86 11h9M100 11h9" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
      {v % 2 === 0 ? (
        <>
          <path d="M10 30h46M10 39h34" stroke={dark ? "#FFFFFF" : INK} strokeWidth="4.5" strokeLinecap="round" />
          <rect x="10" y="47" width="26" height="9" rx="4.5" fill={accent} />
          <rect x="66" y="23" width="44" height="34" rx="5" fill={accent} opacity=".88" />
        </>
      ) : (
        <>
          <rect x="10" y="21" width="100" height="36" rx="5" fill={accent} />
          <path d="M34 35h52M44 45h32" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" />
        </>
      )}
      {[10, 45, 80].map((x) => (
        <rect key={x} x={x} y="65" width="30" height="17" rx="4" fill="#CBD5E1" opacity={dark ? 0.3 : 0.72} />
      ))}
    </svg>
  );
}

function Wall() {
  return (
    <div
      className="relative grid h-full grid-cols-3 gap-3 overflow-hidden rounded-2xl"
      style={{
        maskImage: "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
        WebkitMaskImage: "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
      }}
      aria-hidden="true"
    >
      {[
        [0, 1, 2],
        [3, 4, 5],
        [2, 0, 1],
      ].map((column, c) => (
        <div
          key={c}
          className="wc-slide h-max"
          style={{ animationDirection: c === 1 ? "reverse" : "normal" }}
        >
          {[...column, ...column].map((v, i) => (
            <div key={i} className="pb-3">
              <Thumb v={v} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

const button =
  "inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto";

export default function WebsiteCTASection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="overflow-hidden bg-[#1F2C3C] px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <style>{CSS}</style>
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <h2 id="cta-heading" className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            Plan your website before you build it
          </h2>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Work out what it may cost, then find a design style you love.
          </p>
        </header>

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-2">
          <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-[#455A65]/45 p-5 text-center sm:p-8">
            <div className="flex h-64 items-center justify-center sm:h-72">
              <div className="w-full max-w-md">
                <Estimator />
              </div>
            </div>
            <h3 className="mt-6 text-xl font-bold text-white">What will your website cost?</h3>
            <p className="mt-2 text-sm text-slate-300">
              Choose your pages and features to get an estimate.
            </p>
            <div className="mt-auto pt-5">
              <Link href="/" className={`${button} bg-[#F2B544] text-[#1F2C3C]`}>
                Estimate your website cost
              </Link>
            </div>
          </article>

          <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-[#455A65]/45 p-5 text-center sm:p-8">
            <div className="h-64 sm:h-72">
              <Wall />
            </div>
            <h3 className="mt-6 text-xl font-bold text-white">Not sure how it should look?</h3>
            <p className="mt-2 text-sm text-slate-300">
              Browse layouts and colour ideas for your business.
            </p>
            <div className="mt-auto pt-5">
              <Link href="/" className={`${button} bg-[#C26445] text-white`}>
                Get website design inspiration
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}