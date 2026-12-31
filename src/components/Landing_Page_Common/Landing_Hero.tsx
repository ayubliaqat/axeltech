
import Link from "next/link";
import type { CSSProperties } from "react";
import { useId } from "react";

type Props = {
  title: string;
  description?: string;
  /** Shown by default; pass buttonLabel="" to hide it */
  buttonLabel?: string;
  href?: string;
  /** "h1" at the top of a page, "h2" lower down */
  as?: "h1" | "h2";
};

const THEME_VARS = {
  "--burnt-orange": "#C26445",
  "--amber": "#F2B544",
  "--background": "#FFFFFF",
  "--foreground": "#1F2C3C",
} as CSSProperties;

export default function PageBanner({
  title,
  description,
  buttonLabel = "Book a meeting",
  href = "/contact-us",
  as: Heading = "h1",
}: Props) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      style={THEME_VARS}
className="relative isolate flex min-h-[460px] w-full items-center justify-center overflow-hidden bg-navy px-6 py-20 text-center text-[var(--background)] sm:min-h-[480px] sm:bg-gradient-to-br sm:from-[var(--foreground)] sm:via-[#2B424F] sm:to-navy-dark sm:px-8 sm:py-24"
    >
      <style>{`
        @keyframes cb-float {
          50% { transform: translateY(-8px); }
        }

        .cb-float {
          animation: cb-float 6s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .cb-float {
            animation: none;
          }
        }
      `}</style>

      {/* Decorative wave artwork */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 400"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden h-full w-56 sm:block lg:w-[360px]"
      >
        <defs>
          <linearGradient id="cb-back" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--burnt-orange)" />
            <stop offset="100%" stopColor="#9E4D3D" />
          </linearGradient>

          <linearGradient id="cb-front" x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0%" stopColor="var(--amber)" />
            <stop offset="55%" stopColor="#D98243" />
            <stop offset="100%" stopColor="var(--burnt-orange)" />
          </linearGradient>
        </defs>

        <path
          d="M0 0H200C190 50 130 60 118 120C106 185 215 190 225 265C230 310 170 330 150 400H0Z"
          fill="url(#cb-back)"
          opacity=".85"
        />

        <path
          d="M0 0H130C165 55 95 100 65 150C20 225 70 270 105 320C135 362 200 385 320 400H0Z"
          fill="url(#cb-front)"
        />
      </svg>

      {/* Decorative floating elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-48 top-[18%] -z-10 hidden sm:block lg:left-72"
      >
        <span className="cb-float block h-5 w-5 rounded-full bg-[var(--amber)] sm:h-7 sm:w-7" />

        <span
          className="cb-float ml-9 mt-1 block h-3 w-3 rounded-full bg-[#D98243]"
          style={{ animationDelay: "-2s" }}
        />

        <span
          className="cb-float ml-4 mt-6 block h-4 w-4 rounded-full bg-[var(--burnt-orange)]"
          style={{ animationDelay: "-4s" }}
        />
      </div>

      <div className="relative mx-auto max-w-3xl">
        <Heading
          id={headingId}
          className="font-heading text-3xl font-semibold leading-tight text-[var(--background)] sm:text-4xl lg:text-5xl"
        >
          {title}
        </Heading>

        {description && (
          <p className="mx-auto mt-4 mb-8 max-w-3xl font-sans text-sm leading-7 text-[var(--background)]/85 sm:text-base">
            {description}
          </p>
        )}

        {buttonLabel && href && (
          <Link
            href={href}
            className="mt-8 inline-flex items-center justify-center rounded-full bg-[var(--amber)] px-9 py-3.5 font-sans text-sm font-semibold text-[var(--foreground)] transition-colors duration-200 hover:bg-[var(--background)]"
          >
            {buttonLabel}
          </Link>
        )}
      </div>
    </section>
  );
}
