"use client";

import { useRef, useState } from "react";

const shapes = [
  {
    id: "vision",
    label: "Vision",
    quote:
      "To be the digital partner ambitious businesses trust first. We see a future where every business, whatever its size, can stand out online, speak clearly to its customers and grow with confidence, without jargon or guesswork getting in the way.",
    from: "var(--burnt-orange)",
    to: "var(--navy)",
    accent: "var(--amber)",
    blob: "M 136 96 C 238 14, 412 6, 548 56 C 674 102, 756 184, 744 306 C 734 402, 692 468, 622 528 C 522 612, 344 624, 212 586 C 98 552, 22 466, 36 346 C 48 242, 66 152, 136 96 Z",
    flip: false,
  },
  {
    id: "mission",
    label: "Mission",
    quote:
      "To turn good businesses into the obvious choice. We bring strategy, design, technology and marketing into one team, build websites and campaigns around real goals, explain every step in plain words and stay beside our clients long after launch.",
    from: "var(--slate)",
    to: "var(--navy)",
    accent: "var(--burnt-orange)",
    blob: "M 112 132 C 194 34, 356 8, 504 38 C 632 64, 748 134, 754 256 C 760 368, 704 452, 616 530 C 526 608, 396 626, 260 598 C 138 574, 38 504, 32 384 C 28 286, 56 198, 112 132 Z",
    flip: true,
  },
];

type ShapeItem = (typeof shapes)[number];

function BlobCard3D({ s, idx }: { s: ShapeItem; idx: number }) {
  const cardRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, hovering: false });
  const flip = s.flip ? "translate(785 0) scale(-1 1)" : undefined;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setTilt({
      x: (0.5 - py) * 16, // rotateX in degrees
      y: (px - 0.5) * 16, // rotateY in degrees
      hovering: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, hovering: false });
  };

  return (
    <div style={{ perspective: "1200px" }} className="w-full">
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="who-card-3d relative mx-auto flex min-h-[460px] w-full max-w-[640px] items-center justify-center px-10 py-16 text-center text-white sm:min-h-[500px] sm:px-20"
        style={{
          transformStyle: "preserve-3d",
          transform: tilt.hovering
            ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1.02, 1.02, 1.02)`
            : "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
          transition: tilt.hovering
            ? "transform 120ms ease-out"
            : "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {/* Back 3D shadow/depth plane */}
        <svg
          viewBox="30 15 725 595"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="who-blob-motion pointer-events-none absolute inset-0 h-full w-full overflow-visible opacity-25 blur-xl"
          style={{
            transform: "translateZ(-24px) translateY(20px) scale(0.95)",
            animation: `who-blob-drift 7.5s ease-in-out ${idx * 1.4}s infinite`,
          }}
        >
          <g transform={flip}>
            <path d={s.blob} fill="var(--navy-dark)" />
          </g>
        </svg>

        {/* Main gradient blob layer */}
        <svg
          viewBox="30 15 725 595"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="who-blob-motion pointer-events-none absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_22px_40px_rgba(31,44,60,0.2)]"
          style={{
            transform: "translateZ(20px)",
            animation: `who-blob-drift 7.5s ease-in-out ${idx * 1.4}s infinite`,
          }}
        >
          <defs>
            <linearGradient id={`who-${s.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={s.from} />
              <stop offset="100%" stopColor={s.to} />
            </linearGradient>
            {/* Subtle top-left specular highlight for 3D volume */}
            <radialGradient id={`who-light-${s.id}`} cx="30%" cy="22%" r="65%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g transform={flip}>
            <path d={s.blob} fill={`url(#who-${s.id})`} />
            <path d={s.blob} fill={`url(#who-light-${s.id})`} />
          </g>
        </svg>

        {/* Floating foreground text content in 3D space */}
        <div
          className="relative z-10 max-w-sm"
          style={{
            transform: "translateZ(65px)",
            transformStyle: "preserve-3d",
          }}
        >
          <span
            aria-hidden="true"
            className="mx-auto mb-5 block h-1 w-12 rounded-full shadow-[0_6px_14px_rgba(0,0,0,0.25)]"
            style={{
              backgroundColor: s.accent,
              transform: "translateZ(18px)",
            }}
          />
          <blockquote className="font-sans text-sm font-normal leading-7 text-white/95 drop-shadow-[0_2px_10px_rgba(22,34,48,0.25)] sm:text-base sm:leading-8">
            &ldquo;{s.quote}&rdquo;
          </blockquote>
          <p className="mt-5 font-heading text-xs font-semibold uppercase tracking-[0.18em] text-amber drop-shadow-[0_2px_8px_rgba(22,34,48,0.3)]">
            {s.label}
          </p>
        </div>
      </article>
    </div>
  );
}

export default function WhoWeAreSection() {
  return (
    <section
      id="who-we-are"
      aria-label="Our vision and mission"
      className="w-full overflow-hidden bg-background py-12 font-sans sm:py-16"
    >
      <style>{`
        @keyframes who-blob-drift {
          0%, 100% {
            transform: translate3d(0, 0, 20px) scale(1);
          }
          50% {
            transform: translate3d(0, -8px, 28px) scale(1.018);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .who-blob-motion,
          .who-card-3d {
            animation: none !important;
            transform: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:px-12 xl:px-16">
        {shapes.map((s, idx) => (
          <BlobCard3D key={s.id} s={s} idx={idx} />
        ))}
      </div>
    </section>
  );
}