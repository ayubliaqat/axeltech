"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact", href: "/contact-us" },
];

const services = [
  { label: "All Services", href: "/services" },
  { label: "Web Development", href: "/services/web-development" },
  { label: "SEO", href: "/services/seo" },
  { label: "Ads Campaigns", href: "/services/ads-campaigns" },
  {
    label: "E-commerce Development",
    href: "/services/ecommerce-development",
  },
  {
    label: "Social Media Marketing",
    href: "/services/social-media-marketing",
  },
  {
    label: "Branding & Creative Design",
    href: "/services/branding-creative-design",
  },
  {
    label: "Custom Software Development",
    href: "/services/custom-software-development",
  },
];

const navLinkStyles =
  "text-[15px] font-semibold text-navy transition-colors duration-200 hover:text-burnt-orange";

export default function Header() {
  const pathname = usePathname();
  const mobileMenuRef = useRef<HTMLDetailsElement | null>(null);
  const mobileServicesRef = useRef<HTMLDetailsElement | null>(null);

  const closeMobileMenus = () => {
    if (mobileMenuRef.current) {
      mobileMenuRef.current.open = false;
    }
    if (mobileServicesRef.current) {
      mobileServicesRef.current.open = false;
    }
  };

  useEffect(() => {
    closeMobileMenus();
  }, [pathname]);

  return (
    <header className="relative z-50 w-full border-b border-slate/15 bg-white">
      <div className="mx-auto flex min-h-[78px] max-w-[1440px] items-center justify-between gap-2 px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Brand */}
        <Link
          href="/"
          aria-label="AxelTech home"
          onClick={closeMobileMenus}
          className="group flex w-fit shrink-0 flex-col items-start"
        >
          <span className="text-[27px] font-extrabold leading-none tracking-[-0.055em] text-navy transition-colors duration-200 group-hover:text-burnt-orange">
            Axel<span className="text-burnt-orange">Tech</span>
            <span className="text-amber">.</span>
          </span>

          <span className="mt-1.5 text-[8px] font-semibold tracking-[0.13em] text-slate">
            Grow with market experts
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 lg:flex xl:gap-10"
        >
          {navigation.slice(0, 2).map((item) => (
            <Link key={item.href} href={item.href} className={navLinkStyles}>
              {item.label}
            </Link>
          ))}

          {/* Desktop Services Dropdown */}
          <div className="group relative">
            <Link
              href="/services"
              aria-haspopup="true"
              className={`inline-flex items-center gap-1.5 py-6 ${navLinkStyles}`}
            >
              Services

              <svg
                viewBox="0 0 20 20"
                fill="none"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                aria-hidden="true"
              >
                <path
                  d="m5 7.5 5 5 5-5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            <div className="invisible absolute left-1/2 top-full w-[270px] -translate-x-1/2 translate-y-2 rounded-lg border border-slate/15 bg-white p-2 opacity-0 shadow-[0_12px_35px_rgba(31,44,60,0.12)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              {services.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="block rounded-md px-3.5 py-2.5 text-[14px] font-medium text-slate transition-colors duration-150 hover:bg-slate/5 hover:text-burnt-orange"
                >
                  {service.label}
                </Link>
              ))}
            </div>
          </div>

          <Link href="/contact-us" className={navLinkStyles}>
            Contact
          </Link>
        </nav>

        {/* Desktop Meeting Button */}
        <div className="hidden shrink-0 lg:block">
          <Link
            href="/book-a-meeting"
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-amber px-5 text-[14px] font-semibold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:bg-burnt-orange hover:text-white"
          >
            Book a Meeting
          </Link>
        </div>

        {/* Mobile Navigation */}
        <details ref={mobileMenuRef} className="group lg:hidden">
          <summary
            aria-label="Toggle navigation menu"
            className="flex min-h-10 cursor-pointer list-none items-center justify-center rounded-md border border-slate/20 px-2.5 text-navy transition-colors hover:border-burnt-orange [&::-webkit-details-marker]:hidden"
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="h-4 w-4 transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            >
              <path
                d="M3 6.5h14M3 10h14M3 13.5h14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </summary>

          <div className="absolute inset-x-0 top-full max-h-[calc(100svh-78px)] overflow-y-auto border-b border-slate/15 bg-white px-5 pb-5 pt-2 shadow-[0_16px_30px_rgba(31,44,60,0.12)] sm:px-8">
            <nav aria-label="Mobile navigation" className="flex flex-col">
              <Link
                href="/"
                onClick={closeMobileMenus}
                className="rounded-md px-3 py-3.5 text-[15px] font-medium text-navy transition-colors hover:bg-slate/5 hover:text-burnt-orange"
              >
                Home
              </Link>

              <Link
                href="/about-us"
                onClick={closeMobileMenus}
                className="rounded-md px-3 py-3.5 text-[15px] font-medium text-navy transition-colors hover:bg-slate/5 hover:text-burnt-orange"
              >
                About Us
              </Link>

              {/* Mobile Services Dropdown */}
              <details ref={mobileServicesRef} className="group/services">
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-md px-3 py-3.5 text-[15px] font-medium text-navy transition-colors hover:bg-slate/5 hover:text-burnt-orange [&::-webkit-details-marker]:hidden">
                  Services

                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4 transition-transform duration-200 group-open/services:rotate-180"
                    aria-hidden="true"
                  >
                    <path
                      d="m5 7.5 5 5 5-5"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </summary>

                <div className="ml-3 border-l border-slate/15 py-1 pl-3">
                  {services.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      onClick={closeMobileMenus}
                      className="block rounded-md px-3 py-2.5 text-[14px] text-slate transition-colors hover:text-burnt-orange"
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              </details>

              <Link
                href="/contact-us"
                onClick={closeMobileMenus}
                className="rounded-md px-3 py-3.5 text-[15px] font-medium text-navy transition-colors hover:bg-slate/5 hover:text-burnt-orange"
              >
                Contact
              </Link>

              <Link
                href="/book-a-meeting"
                onClick={closeMobileMenus}
                className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber px-5 text-sm font-semibold text-navy transition-colors hover:bg-burnt-orange hover:text-white"
              >
                Book a Meeting
              </Link>
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}