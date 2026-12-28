"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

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
  "inline-flex items-center rounded-md px-2.5 py-2 text-[15px] font-semibold text-[#1F2C3C] transition-colors duration-200 hover:bg-[#F4F6F8] hover:text-[#C26445]";

export default function Header() {
  const pathname = usePathname();
  const mobileMenuRef = useRef<HTMLDetailsElement | null>(null);
  const mobileServicesRef = useRef<HTMLDetailsElement | null>(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [trackedPathname, setTrackedPathname] = useState(pathname);

  if (trackedPathname !== pathname) {
    setTrackedPathname(pathname);
    if (servicesOpen) {
      setServicesOpen(false);
    }
  }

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
    <header className="relative z-50 w-full border-b border-[#455A65]/15 bg-white">
      <div className="mx-auto grid min-h-[78px] max-w-[1440px] grid-cols-[auto_1fr_auto] items-center gap-4 px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Brand */}
        <Link
          href="/"
          aria-label="AxelTech home"
          onClick={closeMobileMenus}
          className="group flex w-fit shrink-0 flex-col items-start"
        >
          <span
            style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif" }}
            className="text-[27px] font-extrabold leading-none tracking-[-0.055em] text-[#1F2C3C] transition-colors duration-200 group-hover:text-[#C26445]"
          >
            Axel<span className="text-[#C26445]">Tech</span>
            <span className="text-[#F2B544]">.</span>
          </span>

          <span className="mt-1.5 text-[8px] font-semibold tracking-[0.13em] text-[#455A65]">
            Grow with market experts
          </span>
        </Link>

        {/* Desktop Centered Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center justify-center gap-1.5 lg:flex"
        >
          {navigation.slice(0, 2).map((item) => (
            <Link key={item.href} href={item.href} className={navLinkStyles}>
              {item.label}
            </Link>
          ))}

          {/* Desktop Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <div className="inline-flex items-center rounded-md transition-colors duration-200 hover:bg-[#F4F6F8]">
              <Link
                href="/services"
                onClick={() => setServicesOpen(false)}
                className={`inline-flex items-center py-2 pl-2.5 pr-1 text-[15px] font-semibold transition-colors duration-200 ${
                  servicesOpen ? "text-[#C26445]" : "text-[#1F2C3C]"
                }`}
              >
                Services
              </Link>
              <button
                type="button"
                aria-label="Toggle services menu"
                aria-haspopup="true"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((open) => !open)}
                className={`inline-flex items-center py-2 pr-2 pl-0.5 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C26445] ${
                  servicesOpen ? "text-[#C26445]" : "text-[#1F2C3C]"
                }`}
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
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
              </button>
            </div>

            <div
              className={`absolute left-1/2 top-full w-[270px] -translate-x-1/2 rounded-tl-xl rounded-br-xl rounded-tr-md rounded-bl-md border border-[#455A65]/15 bg-white p-2 shadow-[0_12px_35px_rgba(31,44,60,0.12)] transition-all duration-200 ${
                servicesOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible translate-y-2 opacity-0"
              }`}
            >
              {services.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  onClick={() => setServicesOpen(false)}
                  className="block rounded-md px-3.5 py-2.5 text-[14px] font-semibold text-[#455A65] transition-colors duration-150 hover:bg-[#F4F6F8] hover:text-[#C26445]"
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
        <div className="hidden shrink-0 justify-self-end lg:block">
          <Link
            href="/book-a-meeting"
            style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif" }}
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#F2B544] px-5 text-[14px] font-semibold text-[#1F2C3C] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C26445] hover:text-white"
          >
            Book a Meeting
          </Link>
        </div>

        {/* Mobile Navigation */}
        <details ref={mobileMenuRef} className="group col-start-3 justify-self-end lg:hidden">
          <summary
            aria-label="Toggle navigation menu"
            className="flex min-h-10 cursor-pointer list-none items-center justify-center rounded-md border border-[#455A65]/20 px-2.5 text-[#1F2C3C] transition-colors hover:border-[#C26445] [&::-webkit-details-marker]:hidden"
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

          <div className="absolute inset-x-0 top-full max-h-[calc(100svh-78px)] overflow-y-auto border-b border-[#455A65]/15 bg-white px-5 pb-5 pt-2 shadow-[0_16px_30px_rgba(31,44,60,0.12)] sm:px-8">
            <nav aria-label="Mobile navigation" className="flex flex-col">
              <Link
                href="/"
                onClick={closeMobileMenus}
                className="rounded-md px-3 py-3.5 text-[15px] font-medium text-[#1F2C3C] transition-colors hover:bg-[#F4F6F8] hover:text-[#C26445]"
              >
                Home
              </Link>

              <Link
                href="/about-us"
                onClick={closeMobileMenus}
                className="rounded-md px-3 py-3.5 text-[15px] font-medium text-[#1F2C3C] transition-colors hover:bg-[#F4F6F8] hover:text-[#C26445]"
              >
                About Us
              </Link>

              {/* Mobile Services Dropdown */}
              <details ref={mobileServicesRef} className="group/services">
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-md px-3 py-3.5 text-[15px] font-medium text-[#1F2C3C] transition-colors hover:bg-[#F4F6F8] hover:text-[#C26445] [&::-webkit-details-marker]:hidden">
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

                <div className="ml-3 border-l border-[#455A65]/15 py-1 pl-3">
                  {services.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      onClick={closeMobileMenus}
                      className="block rounded-md px-3 py-2.5 text-[14px] font-semibold text-[#455A65] transition-colors hover:text-[#C26445]"
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              </details>

              <Link
                href="/contact-us"
                onClick={closeMobileMenus}
                className="rounded-md px-3 py-3.5 text-[15px] font-medium text-[#1F2C3C] transition-colors hover:bg-[#F4F6F8] hover:text-[#C26445]"
              >
                Contact
              </Link>

              <Link
                href="/book-a-meeting"
                onClick={closeMobileMenus}
                className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#F2B544] px-5 text-sm font-semibold text-[#1F2C3C] transition-colors hover:bg-[#C26445] hover:text-white"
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