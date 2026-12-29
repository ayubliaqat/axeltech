import Link from "next/link";

const CSS = `
@keyframes wc-float{50%{transform:translateY(-12px)}}
@keyframes wc-grow{0%,100%{transform:scaleY(.7)}50%{transform:scaleY(1)}}
@keyframes wc-slide{to{transform:translateY(-50%)}}
@keyframes wc-dash{to{stroke-dashoffset:-20}}
@keyframes wc-knob{50%{transform:translateX(70px)}}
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
    <svg viewBox="0 0 440 280" className="h-auto w-full" aria-hidden="true">
      <path className="wc-dash" d="M70 215C20 160 40 70 112 66M330 90c60 0 80 60 48 112" fill="none" stroke={AMBER} strokeWidth="2" />
      <rect x="112" y="18" width="218" height="246" rx="18" fill="#fff" />
      <rect x="130" y="36" width="182" height="62" rx="10" fill={INK} />
      <rect x="144" y="50" width="62" height="7" rx="3.500" fill="#fff" opacity=".4" />
      <rect x="144" y="68" width="112" height="16" rx="8" fill={AMBER} />
      {[[124, RUST, "0s"], [152, SLATE, "-1.7s"], [180, AMBER, "-3.2s"]].map(([y, c, d]) => (
        <g key={String(y)}>
          <rect x="134" y={Number(y) - 3} width="174" height="6" rx="3" fill="#E2E8F0" />
          <circle className="wc-knob" style={{ animationDelay: String(d) }} cx="168" cy={Number(y)} r="10" fill={String(c)} stroke="#fff" strokeWidth="3" />
        </g>
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} className="wc-grow" style={{ animationDelay: `${i * -0.5}s` }} x={136 + i * 30} y={242 - (16 + i * 6)} width="18" height={16 + i * 6} rx="4" fill={i === 5 ? RUST : SLATE} opacity={i === 5 ? 1 : 0.25 + i * 0.12} />
      ))}
      <g className="wc-float">
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(66 ${236 - i * 15})`}>
            <path d="M-34 0v9c0 15 68 15 68 0V0" fill="#C98F25" />
            <ellipse rx="34" ry="11" fill={AMBER} />
          </g>
        ))}
      </g>
      <g className="wc-float" style={{ animationDelay: "-3s" }}>
        <circle cx="378" cy="222" r="34" fill={RUST} />
        <path d="M363 222l10 10 20-21" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/* Tiny website layouts used in the inspiration wall */
function Thumb({ v }: { v: number }) {
  const dark = v % 3 === 1;
  const accent = [RUST, AMBER, SLATE][v % 3];
  return (
    <svg viewBox="0 0 120 90" className="h-auto w-full rounded-lg shadow-lg" aria-hidden="true">
      <rect width="120" height="90" fill={dark ? INK : "#fff"} />
      <circle cx="11" cy="10" r="4" fill={accent} />
      <path d="M70 10h10M86 10h10M102 10h10" stroke="#94A3B8" strokeWidth="2.500" />
      {v % 2 === 0 ? (
        <>
          <path d="M8 28h48M8 37h36" stroke={dark ? "#fff" : INK} strokeWidth="5" />
          <rect x="8" y="46" width="24" height="9" rx="4.500" fill={accent} />
          <rect x="66" y="22" width="46" height="36" rx="5" fill={accent} opacity=".85" />
        </>
      ) : (
        <>
          <rect x="8" y="20" width="104" height="38" rx="5" fill={accent} />
          <path d="M34 34h52M44 44h32" stroke="#fff" strokeWidth="4" />
        </>
      )}
      {[8, 44, 80].map((x) => <rect key={x} x={x} y="65" width="32" height="18" rx="4" fill="#CBD5E1" opacity={dark ? 0.35 : 0.7} />)}
    </svg>
  );
}

function Wall() {
  return (
    <div className="relative grid h-full grid-cols-3 gap-3 overflow-hidden" aria-hidden="true">
      {[[0, 1, 2], [3, 4, 5], [2, 0, 1]].map((column, c) => (
        <div key={c} className="wc-slide h-max" style={{ animationDirection: c === 1 ? "reverse" : "normal" }}>
          {[...column, ...column].map((v, i) => (
            <div key={i} className="pb-3"><Thumb v={v} /></div>
          ))}
        </div>
      ))}
    </div>
  );
}

const button = "mt-5 inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto";

export default function WebsiteCTASection() {
  return (
    <section aria-labelledby="cta-heading" className="overflow-hidden bg-[#1F2C3C] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <style>{CSS}</style>
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <h2 id="cta-heading" className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">Plan your website before you build it</h2>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">Work out what it may cost, then find a design style you love.</p>
        </header>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <article className="flex flex-col rounded-3xl bg-[#455A65]/45 p-5 text-center sm:p-8">
            <div className="flex h-64 items-center justify-center sm:h-72">
              <div className="w-full max-w-md"><Estimator /></div>
            </div>
            <h3 className="mt-6 text-xl font-bold text-white">What will your website cost?</h3>
            <p className="mt-2 text-sm text-slate-300">Choose your pages and features to get an estimate.</p>
            <div>
              <Link href="/" className={`${button} bg-[#F2B544] text-[#1F2C3C]`}>Estimate your website cost</Link>
            </div>
          </article>

          <article className="flex flex-col rounded-3xl bg-[#455A65]/45 p-5 text-center sm:p-8">
            <div className="h-64 sm:h-72"><Wall /></div>
            <h3 className="mt-6 text-xl font-bold text-white">Not sure how it should look?</h3>
            <p className="mt-2 text-sm text-slate-300">Browse layouts and colour ideas for your business.</p>
            <div>
              <Link href="/" className={`${button} bg-[#C26445] text-white`}>Get website design inspiration</Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}