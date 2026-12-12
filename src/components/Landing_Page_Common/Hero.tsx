"use client";

import Link from "next/link";

type AboutHeroProps = {
  titleLine1?: string;
  titleLine2?: string;
  buttonLabel?: string;
  buttonHref?: string;
};

export default function AboutHeroSection({
  titleLine1 = "Strategy, design, and",
  titleLine2 = "engineering as one team.",
  buttonLabel = "Book a meeting",
  buttonHref = "/book-a-meeting",
}: AboutHeroProps) {
  return (
    <section
      id="about-hero"
      aria-labelledby="about-hero-heading"
      className="relative isolate w-full overflow-hidden bg-white"
    >
      {/* LAYERED TOPOGRAPHIC CONTOUR HILLS + GRAIN */}
      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          {/* Drop shadow between stacked contour ridges */}
          <filter id="topoRidgeShadow" x="-10%" y="-15%" width="120%" height="130%">
            <feDropShadow
              dx="0"
              dy="-10"
              stdDeviation="12"
              floodColor="#0E1722"
              floodOpacity="0.45"
            />
          </filter>

          {/* Subtle tactile grain texture matching the reference */}
          <filter id="topoGrain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="3"
              seed="7"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.06" />
            </feComponentTransfer>
          </filter>
        </defs>

        {/* White top sky */}
        <rect width="1440" height="760" fill="#FFFFFF" />

        {/* Back contour layer (tall left hill -> valley -> rising right shoulder) */}
        <path
          d="M-40 120 C 70 115, 165 65, 275 45 C 390 25, 445 75, 495 165 C 550 265, 635 335, 765 320 C 865 308, 925 268, 995 305 C 1070 345, 1140 330, 1230 275 C 1315 225, 1385 190, 1480 205 L 1480 760 L -40 760 Z"
          fill="#2B424F"
          filter="url(#topoRidgeShadow)"
        />

        {/* Middle contour layer (stepped terrace with crisp inner edge) */}
        <path
          d="M-40 175 C 65 170, 155 120, 265 102 C 375 84, 425 135, 475 225 C 530 325, 620 390, 750 375 C 855 362, 915 325, 990 365 C 1065 405, 1135 390, 1225 335 C 1315 280, 1385 250, 1480 265 L 1480 760 L -40 760 Z"
          fill="#1F2F40"
          filter="url(#topoRidgeShadow)"
        />

        {/* Foreground main dark body where the headline & button sit */}
        <path
          d="M-40 235 C 60 228, 145 182, 250 165 C 355 148, 405 200, 455 290 C 510 390, 605 455, 740 438 C 845 425, 910 390, 985 430 C 1060 470, 1135 455, 1225 400 C 1315 345, 1385 315, 1480 330 L 1480 760 L -40 760 Z"
          fill="#172330"
          filter="url(#topoRidgeShadow)"
        />

        {/* Subtle grain overlay across the dark contour mass */}
        <path
          d="M-40 120 C 70 115, 165 65, 275 45 C 390 25, 445 75, 495 165 C 550 265, 635 335, 765 320 C 865 308, 925 268, 995 305 C 1070 345, 1140 330, 1230 275 C 1315 225, 1385 190, 1480 205 L 1480 760 L -40 760 Z"
          filter="url(#topoGrain)"
        />
      </svg>

      {/* FOREGROUND CONTENT */}
      <div className="relative z-10 mx-auto flex min-h-[540px] max-w-[1440px] flex-col justify-end px-6 pb-16 pt-64 sm:min-h-[600px] sm:px-10 sm:pb-20 sm:pt-72 lg:min-h-[640px] lg:px-16 lg:pb-24">
        <div className="max-w-2xl">
          <h1
            id="about-hero-heading"
            className="text-[clamp(2.35rem,4.8vw,4.15rem)] font-medium leading-[1.1] tracking-[-0.03em] text-white"
          >
            {titleLine1}
            <br />
            {titleLine2}
          </h1>

          <div className="mt-8">
            <Link
              href={buttonHref}
              className="group inline-flex items-center gap-3 rounded-[4px] border border-[#F2B544]/60 bg-[#C26445] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_8px_24px_rgba(194,100,69,0.32)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#AD563A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
            >
              <span>{buttonLabel}</span>
              <svg
                viewBox="0 0 16 16"
                className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 3.5L10.5 8L6 12.5" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}