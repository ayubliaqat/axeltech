
import Link from "next/link";

const services = [
  { label: "Web Development", href: "/services/web-development" },
  { label: "SEO", href: "/services/seo" },
  { label: "Ads Campaigns", href: "/services/ads-campaigns" },
  { label: "E-commerce Development", href: "/services/ecommerce-development" },
  { label: "Social Media Marketing", href: "/services/social-media-marketing" },
  { label: "Branding & Creative Design", href: "/services/branding-creative-design" },
  { label: "Custom Software Development", href: "/services/custom-software-development" },
];

const companyLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Book a Meeting", href: "/book-a-meeting" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-navy text-white">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 py-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_0.8fr] lg:gap-20 lg:py-14">
          {/* Brand */}
          <div className="max-w-[340px]">
            <Link
              href="/"
              aria-label="AxelTech home"
              className="inline-flex flex-col"
            >
              <span className="text-[30px] font-extrabold leading-none tracking-[-0.06em] text-white">
                Axel<span className="text-burnt-orange">Tech</span>
                <span className="text-amber">.</span>
              </span>

              <span className="mt-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-white/55">
                Digital & Technology
              </span>
            </Link>

            <p className="mt-5 max-w-[320px] text-[14px] leading-7 text-white/65">
              We help businesses build meaningful digital experiences,
              connect with the right audiences, and grow through technology.
            </p>

            <Link
              href="/contact-us"
              className="mt-5 inline-flex text-[13px] font-semibold text-amber transition-colors duration-200 hover:text-white"
            >
              Let’s talk about your project
            </Link>
          </div>

          {/* Services */}
          <nav aria-label="Footer services">
            <h3 className="font-semibold tracking-wide text-white">
              Our Services
            </h3>

            <ul className="mt-5 space-y-3">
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
          <nav aria-label="Footer company links">
            <h3 className="font-semibold tracking-wide text-white">
              Company
            </h3>

            <ul className="mt-5 space-y-3">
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
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] leading-5 text-white/50">
            © 2026 AxelTech. All rights reserved.
          </p>

          <p className="text-[12px] font-medium tracking-wide text-white/55">
            Built to move businesses forward
            <span className="text-amber">.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
