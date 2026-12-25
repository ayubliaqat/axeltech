"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

const SANS = "var(--font-inter), Inter, sans-serif";
const HEADING_FONT = "var(--font-manrope), Manrope, sans-serif";

// bar heights in %, rising like the reference with a dip at the end
const BARS = [5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 20, 23, 27, 31, 36, 42, 50, 61, 74, 91, 100, 70];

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
      ? "inline-flex w-full items-center justify-center rounded-2xl border-2 border-[#1F2C3C] bg-[#FFFFFF] px-8 py-4 text-sm font-semibold text-[#1F2C3C] transition hover:-translate-y-0.5 hover:bg-[#1F2C3C] hover:text-[#FFFFFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C26445] sm:w-auto"
      : "inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-br from-[#455A65] to-[#1F2C3C] px-8 py-4 text-sm font-semibold text-[#FFFFFF] transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C26445] sm:w-auto";

  if (isExternalOrHash) {
    return (
      <a href={action.href} style={{ fontFamily: HEADING_FONT }} className={className}>
        {action.label}
      </a>
    );
  }

  return (
    <Link href={action.href} style={{ fontFamily: HEADING_FONT }} className={className}>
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
  const [inView, setInView] = useState(false);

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

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={headingId}
      style={{ fontFamily: SANS }}
      className={`relative isolate w-full overflow-hidden py-10 text-[#1F2C3C] sm:py-14 lg:py-16 ${className}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Raised white surface */}
        <div className="relative isolate overflow-hidden rounded-3xl border border-[#455A65]/15 bg-[#FFFFFF] px-6 pt-10 shadow-[0_22px_60px_rgba(31,44,60,.09)] sm:px-10 sm:pt-12 lg:px-12 lg:pt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-[#FFFFFF] via-[#F7F8FA] to-[#F2B544]/20"
          />

          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center pb-2 lg:col-span-7 lg:pb-14">
              <h2
                id={headingId}
                style={{ fontFamily: HEADING_FONT }}
                className="text-4xl font-semibold leading-tight tracking-[-0.045em] text-[#1F2C3C] sm:text-5xl xl:text-6xl"
              >
                {title}
              </h2>
              <p className="mt-4 max-w-md text-base leading-7 text-[#455A65]">
                {description}
              </p>
              {actions.length > 0 && (
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  {actions.map((action) => (
                    <ActionButton key={`${action.label}-${action.href}`} action={action} />
                  ))}
                </div>
              )}
            </div>

            <div
              aria-hidden="true"
              className="flex h-48 items-end gap-1 sm:h-60 sm:gap-1.5 lg:col-span-5 lg:h-full lg:min-h-80"
            >
              {bars.map((h, i) => (
                <div key={i} className="flex h-full flex-1 items-end">
                  <span
                    className={`block w-full origin-bottom rounded-t-md bg-gradient-to-t from-[#1F2C3C] via-[#C26445] to-[#F2B544] transition-transform duration-700 ease-out motion-reduce:scale-y-100 motion-reduce:transition-none ${inView ? "scale-y-100" : "scale-y-0"}`}
                    style={{ height: `${h}%`, transitionDelay: `${i * 0.04}s` }}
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