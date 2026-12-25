import Link from "next/link";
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

export default function PageBanner({ title, description, buttonLabel = "Book a meeting", href = "/contact-us", as: Heading = "h1" }: Props) {
  const headingId = useId();

  return (
<section
  aria-labelledby={headingId}
  className="relative isolate flex min-h-[460px] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#1F2C3C] via-[#2B424F] to-[#455A65] px-6 py-20 text-center text-[#FFFFFF] sm:min-h-[480px] sm:px-8 sm:py-24"
>
      <style>{`
        @keyframes cb-float { 50% { transform: translateY(-8px); } }
        .cb-float { animation: cb-float 6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .cb-float { animation: none; } }
      `}</style>

      {/* wave artwork on the left; narrower on small screens so it stays clear of the text */}
      <svg aria-hidden="true" viewBox="0 0 320 400" preserveAspectRatio="none" className="pointer-events-none absolute inset-y-0 left-0 -z-10 h-full w-28 sm:w-56 lg:w-[360px]">
        <defs>
          <linearGradient id="cb-back" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C26445" />
            <stop offset="100%" stopColor="#9E4D3D" />
          </linearGradient>
          <linearGradient id="cb-front" x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0%" stopColor="#F2B544" />
            <stop offset="55%" stopColor="#D98243" />
            <stop offset="100%" stopColor="#C26445" />
          </linearGradient>
        </defs>
        <path d="M0 0H200C190 50 130 60 118 120C106 185 215 190 225 265C230 310 170 330 150 400H0Z" fill="url(#cb-back)" opacity=".85" />
        <path d="M0 0H130C165 55 95 100 65 150C20 225 70 270 105 320C135 362 200 385 320 400H0Z" fill="url(#cb-front)" />
      </svg>

      <div aria-hidden="true" className="pointer-events-none absolute left-24 top-[18%] -z-10 sm:left-48 lg:left-72">
        <span className="cb-float block h-5 w-5 rounded-full bg-[#F2B544] sm:h-7 sm:w-7" />
        <span className="cb-float ml-9 mt-1 block h-3 w-3 rounded-full bg-[#D98243]" style={{ animationDelay: "-2s" }} />
        <span className="cb-float ml-4 mt-6 block h-4 w-4 rounded-full bg-[#C26445]" style={{ animationDelay: "-4s" }} />
      </div>

      <div className="relative mx-auto max-w-3xl">
        <Heading id={headingId} className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </Heading>
        {description && <p className="mx-auto mt-4 max-w-3XL text-sm leading-7 text-white/85 sm:text-base">{description}</p>}
        {buttonLabel && href && (
          <Link href={href} className="mt-8 inline-flex items-center justify-center rounded-full bg-[#F2B544] px-9 py-3.5 text-sm font-semibold text-[#1F2C3C] transition hover:-translate-y-0.5 hover:bg-white">
            {buttonLabel}
          </Link>
        )}
      </div>
    </section>
  );
}