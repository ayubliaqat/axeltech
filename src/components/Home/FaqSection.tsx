"use client";

import { useId, useState, type ReactNode } from "react";

export type FaqItem = {
  /** Optional unique id. Falls back to the question text. */
  id?: string;
  question: string;
  /** Plain text is also used for the FAQ search schema. JSX works too, but is skipped in the schema. */
  answer: ReactNode;
};

/** Preset FAQs. Used automatically when no `items` are passed. */
export const defaultFaqs: FaqItem[] = [
  { question: "What does AxelTech do?", answer: "We bring strategy, design, technology and marketing together in one team, so your website and your growth plan work as one." },
  { question: "How long does a website project take?", answer: "Most websites take 4 to 8 weeks from kickoff to launch. Larger builds or custom features can take longer, and we confirm the timeline up front." },
  { question: "How much does a project cost?", answer: "It depends on scope, features and timeline. Tell us about your project and we'll send a clear quote with no hidden extras." },
  { question: "Will my website show up on Google?", answer: "We build fast, clean, search-ready websites, with proper structure, speed and on-page SEO from day one." },
  { question: "Do you offer support after launch?", answer: "Yes. We offer ongoing support for updates, fixes, hosting help and improvements, so your site keeps performing as your business grows." },
  { question: "Can you redesign my existing website?", answer: "Yes. We review what you have, keep what works and rebuild the parts that hold you back, such as speed, layout and content." },
  { question: "Will my website work on phones and tablets?", answer: "Yes. We design for mobile first and check layouts across phone, tablet and desktop screen sizes." },
  { question: "Do you run Google and Meta ads?", answer: "Yes. We plan, set up and manage ad campaigns, including retargeting, and keep the focus on enquiries and sales." },
  { question: "How long does SEO take to show results?", answer: "SEO usually takes a few months to build. The timing depends on your market, competition and your website's starting point." },
  { question: "How do we get started?", answer: "Contact us or book a meeting. We'll learn about your goals, then come back with a tailored proposal within one business day." },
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

function FaqRobot() {
  return (
    <svg viewBox="0 0 240 230" className="h-auto w-44 sm:w-56 motion-safe:animate-[faq-bob_4s_ease-in-out_infinite]" aria-hidden="true">
      <defs>
        <linearGradient id="faq-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="55%" stopColor="#e7edf1" />
          <stop offset="100%" stopColor="#9eafbd" />
        </linearGradient>
      </defs>

      {/* body and resting arm */}
      <path d="M58 156Q42 184 52 212" fill="none" stroke="#8295a4" strokeWidth="18" strokeLinecap="round" />
      <path d="M58 148Q105 128 152 148L144 224Q105 236 66 224Z" fill="url(#faq-metal)" stroke="#8295a4" strokeWidth="2" />
      <rect x="83" y="166" width="44" height="36" rx="12" fill="#1F2C3C" />
      <circle cx="105" cy="184" r="8" fill="#F2B544" />

      {/* head */}
      <rect x="93" y="126" width="24" height="20" rx="6" fill="#455A65" />
      <path d="M105 40V22" stroke="#8295a4" strokeWidth="4" />
      <circle cx="105" cy="18" r="7" fill="#C26445" />
      <rect x="42" y="66" width="16" height="36" rx="8" fill="#C26445" />
      <rect x="152" y="66" width="16" height="36" rx="8" fill="#C26445" />
      <rect x="50" y="36" width="110" height="96" rx="38" fill="url(#faq-metal)" stroke="#8295a4" strokeWidth="2" />
      <rect x="64" y="58" width="82" height="52" rx="24" fill="#1F2C3C" />
      <g className="motion-safe:animate-[faq-blink_4.5s_infinite]" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
        <ellipse cx="88" cy="80" rx="7" ry="9" fill="#FFE7A8" />
        <ellipse cx="122" cy="80" rx="7" ry="9" fill="#FFE7A8" />
      </g>
      <path d="M96 100Q105 104 114 98" fill="none" stroke="#F2B544" strokeWidth="3" strokeLinecap="round" />

      {/* glasses */}
      <g fill="#fff" fillOpacity=".12" stroke="#F2B544" strokeWidth="3">
        <circle cx="87" cy="81" r="17" />
        <circle cx="123" cy="81" r="17" />
        <path d="M104 78Q105 74 106 78M70 77L56 74M140 77L154 74" fill="none" />
      </g>
      <path d="M77 74L84 68M113 74L120 68" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".8" />

      {/* hand on chin, thinking */}
      <path d="M152 160L178 184L138 156" fill="none" stroke="#8295a4" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="132" cy="146" r="12" fill="#1F2C3C" />
      <path d="M128 140L118 130" stroke="#1F2C3C" strokeWidth="8" strokeLinecap="round" />

      {/* question marks */}
      <g fontWeight="700" fontFamily="inherit">
        <text x="184" y="64" fontSize="44" fill="#C26445">?</text>
        <text x="212" y="98" fontSize="26" fill="#F2B544">?</text>
      </g>
    </svg>
  );
}

export default function FaqSection({
  items = defaultFaqs,
  title = "Have a question in mind?",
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
    setOpen((cur) => (cur.includes(i) ? cur.filter((n) => n !== i) : allowMultiple ? [...cur, i] : [i]));
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items
      .filter((it) => typeof it.answer === "string")
      .map((it) => ({ "@type": "Question", name: it.question, acceptedAnswer: { "@type": "Answer", text: it.answer as string } })),
  };

  return (
    <section className={`w-full py-12 text-navy sm:py-16 ${className}`}>
      <style>{`
        @keyframes faq-bob { 50% { transform: translateY(-5px); } }
        @keyframes faq-blink { 0%,94%,100% { transform: scaleY(1); } 97% { transform: scaleY(.12); } }
      `}</style>

      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:px-12 xl:px-16">
        <div className="flex flex-col items-center text-center lg:sticky lg:top-24 lg:col-span-5 lg:self-start lg:text-left lg:items-start">
          <h2 className="text-navy">{title}</h2>
          {subtitle && <p className="mt-3 max-w-md text-sm leading-6 text-slate">{subtitle}</p>}
          {footer && <div className="mt-4 text-sm text-slate">{footer}</div>}
          <div className="mt-8">
            <FaqRobot />
          </div>
        </div>

        <div className="space-y-3 lg:col-span-7">
          {items.map((item, i) => {
            const isOpen = open.includes(i);
            const btnId = `${baseId}-q-${i}`;
            const panelId = `${baseId}-a-${i}`;

            return (
              <div
                key={item.id ?? item.question}
                className="overflow-hidden rounded-xl border border-slate/10 bg-white shadow-[inset_0_1px_0_#fff,0_2px_4px_rgba(31,44,60,.08),0_10px_20px_-10px_rgba(31,44,60,.3)]"
              >
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(i)}
                    className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base leading-6 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-burnt-orange ${
                      isOpen ? "bg-slate text-white" : "text-navy hover:text-burnt-orange"
                    }`}
                    style={{ fontWeight: 500 }}
                  >
                    {item.question}
                    <span aria-hidden="true" className="shrink-0 text-xl leading-none">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className={`grid transition-all duration-300 motion-reduce:transition-none ${
                    isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="max-w-2xl px-5 pb-5 pt-4 text-sm leading-6 text-slate">{item.answer}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
    </section>
  );
}