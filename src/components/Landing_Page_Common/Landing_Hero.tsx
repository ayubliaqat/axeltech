import Link from "next/link";

type HeroSectionProps = {
  eyebrow?: string;
  /** Normal part of the headline (optional) */
  title?: string;
  /** Highlighted part, shown in amber on its own line */
  highlight?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  headingAs?: "h1" | "h2";
  className?: string;
};

export default function HeroSection({
  eyebrow,
  title,
  highlight = "About Us",
  description = "We turn ambitious ideas into digital experiences that help your business grow, connect and stand out.",
  primaryLabel = "Contact us",
  primaryHref = "/contact-us",
  secondaryLabel = "Book a meeting",
  secondaryHref = "/book-a-meeting",
  headingAs: Heading = "h1",
  className = "",
}: HeroSectionProps) {
  return (
    <section className={`bg-[#455A65] px-6 py-20 sm:py-24 lg:py-28 ${className}`}>
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        {eyebrow && (
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white ring-1 ring-white/25">
            <span className="h-2 w-2 rounded-full bg-[#F2B544]" />
            {eyebrow}
          </span>
        )}

        {/* font size comes from your global h1/h2 styles */}
        <Heading className="text-white">
          {title}
          {highlight && (
            <span className={`block text-[#F2B544] ${title ? "mt-1" : ""}`}>{highlight}</span>
          )}
        </Heading>

        {description && (
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E1E8EC] sm:text-lg">{description}</p>
        )}

        {(primaryLabel || secondaryLabel) && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {primaryLabel && primaryHref && (
              <Link
                href={primaryHref}
                className="group inline-flex items-center gap-2 rounded-full bg-[#C26445] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-black/20 transition hover:bg-[#AD563A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
              >
                {primaryLabel}
                <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            )}
            {secondaryLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className="inline-flex items-center rounded-full border-2 border-white/80 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-[#1F2C3C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}