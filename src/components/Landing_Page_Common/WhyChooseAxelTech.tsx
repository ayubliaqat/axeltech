const HEADING = "var(--font-manrope), Manrope, sans-serif";

const ICONS = {
  diamond: "M6 4h12l4 5-10 11L2 9zM2 9h20M9 9l3 11 3-11-3-5z",
  clock: "M12 8v5l3 2M9 2h6M12 5a8 8 0 1 0 0 16 8 8 0 0 0 0-16z",
  tap: "M9 12V5a2 2 0 0 1 4 0v6l5 1.5a2 2 0 0 1 1.4 2.3L18.5 21H11l-5-6a1.8 1.8 0 0 1 3-2z",
  heart: "M12 20S3 14.5 3 8.8A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 9 1.8C21 14.5 12 20 12 20z",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
  chart: "M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-7",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5",
};

export type WhyPoint = { title: string; text: string; icon: keyof typeof ICONS };

export type WhyChooseProps = {
  /** Small paragraph inside the large circle */
  description: string;
  /** Exactly four points, listed top to bottom */
  points: [WhyPoint, WhyPoint, WhyPoint, WhyPoint];
  /** Text inside the coloured circle */
  title?: string;
  brand?: string;
};

// Positions on a 1000 x 500 canvas, matching the order of the points
const SPOTS = [
  { x: 455, y: 52, color: "#C26445", iconColor: "#FFFFFF" },
  { x: 550, y: 170, color: "#F2B544", iconColor: "#1F2C3C" },
  { x: 550, y: 330, color: "#455A65", iconColor: "#FFFFFF" },
  { x: 455, y: 448, color: "#1F2C3C", iconColor: "#FFFFFF" },
];

const left = (x: number) => `${x / 10}%`;
const top = (y: number) => `${y / 5}%`;

function Icon({ name, color }: { name: keyof typeof ICONS; color: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

export default function WhyChooseAxelTech({
  description,
  points,
  title = "Why choose",
  brand = "AxelTech",
}: WhyChooseProps) {
  const heading = (
    <h2 style={{ fontFamily: HEADING }} className="text-center leading-tight text-white">
      <span className="block text-lg font-semibold uppercase">{title}</span>
      <span className="block text-2xl font-normal">{brand}</span>
    </h2>
  );

  return (
    <section className="w-full bg-white py-10 text-[#1F2C3C] sm:py-14">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Desktop: arc layout */}
        <div className="relative hidden aspect-[2/1] w-full lg:block">
          <div
            className="absolute aspect-square w-[47%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#F4F6F8] to-[#DCE3EA] shadow-[0_24px_50px_-24px_rgba(31,44,60,0.45)]"
            style={{ left: left(330), top: top(250) }}
          />
          <div
            className="absolute flex aspect-square w-[24%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#C26445] to-[#1F2C3C] shadow-[0_22px_40px_-14px_rgba(31,44,60,0.6)]"
            style={{ left: left(130), top: top(250) }}
          >
            {heading}
          </div>
          <p
            className="absolute w-[20%] -translate-y-1/2 text-[13px] leading-relaxed text-[#455A65]"
            style={{ left: left(275), top: top(250) }}
          >
            {description}
          </p>

          <svg viewBox="0 0 1000 500" className="absolute inset-0 size-full" aria-hidden="true">
            {SPOTS.map((s) => (
              <path key={s.y} d={`M${s.x + 48} ${s.y}H${s.x + 130}`} stroke="#DCE3EA" strokeWidth="1.5" />
            ))}
          </svg>

          <ul>
            {points.map((point, i) => {
              const s = SPOTS[i];
              return (
                <li key={point.title}>
                  <span
                    className="absolute flex aspect-square w-[7.6%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-[0_12px_22px_-8px_rgba(31,44,60,0.5)] transition duration-300 hover:scale-110"
                    style={{ left: left(s.x), top: top(s.y), backgroundColor: s.color }}
                  >
                    <Icon name={point.icon} color={s.iconColor} />
                  </span>
                  <div className="absolute w-[28%] -translate-y-1/2" style={{ left: left(s.x + 145), top: top(s.y) }}>
                    <h3 style={{ fontFamily: HEADING }} className="text-sm font-semibold">{point.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#455A65]">{point.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Mobile and tablet: stacked */}
        <div className="lg:hidden">
          <div className="mx-auto flex size-44 items-center justify-center rounded-full bg-gradient-to-br from-[#C26445] to-[#1F2C3C] shadow-xl">
            {heading}
          </div>
          <p className="mx-auto mt-5 max-w-md text-center text-sm leading-relaxed text-[#455A65]">{description}</p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {points.map((point, i) => (
              <li key={point.title} className="flex gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: SPOTS[i].color }}>
                  <Icon name={point.icon} color={SPOTS[i].iconColor} />
                </span>
                <div>
                  <h3 style={{ fontFamily: HEADING }} className="text-sm font-semibold">{point.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#455A65]">{point.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}