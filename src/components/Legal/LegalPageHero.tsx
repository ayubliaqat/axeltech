import React from "react";

interface LegalPageHeroProps {
  title: string;
  lastUpdated: string;
}

export default function LegalPageHero({
  title,
  lastUpdated,
}: LegalPageHeroProps) {
  return (
    <section
      aria-label={title}
      className="w-full bg-[#455A65]"
    >
      <div className="mx-auto flex min-h-[220px] max-w-7xl flex-col items-center justify-center px-6 py-16 text-center md:min-h-[260px] md:px-10 md:py-20 lg:px-12">
        <h1 className="font-[family-name:var(--font-manrope)] text-3xl font-semibold tracking-tight text-white md:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm font-medium text-[#F2B544] md:text-base">
          Last Updated: {lastUpdated}
        </p>
      </div>
    </section>
  );
}