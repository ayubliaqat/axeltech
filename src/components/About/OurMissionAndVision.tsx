const shapes = [
  {
    id: "vision",
    label: "Vision",
    quote:
      "To be the digital partner ambitious businesses trust first. We see a future where every business, whatever its size, can stand out online, speak clearly to its customers and grow with confidence, without jargon or guesswork getting in the way.",
    from: "#C26445",
    to: "#1F2C3C",
    accent: "#F2B544",
    blob: "M 136 96 C 238 14, 412 6, 548 56 C 674 102, 756 184, 744 306 C 734 402, 692 468, 622 528 C 522 612, 344 624, 212 586 C 98 552, 22 466, 36 346 C 48 242, 66 152, 136 96 Z",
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
    blob: "M 112 132 C 194 34, 356 8, 504 38 C 632 64, 748 134, 754 256 C 760 368, 704 452, 616 530 C 526 608, 396 626, 260 598 C 138 574, 38 504, 32 384 C 28 286, 56 198, 112 132 Z",
    flip: true,
  },
];

export default function WhoWeAreSection() {
  return (
    <section
      id="who-we-are"
      aria-label="Our vision and mission"
      className="w-full overflow-hidden bg-[#FFFFFF] py-12 font-[family-name:var(--font-inter)] sm:py-16"
    >
      <style>{`
        @keyframes who-blob-drift {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(0, -6px, 0) scale(1.015); }
        }
        @media (prefers-reduced-motion: reduce) {
          .who-blob-motion { animation: none !important; }
        }
      `}</style>

      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:px-12 xl:px-16">
        {shapes.map((s, idx) => {
          const flip = s.flip ? "translate(785 0) scale(-1 1)" : undefined;

          return (
            <article
              key={s.id}
              className="relative mx-auto flex min-h-[460px] w-full max-w-[640px] items-center justify-center px-10 py-16 text-center text-[#FFFFFF] sm:min-h-[500px] sm:px-20"
            >
              <svg
                viewBox="30 15 725 595"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="who-blob-motion pointer-events-none absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_18px_36px_rgba(31,44,60,0.16)]"
                style={{
                  animation: `who-blob-drift 7.5s ease-in-out ${idx * 1.4}s infinite`,
                }}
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
                  <path d={s.blob} fill={`url(#who-${s.id})`} />
                </g>
              </svg>

              <div className="relative z-10 max-w-sm">
                <span
                  aria-hidden="true"
                  className="mx-auto mb-4 block h-1 w-12 rounded-full"
                  style={{ backgroundColor: s.accent }}
                />
                <blockquote className="font-[family-name:var(--font-inter)] text-sm font-normal leading-7 text-white/95 sm:text-base sm:leading-8">
                  &ldquo;{s.quote}&rdquo;
                </blockquote>
                <p className="mt-4 font-[family-name:var(--font-manrope)] text-xs font-semibold uppercase tracking-[0.18em] text-[#F2B544]">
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