"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

// bar heights in %, rising like the reference with a dip at the end
const BARS = [
  5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 20, 23, 27, 31, 36, 42, 50, 61, 74, 91, 100, 70,
];

export type CtaAction = {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
};

const DEFAULT_ACTIONS: CtaAction[] = [
  { label: "Book a meeting", href: "#contact", variant: "primary" },
  { label: "Contact us", href: "/contact-us", variant: "secondary" },
];

type FinalCTAProps = {
  id?: string;
  title?: string;
  description?: string;
  /** Pass 1, 2, or more actions; defaults to Book a meeting + Contact us. Pass [] to hide buttons. */
  actions?: CtaAction[];
  bars?: number[];
  className?: string;
};

function ActionButton({ action }: { action: CtaAction }) {
  const variant = action.variant ?? "primary";
  const isExternalOrHash =
    action.href.startsWith("#") ||
    action.href.startsWith("http") ||
    action.href.startsWith("mailto:") ||
    action.href.startsWith("tel:");

  const className =
    variant === "secondary"
      ? "inline-flex w-full items-center justify-center rounded-2xl border-2 border-navy bg-white px-8 py-4 font-heading text-sm font-semibold text-navy shadow-[0_8px_20px_rgba(31,44,60,0.06)] transition hover:-translate-y-0.5 hover:bg-navy hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burnt-orange sm:w-auto"
      : "inline-flex w-full items-center justify-center rounded-2xl bg-burnt-orange px-8 py-4 font-heading text-sm font-semibold text-white shadow-[0_12px_28px_rgba(194,100,69,0.28)] transition hover:-translate-y-0.5 hover:bg-burnt-orange-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:w-auto";

  if (isExternalOrHash) {
    return (
      <a href={action.href} className={className}>
        {action.label}
      </a>
    );
  }

  return (
    <Link href={action.href} className={className}>
      {action.label}
    </Link>
  );
}

export default function FinalCTA({
  id = "final-cta",
  title = "Let's grow together",
  description = "Tell us where you want your business to go. We'll help you get more traffic, leads and sales.",
  actions = DEFAULT_ACTIONS,
  bars = BARS,
  className = "",
}: FinalCTAProps) {
  const headingId = useId();
  const ref = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0, hovering: false });

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      const f = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(f);
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setTilt({
      x: (0.5 - py) * 5,
      y: (px - 0.5) * 6,
      hovering: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, hovering: false });
  };

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={headingId}
      className={`relative isolate w-full overflow-hidden bg-background py-8 font-sans text-navy sm:py-10 lg:py-12 ${className}`}
    >
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .cta-card-3d,
          .cta-layer-3d {
            transform: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div
        style={{ perspective: "1400px" }}
        className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16"
      >
        {/* Raised 3D white surface */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="cta-card-3d relative isolate overflow-hidden rounded-3xl border border-slate/15 bg-white px-6 pt-10 shadow-[0_24px_64px_rgba(31,44,60,0.1)] sm:px-10 sm:pt-12 lg:px-12 lg:pt-14"
          style={{
            transformStyle: "preserve-3d",
            transform: tilt.hovering
              ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1.008, 1.008, 1.008)`
              : "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
            transition: tilt.hovering
              ? "transform 140ms ease-out"
              : "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-white via-surface-secondary to-amber/20"
          />

          <div
            className="grid items-stretch gap-10 lg:grid-cols-12"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Copy + Actions lifted in 3D */}
            <div
              className="cta-layer-3d flex flex-col justify-center pb-2 lg:col-span-7 lg:pb-14"
              style={{
                transform: "translateZ(40px)",
                transformStyle: "preserve-3d",
              }}
            >
              <h2
                id={headingId}
                className="font-heading text-3xl font-semibold leading-tight tracking-[-0.045em] text-navy sm:text-4xl xl:text-5xl"
              >
                {title}
              </h2>
              <p className="mt-4 max-w-md text-base leading-7 text-slate">
                {description}
              </p>
              {actions.length > 0 && (
                <div
                  className="cta-layer-3d mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
                  style={{ transform: "translateZ(14px)" }}
                >
                  {actions.map((action) => (
                    <ActionButton key={`${action.label}-${action.href}`} action={action} />
                  ))}
                </div>
              )}
            </div>

            {/* 3D Rising Growth Bars */}
            <div
              aria-hidden="true"
              className="cta-layer-3d flex h-48 items-end gap-1 sm:h-60 sm:gap-1.5 lg:col-span-5 lg:h-full lg:min-h-80"
              style={{ transform: "translateZ(28px)" }}
            >
              {bars.map((h, i) => (
                <div key={i} className="group flex h-full flex-1 items-end">
                  <span
                    className={`block w-full origin-bottom rounded-t-md bg-gradient-to-t from-navy via-burnt-orange to-amber shadow-[0_-4px_12px_rgba(194,100,69,0.16)] transition-all duration-700 ease-out group-hover:brightness-110 motion-reduce:scale-y-100 motion-reduce:transition-none ${
                      inView ? "scale-y-100" : "scale-y-0"
                    }`}
                    style={{
                      height: `${h}%`,
                      transitionDelay: inView ? `${i * 0.04}s` : "0s",
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}