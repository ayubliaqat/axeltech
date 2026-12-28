import type { Metadata } from "next";
import LegalPageHero from "@/components/Legal/LegalPageHero";

export const metadata: Metadata = {
  title: "Terms & Conditions | AxelTech",
  description:
    "Review the Terms and Conditions governing your use of the AxelTech website and engagement of our web development, SEO, advertising, e-commerce, social media, branding, and custom software services.",
};

export default function TermsAndConditionPage() {
  return (
    <main className="w-full bg-white">
      <LegalPageHero
        title="Terms & Conditions"
        lastUpdated="December 28, 2026"
      />

      <article className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-16 lg:px-12 lg:py-20">
        <div className="max-w-4xl space-y-12 text-base leading-relaxed text-[#455A65]">
          {/* 1. Introduction and Acceptance of Terms */}
          <section id="introduction" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              1. Introduction and Acceptance of Terms
            </h2>
            <p>
              These Terms and Conditions (&quot;Terms&quot;) govern your access
              to and use of the AxelTech website (
              <span className="font-medium text-[#1F2C3C]">
                [WEBSITE_URL]
              </span>
              ) and set forth the general terms under which AxelTech provides
              digital marketing and software development services.
            </p>
            <p>
              By accessing this website, submitting an inquiry, or engaging
              AxelTech for services, you agree to be bound by these Terms. If
              you do not agree with any part of these Terms, please discontinue
              use of our website. Where a separate written Service Agreement,
              Proposal, or Statement of Work (&quot;SOW&quot;) is executed
              between AxelTech and a client, the terms of that signed agreement
              will prevail in the event of any conflict with these general
              Terms.
            </p>
          </section>

          {/* 2. About AxelTech */}
          <section id="about-axeltech" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              2. About AxelTech
            </h2>
            <p>
              AxelTech is a digital marketing and software development agency
              offering strategy, design, engineering, and growth solutions for
              businesses and organizations.
            </p>
            <p>
              Legal Entity Details:{" "}
              <span className="font-medium text-[#1F2C3C]">
                [LEGAL_ENTITY_NAME / REGISTRATION DETAILS]
              </span>
              , operating from{" "}
              <span className="font-medium text-[#1F2C3C]">
                [BUSINESS_ADDRESS]
              </span>
              .
            </p>
          </section>

          {/* 3. Services We Provide */}
          <section id="services-we-provide" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              3. Services We Provide
            </h2>
            <p>
              AxelTech offers a range of professional digital services, which
              may include:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong className="font-semibold text-[#1F2C3C]">
                  Web Development:
                </strong>{" "}
                Design, engineering, optimization, and maintenance of corporate
                websites, landing pages, and web applications.
              </li>
              <li>
                <strong className="font-semibold text-[#1F2C3C]">SEO:</strong>{" "}
                Search engine optimization audits, technical SEO, on-page
                optimization, content strategy, and organic growth initiatives.
              </li>
              <li>
                <strong className="font-semibold text-[#1F2C3C]">
                  Ads Campaigns:
                </strong>{" "}
                Planning, setup, management, and optimization of paid
                advertising campaigns across digital ad platforms.
              </li>
              <li>
                <strong className="font-semibold text-[#1F2C3C]">
                  E-commerce Development:
                </strong>{" "}
                Custom online storefronts, product catalog architecture,
                checkout integrations, and storefront optimization.
              </li>
              <li>
                <strong className="font-semibold text-[#1F2C3C]">
                  Social Media Marketing:
                </strong>{" "}
                Social media strategy, content planning, campaign execution, and
                performance reporting.
              </li>
              <li>
                <strong className="font-semibold text-[#1F2C3C]">
                  Branding &amp; Creative Design:
                </strong>{" "}
                Brand identity systems, visual guidelines, logos, marketing
                assets, and UI/UX design.
              </li>
              <li>
                <strong className="font-semibold text-[#1F2C3C]">
                  Custom Software Development:
                </strong>{" "}
                Bespoke web-based tools, internal platforms, API integrations,
                and scalable software solutions.
              </li>
            </ul>
            <p>
              The exact scope, deliverables, and pricing for any engagement will
              be defined in a written proposal, quote, or Statement of Work.
            </p>
          </section>

          {/* 4. Website Usage */}
          <section id="website-usage" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              4. Website Usage
            </h2>
            <p>
              You are granted a limited, non-exclusive, revocable license to
              access and view our website for informational and legitimate
              business purposes. You may not reproduce, republish, scrape,
              redistribute, or exploit any portion of the website or its content
              for commercial purposes without prior written consent from
              AxelTech.
            </p>
          </section>

          {/* 5. User Responsibilities */}
          <section id="user-responsibilities" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              5. User Responsibilities
            </h2>
            <p>When using our website, you agree not to:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Use the website for any unlawful, fraudulent, or malicious
                purpose.
              </li>
              <li>
                Submit false, misleading, or unauthorized information through
                any form or booking system.
              </li>
              <li>
                Attempt to gain unauthorized access to our servers, systems,
                source code, or administrative interfaces.
              </li>
              <li>
                Introduce viruses, malware, automated scraping scripts, or any
                material that could disrupt or degrade website performance.
              </li>
            </ul>
          </section>

          {/* 6. Project Scope and Requirements */}
          <section id="project-scope" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              6. Project Scope and Requirements
            </h2>
            <p>
              Every client project is governed by an agreed scope of work
              outlining specific deliverables, technical requirements,
              platforms, and milestones. Any features, integrations, marketing
              channels, or design assets not explicitly documented in the
              approved proposal or SOW are considered outside the project scope.
            </p>
          </section>

          {/* 7. Quotes, Pricing and Payments */}
          <section id="quotes-pricing-payments" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              7. Quotes, Pricing and Payments
            </h2>
            <p>
              All quotes and proposals issued by AxelTech are based on the
              information available at the time of preparation and remain valid
              for{" "}
              <span className="font-medium text-[#1F2C3C]">
                [QUOTE_VALIDITY_PERIOD]
              </span>
              . Project fees, milestone schedules, retainer terms, and accepted
              payment methods will be specified in the applicable invoice or
              service agreement.
            </p>
            <p>
              <strong className="font-semibold text-[#1F2C3C]">
                Advertising Budgets &amp; Third-Party Costs:
              </strong>{" "}
              Unless explicitly stated otherwise in writing, paid advertising
              spend, domain registrations, web hosting, software licenses, stock
              assets, and third-party API fees are separate from AxelTech&apos;s
              agency service fees and remain the sole financial responsibility
              of the client.
            </p>
            <p>
              <span className="font-medium text-[#1F2C3C]">
                [CONFIRM PAYMENT &amp; REFUND TERMS: Insert AxelTech&apos;s
                payment schedule, late-payment terms, and refund/cancellation
                policy here.]
              </span>
            </p>
          </section>

          {/* 8. Revisions and Additional Work */}
          <section id="revisions-and-additional-work" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              8. Revisions and Additional Work
            </h2>
            <p>
              The number of included revision rounds (if applicable) will be
              specified in your project proposal or SOW. Requests that exceed
              the agreed revision rounds, alter previously approved concepts, or
              introduce new functionality outside the original scope may require
              a written change request and will be quoted separately before work
              commences.
            </p>
          </section>

          {/* 9. Project Timelines and Delays */}
          <section id="project-timelines" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              9. Project Timelines and Delays
            </h2>
            <p>
              Estimated project timelines and launch dates are provided in good
              faith and depend on timely feedback, approvals, content delivery,
              and access credentials from the client. Delays caused by late
              client responses, incomplete materials, third-party outages, or
              scope changes may extend the delivery schedule accordingly.
            </p>
          </section>

          {/* 10. Client Responsibilities */}
          <section id="client-responsibilities" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              10. Client Responsibilities
            </h2>
            <p>To enable timely and successful project delivery, clients agree to:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Provide accurate, complete, and legally cleared content,
                branding assets, copy, images, and technical access required for
                the project.
              </li>
              <li>
                Designate a primary point of contact authorized to provide
                feedback and approvals.
              </li>
              <li>
                Review deliverables promptly and communicate consolidated
                feedback within agreed timelines.
              </li>
              <li>
                Ensure that all client-provided materials do not infringe upon
                any third-party intellectual property, privacy, or regulatory
                rights.
              </li>
            </ul>
          </section>

          {/* 11. Intellectual Property Rights */}
          <section id="intellectual-property" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              11. Intellectual Property Rights
            </h2>
            <p>
              Upon receipt of full and final payment for the applicable project
              or deliverable—and subject to the terms of the governing Service
              Agreement—ownership rights in the final, custom deliverables
              created specifically for the client will be transferred to the
              client, excluding any pre-existing tools, code libraries,
              frameworks, templates, or proprietary methodologies owned by
              AxelTech or third parties.
            </p>
            <p>
              Third-party software, open-source components, fonts, and stock
              media remain governed by their respective licenses. Unless
              otherwise agreed in writing under a non-disclosure agreement,
              AxelTech reserves the right to display completed work in its
              portfolio and marketing materials{" "}
              <span className="font-medium text-[#1F2C3C]">
                [CONFIRM PORTFOLIO RIGHTS]
              </span>
              .
            </p>
          </section>

          {/* 12. Website Content and Materials */}
          <section id="website-content" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              12. Website Content and Materials
            </h2>
            <p>
              All content displayed on the AxelTech website—including text,
              graphics, logos, icons, code, layouts, and visual design—is the
              property of AxelTech or its licensors and is protected by
              applicable intellectual property laws. All trademarks and brand
              names mentioned on the website belong to their respective owners.
            </p>
          </section>

          {/* 13. Third-Party Services and Tools */}
          <section id="third-party-services" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              13. Third-Party Services and Tools
            </h2>
            <p>
              Client projects and marketing campaigns frequently rely on
              third-party platforms such as search engines, social media
              networks, ad networks, hosting providers, CMS platforms, payment
              gateways, and APIs. AxelTech does not control and is not
              responsible for outages, algorithm updates, account suspensions,
              policy changes, pricing adjustments, or service discontinuations
              enforced by third-party providers.
            </p>
          </section>

          {/* 14. Confidentiality */}
          <section id="confidentiality" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              14. Confidentiality
            </h2>
            <p>
              Both AxelTech and the client agree to treat non-public business,
              technical, financial, and strategic information shared during an
              engagement as confidential and to use it solely for the purpose of
              performing or receiving the agreed services. Confidentiality
              obligations do not apply to information that is publicly
              available, already lawfully known, independently developed, or
              required to be disclosed by law.
            </p>
          </section>

          {/* 15. Warranties and Disclaimers */}
          <section id="warranties-and-disclaimers" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              15. Warranties and Disclaimers
            </h2>
            <p>
              Our website and its content are provided on an &quot;as is&quot;
              and &quot;as available&quot; basis without warranties of any kind,
              either express or implied. While AxelTech strives to deliver high-
              quality engineering, design, and marketing services using
              industry-standard practices:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong className="font-semibold text-[#1F2C3C]">
                  No Guaranteed SEO or Marketing Results:
                </strong>{" "}
                We do not guarantee specific search engine rankings, organic
                traffic volumes, ad conversion rates, return on ad spend
                (ROAS), or revenue outcomes, as these depend on external
                algorithms, market competition, budgets, and user behavior
                beyond our control.
              </li>
              <li>
                We do not warrant that our website will always be uninterrupted,
                error-free, or free of harmful components.
              </li>
            </ul>
          </section>

          {/* 16. Limitation of Liability */}
          <section id="limitation-of-liability" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              16. Limitation of Liability
            </h2>
            <p>
              To the fullest extent permitted by applicable law, AxelTech, its
              founders, employees, and contractors shall not be liable for any
              indirect, incidental, special, consequential, or punitive damages,
              including loss of profits, revenue, data, or business
              opportunities arising out of or related to your use of our website
              or services.
            </p>
            <p>
              <span className="font-medium text-[#1F2C3C]">
                [CONFIRM LIABILITY CAP: Specify any maximum liability cap under
                your governing service agreements if applicable.]
              </span>
            </p>
          </section>

          {/* 17. Indemnification */}
          <section id="indemnification" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              17. Indemnification
            </h2>
            <p>
              You agree to indemnify and hold harmless AxelTech and its team
              from and against any claims, liabilities, damages, losses, or
              reasonable expenses arising out of your breach of these Terms,
              your misuse of our website, or any client-supplied content,
              materials, or instructions that infringe the rights of a third
              party or violate applicable law.
            </p>
          </section>

          {/* 18. Suspension and Termination */}
          <section id="suspension-and-termination" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              18. Suspension and Termination
            </h2>
            <p>
              We reserve the right to restrict or terminate access to our
              website if you violate these Terms or engage in harmful activity.
              For active client engagements, either party may terminate a
              project or retainer in accordance with the notice period and
              termination clauses set out in the governing Service Agreement.
              Upon termination, the client remains responsible for payment for
              all work performed and approved expenses incurred up to the
              effective date of termination.
            </p>
          </section>

          {/* 19. Privacy and Data Protection */}
          <section id="privacy-and-data-protection" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              19. Privacy and Data Protection
            </h2>
            <p>
              Your use of our website and submission of personal information
              are also governed by our{" "}
              <a
                href="/privacy-policy"
                className="font-medium text-[#1F2C3C] underline underline-offset-4 hover:text-[#455A65]"
              >
                Privacy Policy
              </a>
              , which explains how we collect, use, and safeguard personal data.
            </p>
          </section>

          {/* 20. Changes to These Terms */}
          <section id="changes-to-terms" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              20. Changes to These Terms
            </h2>
            <p>
              AxelTech reserves the right to modify or update these Terms at any
              time to reflect changes in our services, business operations, or
              legal obligations. Updated Terms will be posted on this page with
              a revised &quot;Last Updated&quot; date. Continued use of our
              website after changes are posted constitutes acceptance of the
              revised Terms.
            </p>
          </section>

          {/* 21. Governing Law and Jurisdiction */}
          <section id="governing-law" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              21. Governing Law and Jurisdiction
            </h2>
            <p>
              These Terms shall be governed by and construed in accordance with
              the laws of{" "}
              <span className="font-medium text-[#1F2C3C]">
                [GOVERNING_JURISDICTION]
              </span>
              , without regard to conflict-of-law principles. Any disputes
              arising out of or relating to these Terms or our website shall be
              subject to the exclusive jurisdiction of the courts located in{" "}
              <span className="font-medium text-[#1F2C3C]">
                [CITY / STATE / COUNTRY]
              </span>
              .
            </p>
          </section>

          {/* 22. Contact Information */}
          <section id="contact-information" className="space-y-4">
            <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold tracking-tight text-[#1F2C3C] md:text-2xl">
              22. Contact Information
            </h2>
            <p>
              If you have any questions regarding these Terms and Conditions,
              please contact us at:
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