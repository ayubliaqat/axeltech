
import Link from "next/link";

const services = [
  { label: "Web Development", href: "/services/web-development" },
  { label: "SEO", href: "/services/seo" },
  { label: "Ads Campaigns", href: "/services/ads-campaigns" },
  { label: "E-commerce Development", href: "/services/ecommerce-development" },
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
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.8fr] lg:gap-16 lg:py-14">
          {/* Brand */}
          <div className="max-w-sm">
            <Link
              href="/"
              aria-label="AxelTech home"
              className="inline-flex flex-col"
            >
              <span
                className="text-[34px] font-extrabold leading-none tracking-[-0.065em]"
                style={{
                  textShadow:
                    "0 1px 0 rgba(255,255,255,0.15), 0 3px 2px rgba(0,0,0,0.2)",
                }}
              >
                AxelTech<span className="text-amber">.</span>
              </span>

              <span className="mt-2 text-[9px] font-semibold uppercase tracking-[0.17em] text-white/60">
                Technology That Moves You Forward
              </span>
            </Link>

            <p className="mt-5 text-sm leading-7 text-white/65">
              We help businesses build meaningful digital experiences,
              connect with the right audiences, and grow through technology.
            </p>

            <Link
              href="/contact-us"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber transition-colors duration-200 hover:text-white"
            >
              Let’s talk about your project
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          {/* Services */}
          <nav aria-label="Footer services">
            <h3 className="font-semibold text-white">
              Our Services
            </h3>

            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-sm leading-6 text-white/65 transition-colors duration-200 hover:text-amber"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Footer company links">
            <h3 className="font-semibold text-white">
              Company
            </h3>

            <ul className="mt-5 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm leading-6 text-white/65 transition-colors duration-200 hover:text-amber"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 border-t border-white/10 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-6 text-white/50">
            © 2026 AxelTech. All rights reserved.
          </p>

          <p className="text-xs font-medium text-white/60">
            Built to move businesses forward
            <span className="text-amber">.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
