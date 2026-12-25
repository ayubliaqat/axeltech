import Link from "next/link";
import type { CSSProperties } from "react";

const SANS = "var(--font-inter), Inter, sans-serif";
const HEADING_FONT = "var(--font-manrope), Manrope, sans-serif";

/* color = card accent, on = icon color that stays readable on that accent */
const SERVICES = [
  { label: "Web Development", href: "/services/web-development", text: "Fast, responsive websites that look sharp on every screen and turn visitors into new enquiries.", color: "#C26445", on: "#FFFFFF", icon: "M8 7l-5 5 5 5M16 7l5 5-5 5" },
  { label: "SEO & AEO Optimization", href: "/services/seo", text: "Better visibility on search engines and in AI answers, so the right customers can find you first.", color: "#F2B544", on: "#1F2C3C", icon: "M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12M15 15l5 5" },
  { label: "Ads Campaigns", href: "/services/ads-campaigns", text: "Focused campaigns that reach the right audience and aim for real leads and sales, not just clicks.", color: "#455A65", on: "#FFFFFF", icon: "M3 10v4l12 5V5L3 10ZM7 15v5M19 9v6" },
  { label: "E-commerce Development", href: "/services/ecommerce-development", text: "Online stores with smooth checkout that are simple to manage and built to help you sell more daily.", color: "#F2B544", on: "#1F2C3C", icon: "M3 4h3l2 11h10l3-8H7M9 20h.01M17 20h.01" },
  { label: "Social Media Marketing", href: "/services/social-media-marketing", text: "Content and campaigns that keep your brand active, seen and remembered by the people who matter.", color: "#455A65", on: "#FFFFFF", icon: "M6 12h.01M18 6h.01M18 18h.01M8 11l8-4M8 13l8 4" },
  { label: "Branding & Creative Design", href: "/services/branding-creative-design", text: "A clear and consistent identity that makes your business look credible and easy to remember online.", color: "#C26445", on: "#FFFFFF", icon: "M4 20l4-1L19 8l-3-3L5 16l-1 4ZM14 7l3 3" },
  { label: "Custom Software Development", href: "/services/custom-software-development", text: "Dashboards, portals and tools shaped around the way your team works, so daily tasks take less time.", color: "#1F2C3C", on: "#FFFFFF", icon: "M4 5h16v14H4V5Zm0 4h16M9 12l-2 2 2 2M15 12l2 2-2 2" },
];

function Workstation() {
  return (
    <svg viewBox="0 0 240 240" className="size-full" role="img" aria-label="AxelTech robot working at a computer. Screen reads: AxelTech, solution for all">
      {/* chair and body */}
      <path d="M26 106v70h52" fill="none" stroke="#455A65" strokeWidth="9" strokeLinecap="round" />
      <path d="M52 176v26M34 204h38" stroke="#455A65" strokeWidth="7" strokeLinecap="round" />
      <rect x="36" y="112" width="46" height="58" rx="20" fill="#E7EDF1" stroke="#8295A4" strokeWidth="2" />
      <circle cx="62" cy="137" r="7" fill="#F2B544" />
      {/* head */}
      <path d="M60 58V46" stroke="#8295A4" strokeWidth="3" />
      <circle cx="60" cy="43" r="5" fill="#C26445" />
      <rect x="30" y="58" width="62" height="50" rx="20" fill="#E7EDF1" stroke="#8295A4" strokeWidth="2" />
      <rect x="48" y="68" width="40" height="30" rx="12" fill="#172330" />
      <circle cx="62" cy="81" r="4" fill="#F2B544" />
      <circle cx="77" cy="81" r="4" fill="#F2B544" />
      {/* monitor */}
      <path d="M160 140v28M140 170h40" stroke="#455A65" strokeWidth="7" strokeLinecap="round" />
      <rect x="102" y="64" width="118" height="80" rx="9" fill="#1F2C3C" />
      <rect x="108" y="70" width="106" height="68" rx="4" fill="#FFFFFF" />
      <g textAnchor="middle" fontWeight="700" fontFamily={HEADING_FONT}>
        <text x="161" y="99" fontSize="20" fill="#1F2C3C">Axel<tspan fill="#C26445">Tech</tspan></text>
        <text x="161" y="118" fontSize="10.5" fill="#455A65">Solution for all</text>
      </g>
      <rect x="141" y="126" width="40" height="4" rx="2" fill="#F2B544" />
      {/* arm, keyboard, desk */}
      <path d="M68 132q10 34 48 34" fill="none" stroke="#8295A4" strokeWidth="11" strokeLinecap="round" />
      <rect x="104" y="166" width="42" height="7" rx="3" fill="#455A65" />
      <path d="M92 177h128M208 177v28" stroke="#C26445" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

export default function OurServicesSection() {
  return (
    <section aria-labelledby="our-services-heading" style={{ fontFamily: SANS }} className="w-full bg-[#FFFFFF] pb-12 text-[#1F2C3C] sm:pb-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="relative z-10 mx-auto -mt-8 max-w-2xl text-center sm:-mt-16">
          <h2 id="our-services-heading" style={{ fontFamily: HEADING_FONT }} className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
            Our <span className="text-[#C26445]">Services</span>
          </h2>
          <span aria-hidden="true" className="mx-auto mt-2 block h-1 w-20 rounded-full bg-[#F2B544]" />
          <p className="mt-4 text-sm leading-7 text-[#455A65] sm:text-base">
            From your website to your next campaign, one team handles it all, so every part works towards the same goal.
          </p>
        </div>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <li key={s.href} style={{ "--accent": s.color } as CSSProperties}>
              <Link
                href={s.href}
                className="group relative flex h-full flex-col rounded-tr-3xl rounded-bl-3xl border border-[#455A65]/15 bg-[#FFFFFF] p-6 shadow-[0_10px_24px_-16px_rgba(31,44,60,.28)] transition duration-300 hover:-translate-y-1.5 hover:border-[var(--accent)] hover:shadow-[0_18px_36px_-14px_rgba(31,44,60,.22),0_0_0_1px_var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C26445] motion-reduce:transform-none motion-reduce:transition-none"
              >
                <span className="flex size-13 items-center justify-center rounded-tr-2xl rounded-bl-2xl bg-[var(--accent)] shadow-sm transition-transform duration-300 group-hover:scale-105" style={{ color: s.on }}>
                  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={s.icon} />
                  </svg>
                </span>
                <h3 style={{ fontFamily: HEADING_FONT }} className="mt-5 min-h-[3rem] text-base font-bold leading-6 text-[#1F2C3C] transition-colors group-hover:text-[var(--accent)]">
                  {s.label}
                </h3>
                <span aria-hidden="true" className="mt-2 block h-0.5 w-10 rounded-full bg-[var(--accent)] transition-all duration-300 group-hover:w-20" />
                <p className="mt-3 text-sm leading-6 text-[#455A65]">{s.text}</p>
                <span style={{ fontFamily: HEADING_FONT }} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-[#1F2C3C] transition-colors group-hover:text-[#C26445]">
                  Learn more
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </li>
          ))}

          {/* eighth tile keeps the grid even */}
          <li className="flex flex-col items-center justify-center rounded-tr-3xl rounded-bl-3xl border border-[#F2B544]/40 bg-[#FFF3D6] p-6 text-center">
            <div className="size-40">
              <Workstation />
            </div>
            <p style={{ fontFamily: HEADING_FONT }} className="mt-3 text-base font-bold text-[#1F2C3C]">
              Not sure what you need?
            </p>
            <Link href="/contact-us" style={{ fontFamily: HEADING_FONT }} className="mt-4 inline-flex items-center justify-center rounded-full bg-[#C26445] px-7 py-3 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#1F2C3C]">
              Book a meeting
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}