const HEADING = "var(--font-manrope), Manrope, sans-serif";

const APPROACHES = [
  { lines: ["Native Mobile", "Apps"], color: "#1F2C3C", icon: "M7 3h10v18H7zM11 18h2M10 8h4M10 12h4" },
  { lines: ["Hybrid Mobile", "Apps"], color: "#C26445", icon: "M4 4h9v16H4zM8 17h1M16 8h5v9h-5zM13 12h3" },
  { lines: ["Progressive", "Web Apps"], color: "#F2B544", icon: "M3 5h18v14H3zM3 9h18M12 11v5M9.5 13.5L12 16l2.5-2.5" },
  { lines: ["Cross-Platform", "Apps"], color: "#455A65", icon: "M3 5h12v10H3zM11 10h10v10H11zM6 19h2" },
  { lines: ["Rapid Mobile", "Apps"], color: "#C26445", icon: "M13 2L5 13h6l-1 9 9-12h-6z" },
];

// Circle centres alternate high and low; each circle touches the next one.
const POINTS = [120, 310, 500, 690, 880].map((x, i) => ({ x, y: i % 2 ? 280 : 170 }));
const WAVE =
  "M25 225A110 110 0 1 1 215 225A110 110 0 1 0 405 225A110 110 0 1 1 595 225A110 110 0 1 0 785 225A110 110 0 1 1 975 225";

const CSS = `
@keyframes ap-dash { to { stroke-dashoffset: -36 } }
@keyframes ap-float { 50% { transform: translateY(-7px) } }
.ap-dash { animation: ap-dash 1.6s linear infinite }
.ap-float { animation: ap-float 5s ease-in-out infinite; transition: scale .3s; transform-box: fill-box; transform-origin: center }
.ap-item:hover .ap-float { scale: 1.08 }
@media (prefers-reduced-motion: reduce) { .ap-dash, .ap-float { animation: none } }
`;

function Diamond({ color, icon }: { color: string; icon: string }) {
  return (
    <>
      <rect x="-46" y="-46" width="92" height="92" rx="22" transform="rotate(45)" fill="#fff" style={{ filter: "drop-shadow(0 8px 12px rgba(31,44,60,.22))" }} />
      <rect x="-37" y="-37" width="74" height="74" rx="18" transform="rotate(45)" fill={color} opacity=".16" />
      <path d={icon} transform="translate(-22 -22) scale(1.83)" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

export default function AppApproachesSection() {
  return (
    <section aria-labelledby="approaches-heading" className="w-full bg-[#F4F6F8] pb-10 pt-8 text-[#1F2C3C] sm:pb-14">
      <style>{CSS}</style>
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <h2 id="approaches-heading" style={{ fontFamily: HEADING }} className="text-center text-xl leading-snug sm:text-2xl">
          <span className="block font-normal text-[#455A65]">Approaches to</span>
          <span className="block font-semibold">Mobile App Development</span>
        </h2>

        {/* Wave layout for tablet and desktop */}
        <svg viewBox="0 0 1000 410" className="mt-8 hidden h-auto w-full md:block" aria-hidden="true">
          <path className="ap-dash" d={WAVE} fill="none" stroke="#C26445" strokeWidth="1.5" strokeDasharray="10 8" strokeLinecap="round" />
          {APPROACHES.map((a, i) => {
            const { x, y } = POINTS[i];
            const labelY = i % 2 ? 108 : 330;
            return (
              <g key={a.lines[0]} className="ap-item">
                <g transform={`translate(${x} ${y})`}>
                  <g className="ap-float" style={{ animationDelay: `${i * -1}s` }}>
                    <Diamond color={a.color} icon={a.icon} />
                  </g>
                </g>
                <text textAnchor="middle" fill="#1F2C3C" fontSize="16" fontWeight="600" style={{ fontFamily: HEADING }}>
                  <tspan x={x} y={labelY}>{a.lines[0]}</tspan>
                  <tspan x={x} y={labelY + 23}>{a.lines[1]}</tspan>
                </text>
              </g>
            );
          })}
        </svg>

        {/* Screen readers and mobile */}
        <ul className="mx-auto mt-8 max-w-sm space-y-4 md:sr-only">
          {APPROACHES.map((a, i) => (
            <li key={a.lines[0]} className={`flex items-center gap-4 ${i % 2 ? "flex-row-reverse text-right" : ""}`}>
              <svg viewBox="-70 -70 140 140" className="size-20 shrink-0" aria-hidden="true">
                <Diamond color={a.color} icon={a.icon} />
              </svg>
              <span style={{ fontFamily: HEADING, color: "#1F2C3C" }} className="flex-1 text-sm font-semibold">
                {a.lines.join(" ")}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}