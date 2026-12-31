
"use client";

import { useId, useState, type ReactNode } from "react";

const SANS = "var(--font-inter), Inter, sans-serif";
const HEADING_FONT = "var(--font-manrope), Manrope, sans-serif";

export type FaqItem = {
  /** Optional unique id. Falls back to the question text. */
  id?: string;
  question: string;
  /** Plain text is also used for the FAQ search schema. JSX works too, but is skipped in the schema. */
  answer: ReactNode;
};

/** Preset FAQs. Used automatically when no `items` are passed. */
export const defaultFaqs: FaqItem[] = [
  {
    question: "What does AxelTech do?",
    answer:
      "We bring strategy, design, engineering, and marketing together in one team so your website and growth plan work as one.",
  },
  {
    question: "How long does a website project take?",
    answer:
      "Most websites take 4 to 8 weeks from kickoff to launch. Larger builds or custom integrations take longer, and we confirm the schedule upfront.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "Pricing depends on scope, features, and timeline. Share your goals and we will send a clear quote with no hidden extras.",
  },
  {
    question: "Will my website show up on Google?",
    answer:
      "Yes. We build fast, clean websites with clear structure, strong performance, and on-page SEO foundations from day one.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Yes. We provide ongoing support for updates, fixes, hosting care, and improvements as your business grows.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Yes. We audit your current site, keep what converts, and rebuild the parts holding back speed, clarity, and enquiries.",
  },
  {
    question: "Will my website work on phones and tablets?",
    answer:
      "Yes. Every build is mobile-first and tested across phone, tablet, and desktop screen sizes.",
  },
  {
    question: "Do you run Google and Meta ads?",
    answer:
      "Yes. We plan, launch, and manage paid search and social campaigns—including retargeting—focused on qualified leads and sales.",
  },
  {
    question: "How long does SEO take to show results?",
    answer:
      "SEO typically compounds over a few months. Exact timing depends on your market, competition, and starting point.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a meeting or send us a message. We will review your goals and share a tailored proposal within one business day.",
  },
];

type FaqSectionProps = {
  items?: FaqItem[];
  title?: string;
  subtitle?: string;
  defaultOpen?: number[];
  allowMultiple?: boolean;
  schema?: boolean;
  footer?: ReactNode;
  className?: string;
};

const NAVY = "#1F2C3C";
const SLATE = "#455A65";
const ORANGE = "#C26445";
const AMBER = "#F2B544";
const SKIN = "#E9B48F";

function FaqIllustration() {
  return (
    <svg viewBox="0 0 450 370" className="h-auto w-full" aria-hidden="true">
      {/* backdrop */}
      <path d="M20 340V280h30v-40h40v100M300 340V120h36v60h34v-90h40v250" fill="#F4F6F8" />

      {/* question bubbles */}
      <g className="motion-safe:animate-[faq-bob_4s_ease-in-out_infinite]">
        <path d="M205 62h84a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8h-56l-14 14 2-14h-16a8 8 0 0 1-8-8V70a8 8 0 0 1 8-8Z" fill="#fff" stroke={SLATE} strokeWidth="2" />
        <path d="M212 76h40M212 88h48M212 100h30" stroke={SLATE} strokeWidth="3" strokeLinecap="round" opacity=".5" />
        <text x="270" y="100" fontSize="36" fontWeight="700" fill={ORANGE} style={{ fontFamily: HEADING_FONT }}>?</text>
        <text x="158" y="72" fontSize="30" fontWeight="700" fill={AMBER} style={{ fontFamily: HEADING_FONT }}>?</text>
        <text x="318" y="72" fontSize="24" fontWeight="700" fill={SLATE} style={{ fontFamily: HEADING_FONT }}>?</text>
      </g>

      {/* FAQ letters */}
      <g fill={ORANGE} transform="translate(80 13) scale(.78)">
        <path d="M32 150h92v38H76v26h40v36H76v90H32Z" />
        <path fillRule="evenodd" d="M126 340l48-190h52l48 190h-46l-7-34h-42l-7 34ZM187 270h26l-13-64Z" />
        <path fillRule="evenodd" d="M352 148a94 94 0 1 1 0 188 94 94 0 0 1 0-188ZM352 195a47 47 0 1 0 0 94 47 47 0 0 0 0-94Z" />
        <path d="M360 286l34-26 48 80h-48Z" />
      </g>

      {/* person on top of F with laptop */}
      <g transform="translate(55 -15)">
        <path d="M70 138l42 2 8 30" fill="none" stroke={NAVY} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M58 100q14-10 26 2l-4 40H56Z" fill={SLATE} />
        <circle cx="70" cy="82" r="14" fill={SKIN} />
        <path d="M55 86q-3-22 17-21 16 2 14 14-14-1-19-7-2 12-12 14Z" fill={NAVY} />
        <path d="M74 114l22 16" stroke={SKIN} strokeWidth="7" strokeLinecap="round" />
        <path d="M92 132h34l10-28h-30Z" fill="#fff" stroke={NAVY} strokeWidth="2.5" />
      </g>

      {/* person standing in front of A */}
      <g transform="translate(34 0)">
        <path d="M196 262l-4 76M208 262l34 70" fill="none" stroke={NAVY} strokeWidth="14" strokeLinecap="round" />
        <path d="M182 206q20-14 40 0l-6 62h-30Z" fill={AMBER} />
        <path d="M184 214l-14 34 20 14M220 214l20 30" fill="none" stroke={SKIN} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="202" cy="182" r="16" fill={SKIN} />
        <path d="M185 182q-2-24 19-22 18 2 14 20-8-10-33 2Z" fill={NAVY} />
      </g>

      {/* person sitting in Q with phone */}
      <g transform="translate(3 -40)">
        <path d="M346 276l-34 6-4 36" fill="none" stroke={NAVY} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M334 222q20-12 36 4l-6 58h-30Z" fill={SLATE} />
        <path d="M340 236l-18 18 2-26" fill="none" stroke={SKIN} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="316" y="208" width="14" height="24" rx="3" fill={NAVY} />
        <circle cx="352" cy="200" r="15" fill={SKIN} />
        <path d="M337 198q2-21 22-17 18 7 8 36l-8-4q8-20-22-15Z" fill={NAVY} />
      </g>

      {/* person sitting on the floor with laptop */}
      <g transform="translate(-30 0)">
        <path d="M54 326q30-22 66 0 4 14-12 14H66q-16 0-12-14Z" fill={AMBER} />
        <path d="M68 280q18-12 34 2l-2 40H70Z" fill={NAVY} />
        <circle cx="85" cy="260" r="15" fill={SKIN} />
        <path d="M69 262q-3-24 18-22 18 3 14 18-12 0-20-10-2 12-12 14Z" fill="#2a1c17" />
        <path d="M72 290l10 24 22 2" fill="none" stroke={SKIN} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M94 320h34l8-28h-30Z" fill="#fff" stroke={NAVY} strokeWidth="2.5" />
      </g>

      {/* plant and ground */}
      <path d="M154 326v-26m0 12q-16-2-16-14 14 0 16 14m0-4q16-2 16-14-14 0-16 14" fill="none" stroke={SLATE} strokeWidth="3" strokeLinecap="round" />
      <path d="M144 322h20l-4 18h-12Z" fill={NAVY} />
      <path d="M12 341h428" stroke={NAVY} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function FaqSection({
  items = defaultFaqs,
  title = "Frequently asked questions",
  subtitle = "Clear answers on timelines, pricing, SEO, and how we work together.",
  defaultOpen = [],
  allowMultiple = false,
  schema = true,
  footer,
  className = "",
}: FaqSectionProps) {
  const baseId = useId();
  const [open, setOpen] = useState<number[]>(defaultOpen);

  function toggle(i: number) {
    setOpen((cur) =>
      cur.includes(i)
        ? cur.filter((n) => n !== i)
        : allowMultiple
          ? [...cur, i]
          : [i]
    );
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items
      .filter((it) => typeof it.answer === "string")
      .map((it) => ({
        "@type": "Question",
        name: it.question,
        acceptedAnswer: { "@type": "Answer", text: it.answer as string },
      })),
  };

  return (
    <section
      id="faq"
      aria-labelledby={`${baseId}-heading`}
      style={{ fontFamily: SANS }}
      className={`w-full pt-4 pb-12 text-[#1F2C3C] sm:pt-6 sm:pb-16 lg:pt-8 lg:pb-20 ${className}`}
    >
      <style>{`
        @keyframes faq-bob { 50% { transform: translateY(-5px); } }
        @media (prefers-reduced-motion: reduce) {
          .motion-safe\\\\:animate-\\\\[faq-bob_4s_ease-in-out_infinite\\\\] { animation: none !important; }
        }
      `}</style>

      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-12 lg:px-12 xl:px-16">
        <div className="mx-auto w-full max-w-md lg:sticky lg:top-24 lg:col-span-5 lg:max-w-none lg:self-start">
          <FaqIllustration />
        </div>

        <div className="lg:col-span-7">
          <h2
            id={`${baseId}-heading`}
            style={{ fontFamily: HEADING_FONT }}
            className="text-2xl font-semibold leading-tight tracking-[-0.02em] sm:text-3xl"
          >
            {title}
          </h2>

          {subtitle && (
            <p className="mt-3 text-sm leading-6 text-[#455A65]">
              {subtitle}
            </p>
          )}

          <div className="mt-6 space-y-3">
            {items.map((item, i) => {
              const isOpen = open.includes(i);
              const btnId = `${baseId}-q-${i}`;
              const panelId = `${baseId}-a-${i}`;

              return (
                <div
                  key={item.id ?? item.question}
                  className={`relative overflow-hidden rounded-2xl border bg-white transition duration-300 ${
                    isOpen
                      ? "border-[#C26445]/30 shadow-[0_1px_2px_rgba(31,44,60,0.04),0_22px_44px_-22px_rgba(194,100,69,0.30)]"
                      : "border-[#455A65]/10 shadow-[0_1px_2px_rgba(31,44,60,0.04),0_10px_28px_-20px_rgba(31,44,60,0.28)] hover:border-[#F2B544]/60 hover:shadow-[0_1px_2px_rgba(31,44,60,0.04),0_18px_36px_-20px_rgba(31,44,60,0.3)]"
                  }`}
                >
                  {/* Accent edge on the open card */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#F2B544] to-[#C26445] transition-opacity duration-300 ${
                      isOpen ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(i)}
                      style={{
                        fontFamily: HEADING_FONT,
                        color: isOpen ? "#2C3B44" : NAVY,
                      }}
                      className={`group flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold leading-6 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C26445] sm:px-6 sm:text-[15px] ${
                        isOpen
                          ? "bg-[#F9EEE9]"
                          : "bg-white hover:bg-[#FFF7E7]"
                      }`}
                    >
                      <span>{item.question}</span>

                      <span
                        aria-hidden="true"
                        className={`flex size-8 shrink-0 items-center justify-center rounded-full border transition duration-300 ${
                          isOpen
                            ? "rotate-45 border-transparent bg-gradient-to-br from-[#F2B544] to-[#C26445] text-white"
                            : "border-[#455A65]/15 bg-white text-[#C26445] group-hover:border-[#C26445]/50"
                        }`}
                      >
                        <svg
                          viewBox="0 0 16 16"
                          className="size-3.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        >
                          <path d="M8 2.5v11M2.5 8h11" />
                        </svg>
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={`grid bg-white transition-[grid-template-rows,visibility] duration-300 ease-out motion-reduce:transition-none ${
                      isOpen
                        ? "visible grid-rows-[1fr]"
                        : "invisible grid-rows-[0fr]"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden bg-white">
                      <div className="mx-5 max-w-2xl border-t border-[#455A65]/10 pb-5 pt-4 text-sm leading-6 text-[#455A65] sm:mx-6">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {footer && (
            <div className="mt-5 text-sm text-[#455A65]">{footer}</div>
          )}
        </div>
      </div>

      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
    </section>
  );
}
