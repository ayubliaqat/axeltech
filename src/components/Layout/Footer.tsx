import Link from "next/link";

const services = [
  { label: "Web Development", href: "/services/web-development" },
  { label: "SEO", href: "/services/seo" },
  { label: "Ads Campaigns", href: "/services/ads-campaigns" },
  { label: "E-commerce Development", href: "/services/ecommerce-development" },
  { label: "Social Media Marketing", href: "/services/social-media-marketing" },
  {
    label: "Branding & Creative Design",
    href: "/services/branding-creative-design",
  },
  {
    label: "Custom Software Development",
    href: "/services/custom-software-development",
  },
];

const companyLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Book a Meeting", href: "/book-a-meeting" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

/* TODO: replace with your real details */
const contact = {
  address: "123 Business Street, Your City, Country",
  phone: "+00 000 0000000",
  phoneHref: "tel:+000000000000",
  email: "info@axeltech.com",
};

const contactItemStyles =
  "group flex items-start gap-3 text-[13px] leading-5 text-white/65 transition-colors duration-200 hover:text-amber";

const iconWrapStyles =
  "mt-[1px] flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5 text-amber transition-colors duration-200 group-hover:border-amber/40 group-hover:bg-amber/10";

export default function Footer() {
  return (
    <footer className="w-full bg-navy text-white">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.8fr_1.1fr] lg:gap-12 lg:py-14 xl:gap-16">
          {/* Brand */}
          <div className="flex w-full flex-col items-start text-left sm:col-span-2 lg:col-span-1 lg:max-w-[340px]">
            <Link
              href="/"
              aria-label="AxelTech home"
              className="inline-flex flex-col items-start"
            >
              <span className="text-[30px] font-extrabold leading-none tracking-[-0.06em] text-white">
                Axel<span className="text-burnt-orange">Tech</span>
                <span className="text-amber">.</span>
              </span>

              <span className="mt-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-white/55">
                Grow with market experts
              </span>
            </Link>

            <p className="mt-5 max-w-[320px] text-[14px] leading-7 text-white/65 sm:max-w-2xl lg:max-w-[320px]">
              We design and build high-performing websites, run data-driven
              marketing campaigns, and create digital experiences that attract
              the right customers and turn them into long-term growth. From your
              first idea to launch and beyond, our team works as an extension of
              yours.
            </p>

            <Link
              href="/contact-us"
              className="mt-8 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-amber px-6 text-[14px] font-semibold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:bg-white sm:w-auto"
            >
              Let’s talk about your project
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Services */}
          <nav aria-label="Footer services" className="text-left">
            <h3 className="font-semibold tracking-wide text-white">
              Our Services
            </h3>

            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 sm:block sm:space-y-3">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="inline-block text-[13px] leading-5 text-white/65 transition-colors duration-200 hover:text-amber"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Footer company links" className="text-left">
            <h3 className="font-semibold tracking-wide text-white">Company</h3>

            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 sm:block sm:space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block text-[13px] leading-5 text-white/65 transition-colors duration-200 hover:text-amber"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="text-left sm:col-span-2 lg:col-span-1">
            <h3 className="font-semibold tracking-wide text-white">
              Contact Us
            </h3>

            <ul className="mt-5 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-x-10 lg:flex-col lg:gap-4">
              {/* Address */}
              <li>
                <div className={contactItemStyles}>
                  <span className={iconWrapStyles}>
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <address className="max-w-[240px] pt-1.5 not-italic">
                    {contact.address}
                  </address>
                </div>
              </li>

              {/* Phone */}
              <li>
                <a href={contact.phoneHref} className={contactItemStyles}>
                  <span className={iconWrapStyles}>
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
                    </svg>
                  </span>
                  <span className="pt-1.5">{contact.phone}</span>
                </a>
              </li>

              {/* Email */}
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className={contactItemStyles}
                >
                  <span className={iconWrapStyles}>
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </span>
                  <span className="break-all pt-1.5">{contact.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className=" items-center gap-3 py-5 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <div className="flex flex-col items-center gap-3 py-5 text-center">
            <p className="text-[12px] leading-5 text-white/50">
              © 2026 AxelTech. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
