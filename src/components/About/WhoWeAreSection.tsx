const shapes = [
  {
    id: "vision",
    title: "Our Vision",
    text: [
      "To be the digital partner ambitious businesses trust first.",
      "We see a future where every business, whatever its size, can stand out online, speak clearly to its customers and grow with confidence, without jargon or guesswork getting in the way.",
    ],
    from: "#D4785A",
    to: "#A9512F",
  },
  {
    id: "mission",
    title: "Our Mission",
    text: [
      "To turn good businesses into the obvious choice.",
      "We bring strategy, design, technology and marketing into one team, build websites and campaigns around real goals, explain every step in plain words and stay beside our clients long after launch.",
    ],
    from: "#62787F",
    to: "#1F2C3C",
  },
];

const BLOB = "M130 95C215 15 360 25 450 70C520 105 560 85 620 120C705 170 745 280 715 390C685 500 590 585 440 600C300 614 205 585 120 520C45 462 20 350 40 250C55 175 85 130 130 95Z";

export default function WhoWeAreSection() {
  return (
    <section id="who-we-are" aria-label="Our vision and mission" className="w-full overflow-hidden bg-white py-16 sm:py-20">
      <style>{`
        @keyframes who-morph { to { transform: rotate(4deg) scale(1.03); } }
        @keyframes who-drift { to { transform: translateY(-12px); } }
        .who-ring, .who-halo { transform-origin: center; animation: who-morph 7s ease-in-out infinite alternate; }
        .who-halo { animation-direction: alternate-reverse; }
        .who-dot { animation: who-drift 4s ease-in-out infinite alternate; }
        @media (prefers-reduced-motion: reduce) { .who-ring, .who-halo, .who-dot { animation: none; } }
      `}</style>

      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:px-12 xl:px-16">
        {shapes.map((s, i) => {
          const flip = i === 1 ? "translate(785 0) scale(-1 1)" : undefined;
          return (
            <article key={s.id} className="relative mx-auto flex min-h-[500px] w-full max-w-[640px] items-center justify-center px-10 py-20 text-center text-white sm:min-h-[520px] sm:px-20">
              <svg viewBox="30 15 725 595" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
                <defs>
                  <linearGradient id={`who-${s.id}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={s.from} />
                    <stop offset="100%" stopColor={s.to} />
                  </linearGradient>
                </defs>
                <g transform={flip}>
                  <path className="who-halo" d={BLOB} fill={s.from} opacity=".18" transform="translate(18 -14)" />
                  <path d={BLOB} fill={`url(#who-${s.id})`} />
                  <path className="who-ring" d={BLOB} fill="none" stroke="#F2B544" strokeWidth="2" strokeDasharray="6 12" opacity=".8" />
                  <circle className="who-dot" cx="672" cy="70" r="26" fill="#F2B544" />
                  <circle className="who-dot" cx="722" cy="128" r="10" fill={s.from} />
                  <circle className="who-dot" cx="62" cy="560" r="16" fill={s.from} />
                </g>
              </svg>
              <div className="relative max-w-sm">
                <h2 className="!text-3xl text-white" style={{ fontWeight: 600 }}>{s.title}</h2>
                <span aria-hidden="true" className="mx-auto mt-3 block h-1 w-12 rounded-full bg-[#F2B544]" />
                <p className="mt-4 text-lg leading-7 text-white" style={{ fontWeight: 500 }}>{s.text[0]}</p>
                <p className="mt-3 text-sm leading-6 text-white">{s.text[1]}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}