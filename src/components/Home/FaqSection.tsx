"use client";

import { useId, useState, type ReactNode } from "react";

export type FaqItem = {
  /** Optional unique id. Falls back to the question text. */
  id?: string;
  question: string;
  /** Plain text is also used for the FAQ search schema. JSX works too, but is skipped in the schema. */
  answer: ReactNode;
};

/** Preset FAQs. Used automatically when no `items` are passed. Edit these once and every page stays updated. */
export const defaultFaqs: FaqItem[] = [
  {
    question: "What does AxelTech do?",
    answer:
      "We bring strategy, design, technology and marketing together in one team, so your website and your growth plan work as one.",
  },
  {
    question: "How long does a website project take?",
    answer:
      "Most websites take 4 to 8 weeks from kickoff to launch. Larger builds or custom features can take longer, and we confirm the timeline up front.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "It depends on scope, features and timeline. Tell us about your project and we'll send a clear quote with no hidden extras.",
  },
  {
    question: "Will my website show up on Google?",
    answer:
      "Yes. We build fast, clean, search-ready websites, with proper structure, speed and on-page SEO from day one.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Yes. We offer ongoing support for updates, fixes, hosting help and improvements, so your site keeps performing as your business grows.",
  },
  {
    question: "How do we get started?",
    answer:
      "Contact us or book a meeting. We'll learn about your goals, then come back with a tailored proposal within one business day.",
  },
];

type FaqSectionProps = {
  /** Leave out to use the preset `defaultFaqs` */
  items?: FaqItem[];
  title?: string;
  subtitle?: string;
  /** Indexes that start open, e.g. [0] */
  defaultOpen?: number[];
  /** Allow several answers open at once */
  allowMultiple?: boolean;
  /** Add FAQPage structured data so search engines can show the answers */
  schema?: boolean;
  /** Optional content under the list, e.g. a "Still have questions?" link */
  footer?: ReactNode;
  className?: string;
};

export default function FaqSection({
  items = defaultFaqs,
  title = "Frequently asked questions",
  subtitle,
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
    <section className={`bg-[#ffFfff] px-6 py-16 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <h2 className="text-[#1F2C3C]">{title}</h2>
          {subtitle && <p className="mx-auto mt-3 max-w-xl text-base text-[#455A65]">{subtitle}</p>}
        </div>

        <div className="mt-10 space-y-3.5">
          {items.map((item, i) => {
            const isOpen = open.includes(i);
            const btnId = `${baseId}-q-${i}`;
            const panelId = `${baseId}-a-${i}`;
            return (
              <div
                key={item.id ?? item.question}
                className={`overflow-hidden rounded-xl bg-white ring-1 ring-[#455A65]/10 transition-all duration-300 motion-reduce:transition-none ${
                  isOpen
                    ? "-translate-y-0.5 shadow-xl shadow-[#1F2C3C]/20"
                    : "shadow-md shadow-[#1F2C3C]/10 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#1F2C3C]/15"
                }`}
              >
                {/* div + role="heading" so the global h3 styles don't make the question big and bold */}
                <div role="heading" aria-level={3}>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(i)}
                    className={`group flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-medium leading-snug transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544] motion-reduce:transition-none ${
                      isOpen
                        ? "bg-[#455A65] text-white"
                        : "text-[#1F2C3C] hover:text-[#C26445]"
                    }`}
                  >
                    <span>{item.question}</span>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-300 motion-reduce:transition-none ${
                        isOpen
                          ? "rotate-45 border-white bg-white text-[#455A65]"
                          : "border-[#455A65]/30 text-[#455A65] group-hover:border-[#C26445] group-hover:text-[#C26445]"
                      }`}
                      aria-hidden
                    >
                      <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                </div>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 pr-14 pt-4 text-[15px] leading-relaxed text-[#455A65]">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {footer && <div className="mt-8 text-center text-sm text-[#455A65]">{footer}</div>}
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