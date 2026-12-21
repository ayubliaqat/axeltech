import CeoMessageSection from "@/components/About/CeoMessageSection";
import HowWeWorkSection from "@/components/About/HowWeWorkSection";
import WhoWeAreSection from "@/components/About/WhoWeAreSection";
import TrustSection from "@/components/About/WhyClientTrustUs";
import CtaSection from "@/components/Home/CtaSection";
import FaqSection, { type FaqItem } from "@/components/Home/FaqSection";
import WaveHeroSection from "@/components/Landing_Page_Common/Landing_Hero";

const aboutFaqs: FaqItem[] = [
  { question: "Who is AxelTech?", answer: "AxelTech is a digital marketing and software agency that brings strategy, design, technology and marketing together." },
  { question: "What makes AxelTech different?", answer: "One team handles your website and your marketing, so both work towards the same goals." },
  { question: "How do you work with clients?", answer: "We start by learning your goals, agree a plan, then design, build and improve it with your feedback." },
  { question: "What kind of businesses do you work with?", answer: "We work with businesses that want a stronger online presence and more enquiries, whether they're starting fresh or improving what they have." },
  { question: "Will we be involved during the project?", answer: "Yes. We share progress at key stages so you can give feedback before we move on." },
  { question: "Do you stay with us after launch?", answer: "Yes. We offer ongoing support for updates, fixes and improvements." },
  { question: "How can we start working together?", answer: "Book a meeting or contact us, and tell us what you're building." },
];

export default function Home() {
  return (
    <main>
      <WaveHeroSection />
      <CeoMessageSection />
      <WhoWeAreSection />
      <TrustSection />
      <HowWeWorkSection />
      <CtaSection />
      <FaqSection
        items={aboutFaqs}
        title="Questions about us"
        subtitle="Who we are, how we work and what happens next."
      />
    </main>
  );
}