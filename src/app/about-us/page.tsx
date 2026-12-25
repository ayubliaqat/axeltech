import CeoMessageSection from "@/components/About/CeoMessageSection";
import HowWeWorkSection from "@/components/About/HowWeWorkSection";
import WhoWeAreSection from "@/components/About/OurMissionAndVision";
import TrustSection from "@/components/About/WhyClientTrustUs";
import FinalCTA from "@/components/Landing_Page_Common/CtaSection";
import FaqSection, { type FaqItem } from "@/components/Home/FaqSection";
import Testimonials from "@/components/Home/Testimonials";
import WaveHeroSection from "@/components/Landing_Page_Common/Landing_Hero";

const aboutFaqs: FaqItem[] = [
  {
    question: "Who is AxelTech?",
    answer:
      "AxelTech is a digital marketing and software agency that brings strategy, design, technology and marketing together.",
  },
  {
    question: "What makes AxelTech different?",
    answer:
      "One team handles your website and your marketing, so both work towards the same goals.",
  },
  {
    question: "How do you work with clients?",
    answer:
      "We start by learning your goals, agree a plan, then design, build and improve it with your feedback.",
  },
  {
    question: "What kind of businesses do you work with?",
    answer:
      "We work with businesses that want a stronger online presence and more enquiries, whether they're starting fresh or improving what they have.",
  },
  {
    question: "Will we be involved during the project?",
    answer:
      "Yes. We share progress at key stages so you can give feedback before we move on.",
  },
  {
    question: "Do you stay with us after launch?",
    answer:
      "Yes. We offer ongoing support for updates, fixes and improvements.",
  },
  {
    question: "How can we start working together?",
    answer: "Book a meeting or contact us, and tell us what you're building.",
  },
];

export default function AboutUs() {
  return (
    <main>
      <WaveHeroSection
        title="About AxelTech"
        description="AxelTech brings strategy, design, technology and marketing together in one team. We build fast, search-ready websites, run focused ad campaigns and explain every step in plain words, then stay with you as your business grows."
        buttonLabel="Book a meeting"
        href="/contact-us"
      />
      <CeoMessageSection />
      <WhoWeAreSection />
      <Testimonials />
      <TrustSection />
      <FinalCTA
        id="about-cta"
        title="Building digital systems that last"
        description="From strategy and web engineering to search and paid growth, our team is ready to help."
        actions={[
          { label: "Contact us", href: "/contact-us", variant: "primary" },
          {
            label: "Our services",
            href: "/services",
            variant: "secondary",
          },
        ]}
      />
      <HowWeWorkSection />
      <FaqSection
        items={aboutFaqs}
        title="Questions about us"
        subtitle="Who we are, how we work and what happens next."
      />
    </main>
  );
}
