const shapes = [
  {
    id: "vision",
    label: "Vision",
    quote:
      "To be the digital partner ambitious businesses trust first. We see a future where every business, whatever its size, can stand out online, speak clearly to its customers and grow with confidence, without jargon or guesswork getting in the way.",
    from: "#C26445",
    to: "#1F2C3C",
    accent: "#F2B544",
    flip: false,
  },
  {
    id: "mission",
    label: "Mission",
    quote:
      "To turn good businesses into the obvious choice. We bring strategy, design, technology and marketing into one team, build websites and campaigns around real goals, explain every step in plain words and stay beside our clients long after launch.",
    from: "#455A65",
    to: "#1F2C3C",
    accent: "#C26445",
    flip: true,
  },
];

const BLOB =
  "M130 95C215 15 360 25 450 70C520 105 560 85 620 120C705 170 745 280 715 390C685 500 590 585 440 600C300 614 205 585 120 520C45 462 20 350 40 250C55 175 85 130 130 95Z";

export default function WhoWeAreSection() {
  return (
    <section
      id="who-we-are"
      aria-label="Our vision and mission"
      className="w-full overflow-hidden bg-white py-16 sm:py-20"
    >
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:px-12 xl:px-16">
        {shapes.map((s) => {
          const flip = s.flip ? "translate(785 0) scale(-1 1)" : undefined;

          return (
            <article
              key={s.id}
              className="relative mx-auto flex min-h-[460px] w-full max-w-[640px] items-center justify-center px-10 py-16 text-center text-white sm:min-h-[500px] sm:px-20"
            >
              <svg
                viewBox="30 15 725 595"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_18px_36px_rgba(31,44,60,0.16)]"
              >
                <defs>
                  <linearGradient
                    id={`who-${s.id}`}
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0%" stopColor={s.from} />
                    <stop offset="100%" stopColor={s.to} />
                  </linearGradient>
                </defs>

                <g transform={flip}>
                  <path d={BLOB} fill={`url(#who-${s.id})`} />
                </g>
              </svg>

              <div className="relative z-10 max-w-sm">
                <span
                  aria-hidden="true"
                  className="mx-auto mb-4 block h-1 w-12 rounded-full"
                  style={{ backgroundColor: s.accent }}
                />
                <blockquote className="text-sm font-normal leading-7 text-white/95 sm:text-base sm:leading-8">
                  &ldquo;{s.quote}&rdquo;
                </blockquote>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F2B544]">
                  {s.label}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}