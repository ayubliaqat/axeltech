
import Link from "next/link";

type FinalCtaProps = {
  breadcrumb?: string;
  title?: string;
  subtitle?: string;
  contactLabel?: string;
  contactHref?: string;
  meetingLabel?: string;
  meetingHref?: string;
  note?: string;
  className?: string;
};

export default function FinalCtaSection({
  breadcrumb = "Have a project in mind?",
  title = "Let's turn your ideas into reality.",
  subtitle = "From web development and custom software to SEO, digital marketing, and creative design, we bring the right solutions together to help your business move forward.",
  contactLabel = "Discuss Your Project",
  contactHref = "/contact-us",
  meetingLabel = "Book a Meeting",
  meetingHref = "/book-a-meeting",
  note = "Let's discuss your goals and find the right solution for your business.",
  className = "",
}: FinalCtaProps) {
  return (
    <section
      className={`relative overflow-hidden bg-[#1F2C3C] px-5 py-20 text-center sm:px-8 sm:py-28 lg:px-12 xl:px-16 ${className}`}
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_25%,rgba(242,181,68,0.14),transparent_70%),radial-gradient(ellipse_45%_45%_at_50%_80%,rgba(194,100,69,0.15),transparent_70%)]"
      />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F2B544]">
          {breadcrumb}
        </p>

        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.1]">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
            {subtitle}
          </p>
        )}

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href={contactHref}
            className="inline-flex items-center rounded-full bg-[#C26445] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#C26445]/25 transition hover:-translate-y-0.5 hover:bg-[#a9533a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
          >
            {contactLabel}
          </Link>

          <Link
            href={meetingHref}
            className="inline-flex items-center rounded-full border border-white/30 bg-white/5 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#1F2C3C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
          >
            {meetingLabel}
          </Link>
        </div>

        {note && (
          <p className="mt-4 text-xs font-medium text-white/70">{note}</p>
        )}
      </div>
    </section>
  );
}
