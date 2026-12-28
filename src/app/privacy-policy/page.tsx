import type { Metadata } from "next";
import LegalPageHero from "@/components/Legal/LegalPageHero";

export const metadata: Metadata = {
  title: "Privacy Policy | AxelTech",
  description:
    "Read AxelTech's Privacy Policy to understand how we collect, use, store, and protect your personal information when you visit our website or use our digital agency services.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="w-full bg-white">
      <LegalPageHero title="Privacy Policy" lastUpdated="December 28, 2026" />

      <article className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-16 lg:px-12 lg:py-20">
        <div className="max-w-4xl space-y-12 text-base leading-relaxed text-[#455A65]">
          {/* 1. Introduction */}
          <section id="introduction" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              1. Introduction
            </h2>
            <p>
              Welcome to AxelTech (&quot;AxelTech,&quot; &quot;we,&quot;
              &quot;our,&quot; or &quot;us&quot;). We are committed to
              respecting your privacy and safeguarding the personal information
              you share with us when you visit our website (
              <span className="font-medium text-[#1F2C3C]">
                [WEBSITE_URL]
              </span>
              ), communicate with our team, or engage us for digital marketing,
              branding, or software development services.
            </p>
            <p>
              This Privacy Policy explains what information we collect, how we
              use and protect it, when it may be shared, and the rights you have
              regarding your personal data. By accessing our website or
              submitting information to us, you acknowledge that you have read
              and understood this Privacy Policy.
            </p>
          </section>

          {/* 2. Information We Collect */}
          <section id="information-we-collect" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              2. Information We Collect
            </h2>
            <p>
              Depending on how you interact with AxelTech, we may collect
              information directly from you as well as technical information
              collected automatically through your browser or device. This
              includes:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Personal and contact information you voluntarily submit through
                our website forms, booking tools, or direct communications.
              </li>
              <li>
                Project, business, and inquiry details provided when requesting
                a consultation, proposal, or service agreement.
              </li>
              <li>
                Technical and usage data generated automatically when you browse
                our website.
              </li>
            </ul>
          </section>

          {/* 3. Personal Information */}
          <section id="personal-information" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              3. Personal Information
            </h2>
            <p>
              When you contact us, schedule a meeting, request a quote, or
              become a client, we may ask you to provide certain personally
              identifiable information, which may include:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Full name and job title.</li>
              <li>Email address and phone number.</li>
              <li>Company or organization name and website URL.</li>
              <li>
                Project specifications, goals, timelines, and budget estimates.
              </li>
              <li>
                Billing contact details and invoicing information required to
                administer active service agreements (we do not store full
                payment card numbers on our servers unless explicitly stated in
                a separate payment processor notice).
              </li>
              <li>
                Any additional information you choose to include in emails,
                chat messages, or uploaded project briefs.
              </li>
            </ul>
          </section>

          {/* 4. Automatically Collected Information */}
          <section
            id="automatically-collected-information"
            className="space-y-4"
          >
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              4. Automatically Collected Information
            </h2>
            <p>
              When you visit our website, certain standard technical data may be
              logged automatically by our hosting infrastructure or analytics
              tools (if enabled) to help ensure website stability, security, and
              performance. Such data may include:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Internet Protocol (IP) address.</li>
              <li>Browser type, version, and language settings.</li>
              <li>Operating system and device type (desktop, tablet, mobile).</li>
              <li>
                Pages viewed, time spent on pages, and referring website URLs.
              </li>
              <li>Date and time stamps of your visits.</li>
            </ul>
          </section>

          {/* 5. Cookies and Tracking Technologies */}
          <section id="cookies-and-tracking" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              5. Cookies and Tracking Technologies
            </h2>
            <p>
              Our website may use cookies, local storage, or similar standard
              web technologies to support core site functionality, remember user
              preferences, and understand overall site traffic patterns.
            </p>
            <p>
              <span className="font-medium text-[#1F2C3C]">
                [CONFIRM TRACKING TECHNOLOGIES: Specify exact cookies,
                analytics tools, or advertising pixels used by AxelTech, if any,
                such as essential session cookies, Google Analytics, or Meta
                Pixel.]
              </span>
            </p>
            <p>
              You can control or disable cookies at any time through your web
              browser settings. Please note that disabling certain essential
              cookies may affect the functionality or display of some portions
              of our website.
            </p>
          </section>

          {/* 6. How We Use Your Information */}
          <section id="how-we-use-information" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              6. How We Use Your Information
            </h2>
            <p>
              AxelTech uses the information we collect for legitimate business
              purposes, including:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Responding to your inquiries, consultation requests, and
                support messages.
              </li>
              <li>
                Preparing project proposals, scopes of work, and service quotes.
              </li>
              <li>
                Delivering, managing, and improving our web development, SEO,
                advertising, e-commerce, social media marketing, branding, and
                custom software development services.
              </li>
              <li>
                Scheduling meetings, sending project updates, and issuing
                invoices or administrative notices.
              </li>
              <li>
                Maintaining website security, preventing spam or unauthorized
                activity, and diagnosing technical issues.
              </li>
              <li>
                Complying with applicable legal, tax, and regulatory
                obligations.
              </li>
            </ul>
          </section>

          {/* 7. How We Share Information */}
          <section id="how-we-share-information" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              7. How We Share Information
            </h2>
            <p>
              We do not sell, rent, or trade your personal information to third
              parties. We may share your information only in the following
              limited circumstances:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong className="font-semibold text-[#1F2C3C]">
                  Service Providers &amp; Collaborators:
                </strong>{" "}
                With trusted hosting providers, scheduling platforms, email
                services, or vetted contractors who assist us in operating our
                website or fulfilling a client project, subject to appropriate
                confidentiality obligations.
              </li>
              <li>
                <strong className="font-semibold text-[#1F2C3C]">
                  Legal Requirements:
                </strong>{" "}
                When required to do so by law, subpoena, court order, or valid
                governmental request.
              </li>
              <li>
                <strong className="font-semibold text-[#1F2C3C]">
                  Protection of Rights:
                </strong>{" "}
                To protect the rights, property, or safety of AxelTech, our
                clients, or the public, including preventing fraud or security
                incidents.
              </li>
              <li>
                <strong className="font-semibold text-[#1F2C3C]">
                  Business Transfers:
                </strong>{" "}
                In connection with a merger, acquisition, restructuring, or sale
                of business assets, in which case we will take reasonable steps
                to notify affected users.
              </li>
            </ul>
          </section>

          {/* 8. Third-Party Services and Integrations */}
          <section id="third-party-services" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              8. Third-Party Services and Integrations
            </h2>
            <p>
              Our website and agency workflows may integrate with third-party
              tools for hosting, appointment scheduling, communication, payment
              processing, analytics, or project delivery.
            </p>
            <p>
              <span className="font-medium text-[#1F2C3C]">
                [CONFIRM THIRD-PARTY INTEGRATIONS: List confirmed third-party
                providers used on the AxelTech website, such as your hosting
                provider, scheduling tool, email service, CRM, or payment
                gateway.]
              </span>
            </p>
            <p>
              Third-party services operate under their own privacy policies and
              terms of service. We encourage you to review the privacy notices
              of any external platform you interact with through our site.
            </p>
          </section>

          {/* 9. Data Storage and Security */}
          <section id="data-storage-and-security" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              9. Data Storage and Security
            </h2>
            <p>
              We implement reasonable administrative, technical, and
              organizational safeguards designed to protect personal information
              against unauthorized access, alteration, disclosure, or
              destruction. Access to client and inquiry data is restricted to
              authorized personnel and collaborators with a legitimate need to
              know.
            </p>
            <p>
              However, no method of electronic transmission over the internet or
              method of digital storage is completely secure. While we strive to
              use commercially reasonable practices to protect your personal
              information, we cannot guarantee absolute security.
            </p>
          </section>

          {/* 10. Data Retention */}
          <section id="data-retention" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              10. Data Retention
            </h2>
            <p>
              We retain personal information only for as long as reasonably
              necessary to fulfill the purposes for which it was collected,
              including providing our services, maintaining project records,
              resolving disputes, enforcing agreements, and complying with
              applicable legal, accounting, or tax obligations.
            </p>
            <p>
              <span className="font-medium text-[#1F2C3C]">
                [CONFIRM RETENTION PERIOD: Insert AxelTech&apos;s specific
                retention timeline for inquiry records, client files, and
                invoicing data if defined.]
              </span>
            </p>
          </section>

          {/* 11. Your Privacy Rights */}
          <section id="your-privacy-rights" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              11. Your Privacy Rights
            </h2>
            <p>
              Depending on your location and applicable data protection laws,
              you may have the right to:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Request access to the personal information we hold about you.</li>
              <li>
                Request correction or updating of inaccurate or incomplete
                information.
              </li>
              <li>
                Request deletion of your personal information, subject to legal
                or contractual retention obligations.
              </li>
              <li>
                Object to or request restriction of certain types of data
                processing.
              </li>
              <li>
                Withdraw consent where our processing is based on your consent.
              </li>
            </ul>
            <p>
              To exercise any of these rights, please contact us using the
              details provided in the Contact Information section below. We may
              need to verify your identity before fulfilling certain requests.
            </p>
          </section>

          {/* 12. International Data Transfers */}
          <section id="international-data-transfers" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              12. International Data Transfers
            </h2>
            <p>
              AxelTech works with clients and service providers who may be
              located in different countries. As a result, your information may
              be processed, stored, or accessed outside your country of
              residence, where data protection laws may differ from those in
              your jurisdiction. Where applicable, we take reasonable steps to
              ensure that personal data continues to receive appropriate
              protection in line with this Privacy Policy.
            </p>
          </section>

          {/* 13. Children's Privacy */}
          <section id="childrens-privacy" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              13. Children&apos;s Privacy
            </h2>
            <p>
              Our website and services are intended for businesses and adults
              and are not directed at individuals under the age of 18 (or the
              applicable age of digital consent in your jurisdiction). We do not
              knowingly collect personal information from children. If you
              believe a child has provided us with personal data, please contact
              us so we can promptly remove it.
            </p>
          </section>

          {/* 14. External Links */}
          <section id="external-links" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              14. External Links
            </h2>
            <p>
              Our website may contain links to third-party websites, portfolios,
              social media profiles, or external resources. AxelTech is not
              responsible for the privacy practices, security, or content of any
              third-party websites. Clicking an external link means you are
              leaving our website and should review the privacy policy of the
              destination site.
            </p>
          </section>

          {/* 15. Changes to This Privacy Policy */}
          <section id="changes-to-policy" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              15. Changes to This Privacy Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time to reflect
              changes in our business practices, technologies, or legal
              requirements. When we make updates, we will revise the &quot;Last
              Updated&quot; date displayed at the top of this page. We encourage
              you to review this page periodically to stay informed about how we
              protect your information.
            </p>
          </section>

          {/* 16. Contact Information */}
          <section id="contact-information" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              16. Contact Information
            </h2>
            <p>
              If you have any questions, concerns, or requests regarding this
              Privacy Policy or how your personal information is handled, please
              contact us at:
            </p>
            <div className="space-y-1 pl-1">
              <p className="font-semibold text-[#1F2C3C]">AxelTech</p>
              <p>Legal Entity Name: [LEGAL_ENTITY_NAME]</p>
              <p>Email: [CONTACT_EMAIL]</p>
              <p>Phone: [CONTACT_PHONE]</p>
              <p>Address: [BUSINESS_ADDRESS]</p>
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}