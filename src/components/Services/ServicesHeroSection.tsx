import Link from "next/link";

export default function ServicesHeroSection() {
  return (
    <section aria-labelledby="services-hero-heading" className="w-full bg-white">
      <div className="relative isolate overflow-hidden bg-[#1F2C3C]">
        {/* half-circle white curve */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-28 w-full sm:h-44"
        >
          <path d="M0 200 A720 196 0 0 1 1440 200 Z" fill="#FFFFFF" />
        </svg>

        <div className="mx-auto flex min-h-[560px] max-w-3xl flex-col items-center justify-center px-6 pb-48 pt-20 text-center sm:pb-64">
          <h1 id="services-hero-heading" className="text-[clamp(2.25rem,5vw,3.9rem)] font-bold leading-[1.15] tracking-tight text-white">
            One-Stop Solution for All
            <span className="block text-[#F2B544]">Your Web Solutions</span>
          </h1>
          <p className="mt-5 max-w-xl leading-7 text-white/90">
            Let&apos;s develop your business website and make it more searchable for customers with
            digital marketing, and get more customers with ad campaigns.
          </p>
          <Link
            href="/book-a-meeting"
            className="mt-8 rounded-full bg-[#F2B544] px-9 py-3.5 text-sm font-semibold  shadow-[0_10px_30px_rgba(194,100,69,.45)] transition hover:-translate-y-1 hover:bg-[#a9533a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
          >
            Get Free Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}