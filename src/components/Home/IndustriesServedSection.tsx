"use client";

import { useEffect, useRef, useState } from "react";

const SANS = "var(--font-inter), Inter, sans-serif";
const HEADING_FONT = "var(--font-manrope), Manrope, sans-serif";

// desktop stagger only
const layout = [
  { offset: "lg:mt-11" },
  { offset: "lg:mt-0" },
  { offset: "lg:mt-6" },
  { offset: "lg:mt-16" },
  { offset: "lg:mt-1" },
];

type IndustryIconKey =
  | "healthcare"
  | "ecommerce"
  | "realEstate"
  | "education"
  | "travel";

const industries: {
  name: string;
  text: string;
  card: string;
  badge: string;
  icon: IndustryIconKey;
}[] = [
  {
    name: "Healthcare",
    text: "Websites and local search that help patients find your clinic, trust your team and book a visit.",
    card: "bg-[#C26445] text-[#FFFFFF]",
    badge: "border-white/25 bg-[#1F2C3C]/25 text-[#FFFFFF]",
    icon: "healthcare",
  },
  {
    name: "E-commerce & Retail",
    text: "Fast online stores, clear product pages and ad funnels built to turn browsers into buyers.",
    card: "bg-[#1F2C3C] text-[#FFFFFF]",
    badge: "border-white/20 bg-white/10 text-[#F2B544]",
    icon: "ecommerce",
  },
  {
    name: "Real Estate",
    text: "Property showcases and lead capture that bring serious buyers and tenants to your agents.",
    card: "bg-[#455A65] text-[#FFFFFF]",
    badge: "border-white/20 bg-[#1F2C3C]/25 text-[#FFFFFF]",
    icon: "realEstate",
  },
  {
    name: "Education",
    text: "Course and admission pages that answer questions early and make enquiring simple.",
    card: "bg-[#F2B544] text-[#1F2C3C]",
    badge: "border-[#1F2C3C]/15 bg-[#1F2C3C]/10 text-[#1F2C3C]",
    icon: "education",
  },
  {
    name: "Travel & Hospitality",
    text: "Booking-ready websites and search visibility that put your packages in front of travellers.",
    card: "bg-[#1F2C3C] text-[#FFFFFF]",
    badge: "border-white/20 bg-white/10 text-[#F2B544]",
    icon: "travel",
  },
];

function IndustryIcon({ kind }: { kind: IndustryIconKey }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {kind === "healthcare" && (
        <>
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          <path d="M12 8v6M9 11h6" />
        </>
      )}
      {kind === "ecommerce" && (
        <>
          <circle cx="8" cy="21" r="1" />
          <circle cx="19" cy="21" r="1" />
          <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
        </>
      )}
      {kind === "realEstate" && (
        <>
          <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </>
      )}
      {kind === "education" && (
        <>
          <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
          <path d="M22 10v6" />
          <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
        </>
      )}
      {kind === "travel" && (
        <>
          <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
        </>
      )}
    </svg>
  );
}

export default function IndustriesWeServe() {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      const f = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(f);
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="industries"
      aria-labelledby="industries-heading"
      style={{ fontFamily: SANS }}
      className={`w-full overflow-hidden bg-[#FFFFFF] pt-0 pb-8 text-[#1F2C3C] sm:pt-1 sm:pb-12 lg:pt-2 lg:pb-14 ${inView ? "iw-in" : ""}`}
    >
      <style>{`
        .iw-item { opacity: 0; transform: translateY(20px); transition: opacity .6s ease, transform .6s ease; }
        .iw-in .iw-item { opacity: 1; transform: none; }
        .iw-card { transition: transform .3s ease; }
        .iw-item:hover .iw-card { transform: translateY(-6px); }
        @media (min-width: 1024px) {
          .iw-tab::after { content: ""; position: absolute; top: 50%; left: calc(100% - 1px); width: 22px; height: 46px; background: inherit; clip-path: polygon(0 0, 100% 50%, 0 100%); transform: translateY(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .iw-item, .iw-card { opacity: 1; transform: none !important; transition: none; }
        }
      `}</style>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="industries-heading"
            style={{ fontFamily: HEADING_FONT }}
            className="text-3xl font-bold leading-tight tracking-[-0.03em] text-[#1F2C3C] sm:text-4xl"
          >
            Industries We Serve
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#455A65] sm:text-[15px]">
            Every industry wins customers differently. We shape your website,
            search visibility, and conversion journeys around how your buyers
            research, compare, and commit—whether that means local bookings,
            quote requests, or repeat orders.
          </p>
        </div>

        {/* Top SVG accent strip */}
        <div aria-hidden="true" className="mx-auto mt-4 flex max-w-xl items-center justify-center gap-3">
          <svg
            viewBox="0 0 280 28"
            className="h-7 w-full max-w-[280px] text-[#455A65]/45"
            fill="none"
          >
            <path
              d="M4 14 H104"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <circle cx="118" cy="14" r="4" fill="#F2B544" />
            <rect
              x="130"
              y="5"
              width="20"
              height="18"
              rx="5"
              fill="#1F2C3C"
            />
            <path
              d="M137 14 L140 17 L145 11"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="162" cy="14" r="4" fill="#C26445" />
            <path
              d="M176 14 H276"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
          </svg>
        </div>

        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:mt-4 lg:grid-cols-5 lg:items-start lg:gap-0 lg:pr-5">
          {industries.map((item, i) => {
            const { offset } = layout[i];
            return (
              <li
                key={item.name}
                className={`iw-item relative flex flex-col ${i === 4 ? "sm:col-span-2 lg:col-span-1" : ""} ${i > 0 ? "lg:-ml-1" : ""}`}
                style={{ transitionDelay: `${i * 0.12}s`, zIndex: industries.length - i }}
              >
                <div
                  className={`iw-card iw-tab relative flex flex-1 flex-col rounded-xl px-6 py-7 text-center shadow-lg lg:h-[320px] lg:flex-none lg:px-4 xl:h-[270px] xl:px-6 ${offset} ${item.card}`}
                >
                  <span
                    className={`mx-auto mb-3.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border shadow-sm ${item.badge}`}
                  >
                    <IndustryIcon kind={item.icon} />
                  </span>
                  <h3
                    style={{ fontFamily: HEADING_FONT }}
                    className="text-lg font-semibold leading-snug text-inherit"
                  >
                    {item.name}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-inherit">
                    {item.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}