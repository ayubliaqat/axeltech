"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const HEADING = "font-[family-name:var(--font-manrope)]";

const industries = [
  {
    name: "Healthcare",
    x: 14,
    text: "Help patients find your clinic, trust your team and book a visit.",
    hints: ["Local SEO", "Online booking"],
    icon: "M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 12 5.3 5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7 7-7ZM12 8v6M9 11h6",
    brand: "CityCare Clinic",
    headline: ["Care you can", "book in minutes"],
    sub: "Family doctors, open six days a week",
    cta: "Book a visit",
    items: [["General check-up", "Today"], ["Dental care", "Tomorrow"], ["Child health", "This week"]],
    alert: "New appointment request",
  },
  {
    name: "E-commerce & Retail",
    x: 34,
    text: "Fast online stores and ad funnels that turn browsers into buyers.",
    hints: ["Online store", "Paid ads"],
    icon: "M2 3h2l2.7 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L21 8H5M9 21h.01M18 21h.01",
    brand: "Urban Cart",
    headline: ["Everyday style,", "delivered fast"],
    sub: "New arrivals with easy returns",
    cta: "Shop now",
    items: [["Sneakers", "In stock"], ["Backpack", "Best seller"], ["Watch", "New"]],
    alert: "New order received",
  },
  {
    name: "Real Estate",
    x: 40,
    text: "Property showcases and lead capture that bring serious buyers.",
    hints: ["Listings", "Lead forms"],
    icon: "M3 10.5 12 3l9 7.5V21H3V10.5ZM9 21v-7h6v7",
    brand: "KeyNest Homes",
    headline: ["Find a home", "you will love"],
    sub: "Verified listings from local agents",
    cta: "View homes",
    items: [["Family house", "4 beds"], ["City flat", "2 beds"], ["Garden villa", "5 beds"]],
    alert: "New viewing request",
  },
  {
    name: "Education",
    x: 34,
    text: "Course and admission pages that make enquiring simple.",
    hints: ["Course pages", "Admissions"],
    icon: "M2 9.5 12 5l10 4.5-10 4.5L2 9.5ZM6 12v4c3 3 9 3 12 0v-4M22 10v6",
    brand: "BrightPath Academy",
    headline: ["Learn skills", "that open doors"],
    sub: "Admissions are open for new batches",
    cta: "Apply now",
    items: [["Web development", "12 weeks"], ["Design", "8 weeks"], ["Marketing", "10 weeks"]],
    alert: "New admission enquiry",
  },
  {
    name: "Travel & Hospitality",
    x: 14,
    text: "Booking-ready websites that put your packages before travellers.",
    hints: ["Packages", "Bookings"],
    icon: "M10 3.5a1.8 1.8 0 0 1 3.6 0V9l8 5v2l-8-2.5V19l2.5 2v1.5L12 21.5l-4 1V21l2.5-2v-5.5L2.5 16v-2l7.5-5V3.5Z",
    brand: "SkyTrail Tours",
    headline: ["Your next trip,", "planned for you"],
    sub: "Flights, stays and guided tours",
    cta: "See packages",
    items: [["Istanbul", "7 nights"], ["Dubai", "5 nights"], ["Maldives", "6 nights"]],
    alert: "New booking request",
  },
];

type Industry = (typeof industries)[number];

/* Realistic laptop + phone, both showing the selected industry's website */
function Devices({ data, time }: { data: Industry; time: string }) {
  return (
    <svg viewBox="0 0 560 390" role="img" aria-label={`Example ${data.name} website on a laptop and a phone`} className="h-auto w-full max-w-[640px]">
      <ellipse cx="265" cy="360" rx="250" ry="12" fill="#1F2C3C" opacity=".12" />

      {/* laptop lid */}
      <rect x="50" y="30" width="430" height="290" rx="16" fill="#1F2C3C" />
      <circle cx="265" cy="39" r="2.5" fill="#455A65" />
      <rect x="62" y="48" width="406" height="260" rx="4" fill="#FFFFFF" />

      {/* laptop base */}
      <path d="M12 320H518l-6 16q-3 8-14 8H32q-11 0-14-8Z" fill="#B8C1C9" />
      <rect x="12" y="317" width="506" height="8" rx="3" fill="#DDE2E7" />
      <path d="M225 317h80q-2 8-12 8h-56q-10 0-12-8Z" fill="#9AA6AF" />

      {/* laptop screen content */}
      <g key={data.name} className="iw-screen">
        <text x="76" y="68" fontSize="11" fontWeight="800" fill="#1F2C3C">{data.brand}</text>
        <g fontSize="8" fontWeight="600" fill="#455A65">
          <text x="326" y="68">Home</text>
          <text x="362" y="68">Services</text>
          <text x="410" y="68">Contact</text>
        </g>

        <rect x="72" y="78" width="386" height="138" rx="8" fill="#1F2C3C" />
        <g className={HEADING} fontSize="22" fontWeight="800" fill="#FFFFFF">
          <text x="88" y="115">{data.headline[0]}</text>
          <text x="88" y="141">{data.headline[1]}</text>
        </g>
        <text x="88" y="161" fontSize="9" fill="#DDE2E7">{data.sub}</text>
        <rect x="88" y="174" width="92" height="25" rx="12.5" fill="#C26445" />
        <text x="134" y="190" fontSize="9" fontWeight="700" fill="#FFFFFF" textAnchor="middle">{data.cta}</text>
        <circle cx="384" cy="147" r="52" fill="#455A65" />
        <circle cx="384" cy="147" r="38" fill="#F2B544" />
        <path transform="translate(360 123) scale(2)" d={data.icon} fill="none" stroke="#1F2C3C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

        {data.items.map(([title, meta], i) => (
          <g key={title} transform={`translate(${72 + i * 132} 228)`}>
            <rect width="122" height="66" rx="8" fill="#F7F8FA" stroke="#DDE2E7" />
            <circle cx="20" cy="20" r="10" fill={["#C26445", "#455A65", "#F2B544"][i]} />
            <text x="10" y="45" fontSize="9" fontWeight="700" fill="#1F2C3C">{title}</text>
            <text x="10" y="57" fontSize="8" fill="#455A65">{meta}</text>
          </g>
        ))}
      </g>

      {/* phone */}
      <rect x="403" y="128" width="136" height="252" rx="26" fill="#1F2C3C" stroke="#B8C1C9" strokeWidth="3" />
      <rect x="410" y="135" width="122" height="238" rx="20" fill="#FFFFFF" />
      <rect x="451" y="140" width="40" height="11" rx="5.5" fill="#1F2C3C" />
      <text x="422" y="149" fontSize="8" fontWeight="700" fill="#1F2C3C">{time}</text>
      <rect x="503" y="142" width="16" height="7" rx="2" fill="none" stroke="#1F2C3C" />
      <rect x="505" y="144" width="10" height="3" fill="#1F2C3C" />

      <g key={`${data.name}-phone`} className="iw-screen">
        <text x="420" y="169" fontSize="9" fontWeight="800" fill="#1F2C3C">{data.brand}</text>
        <rect x="418" y="176" width="106" height="82" rx="10" fill="#1F2C3C" />
        <g className={HEADING} fontSize="10.5" fontWeight="800" fill="#FFFFFF">
          <text x="427" y="196">{data.headline[0]}</text>
          <text x="427" y="210">{data.headline[1]}</text>
        </g>
        <rect x="427" y="224" width="88" height="22" rx="11" fill="#C26445" />
        <text x="471" y="238" fontSize="8.5" fontWeight="700" fill="#FFFFFF" textAnchor="middle">{data.cta}</text>
        {data.items.map(([title, meta], i) => (
          <g key={title} transform={`translate(418 ${266 + i * 31})`}>
            <rect width="106" height="26" rx="7" fill="#F7F8FA" stroke="#DDE2E7" />
            <circle cx="14" cy="13" r="7" fill={["#C26445", "#455A65", "#F2B544"][i]} />
            <text x="27" y="12" fontSize="7.5" fontWeight="700" fill="#1F2C3C">{title}</text>
            <text x="27" y="21" fontSize="6.5" fill="#455A65">{meta}</text>
          </g>
        ))}
      </g>

      {/* live notification */}
      <g key={`${data.name}-alert`} className="iw-alert">
        <rect x="4" y="262" width="176" height="44" rx="12" fill="#FFFFFF" stroke="#DDE2E7" />
        <circle cx="26" cy="284" r="11" fill="#C26445" />
        <path d="m21 284 4 4 7-8" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        <text x="44" y="281" fontSize="9" fontWeight="700" fill="#1F2C3C">{data.alert}</text>
        <text x="44" y="294" fontSize="8" fill="#455A65">Just now</text>
      </g>
    </svg>
  );
}

export default function IndustriesWeServe() {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [time, setTime] = useState("9:41");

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
      { threshold: 0.12 },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  /* real clock on the phone */
  useEffect(() => {
    const update = () =>
      setTime(new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M/i, ""));
    const first = window.setTimeout(update, 0);
    const id = window.setInterval(update, 15000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  /* change the website every few seconds */
  useEffect(() => {
    if (!inView || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % industries.length), 4000);
    return () => window.clearInterval(id);
  }, [inView, paused]);

  return (
    <section
      ref={ref}
      id="industries"
      aria-labelledby="industries-heading"
      className={`w-full overflow-hidden bg-white pb-10 pt-2 font-[family-name:var(--font-inter)] text-[#1F2C3C] sm:pb-14 sm:pt-4 lg:pb-16 lg:pt-6 ${inView ? "iw-in" : ""}`}
    >
      <style>{`
        .iw-item { opacity: 0; transform: translateY(20px); transition: opacity .6s ease, transform .6s ease; }
        .iw-in .iw-item { opacity: 1; transform: none; }
        @media (min-width: 640px) { .iw-curve { margin-left: calc(var(--x) + 2px); } }
        @keyframes iwScreen { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @keyframes iwAlert { from { opacity: 0; transform: translateX(-16px); } to { opacity: 1; transform: none; } }
        .iw-screen { animation: iwScreen .6s ease both; }
        .iw-alert { animation: iwAlert .6s ease .5s both; }

        @media (prefers-reduced-motion: reduce) {
          .iw-item { opacity: 1; transform: none; transition: none; }
          .iw-screen, .iw-alert { animation: none; }
        }
      `}</style>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto max-w-3xl text-center">
          <span className={`inline-flex items-center gap-2 rounded-full border border-[#C26445]/25 bg-[#F7F8FA] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#C26445] ${HEADING}`}>
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#F2B544]" />
            Who We Help
          </span>
          <h2 id="industries-heading" className={`mt-3 text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-4xl ${HEADING}`}>
            Industries We Serve
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#455A65]">
            Every industry wins customers differently. We shape your website,
            search visibility and enquiry journey around how your buyers
            research, compare and commit.
          </p>
        </div>

        <div
          className="mt-10 grid items-center gap-10 lg:grid-cols-2"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="flex justify-center">
            <Devices data={industries[active]} time={time} />
          </div>

          <div className="relative">
            {/* curve behind the icons */}
            <svg aria-hidden="true" viewBox="0 0 80 100" preserveAspectRatio="none" className="absolute left-6 top-0 hidden h-full w-20 sm:block">
              <path d="M0 0Q80 50 0 100" fill="none" stroke="#C26445" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            </svg>

            <ul className="relative grid auto-rows-fr">
              {industries.map((item, i) => {
                const on = active === i;
                return (
                  <li key={item.name} className="iw-item flex py-1.5" style={{ transitionDelay: `${i * 0.1}s` }}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setActive(i)}
                      onPointerEnter={() => setActive(i)}
                      className="iw-curve flex w-full items-center gap-3 text-left"
                      style={{ "--x": `${item.x}px` } as CSSProperties}
                    >
                      <span
                        className={`flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-[#C26445] shadow-md transition duration-300 ${on ? "scale-110 bg-[#C26445] text-white" : "bg-white text-[#C26445]"}`}

                      >
                        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d={item.icon} />
                        </svg>
                      </span>
                      <span
                        className={`flex min-h-[84px] flex-1 flex-col justify-center rounded-[2.5rem] border px-6 py-3 transition duration-300 ${
                          on
                            ? "translate-x-2 border-[#1F2C3C] bg-[#1F2C3C] text-white shadow-[0_4px_0_#C26445,0_18px_30px_-12px_rgba(31,44,60,.4)]"
                            : "border-[#455A65]/20 bg-gradient-to-br from-white to-[#F7F8FA] text-[#1F2C3C] shadow-[0_8px_20px_-8px_rgba(31,44,60,.15)]"
                        }`}
                      >
                        <span className={`text-sm font-bold uppercase tracking-[.08em] ${HEADING}`}>{item.name}</span>
                        <span className={`mt-1 text-[13px] leading-5 ${on ? "text-white/85" : "text-[#455A65]"}`}>{item.text}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}