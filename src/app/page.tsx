import FinalCtaSection from "@/components/About/FinalCtaSection";
import AboutAxelTech from "@/components/Home/AboutAxelTech";
import BusinessChallenges from "@/components/Home/BusinessChallenges";
import FinalCTA from "@/components/Landing_Page_Common/CtaSection";
import FaqSection, { type FaqItem } from "@/components/Home/FaqSection";
import Hero from "@/components/Home/Hero";
import HowItWorksSection from "@/components/Home/HowItWorks";
import IndustriesServedSection from "@/components/Home/IndustriesServedSection";
import Services from "@/components/Home/Services";
import Testimonials from "@/components/Home/Testimonials";

const faqs: FaqItem[] = [
  { question: "What does AxelTech do?", answer: "We bring strategy, design, technology and marketing together in one team, so your website and your growth plan work as one." },
  { question: "How long does a website project take?", answer: "Most websites take 4 to 8 weeks from kickoff to launch. Larger builds or custom features can take longer, and we confirm the timeline up front." },
  { question: "How much does a project cost?", answer: "It depends on scope, features and timeline. Tell us about your project and we'll send a clear quote with no hidden extras." },
  { question: "Will my website show up on Google?", answer: "We build fast, clean, search-ready websites, with proper structure, speed and on-page SEO from day one." },
  { question: "Do you offer support after launch?", answer: "Yes. We offer ongoing support for updates, fixes, hosting help and improvements, so your site keeps performing as your business grows." },
  { question: "Can you redesign my existing website?", answer: "Yes. We review what you have, keep what works and rebuild the parts that hold you back, such as speed, layout and content." },
  { question: "How do we get started?", answer: "Contact us or book a meeting. We'll learn about your goals, then come back with a tailored proposal within one business day." },
];

export default function Home() {
  return (
    <main>
      <Hero />
      <BusinessChallenges />
      <Services />
      <AboutAxelTech />
      <HowItWorksSection />
      <IndustriesServedSection />
      <FinalCTA/>
      <Testimonials />
      <FaqSection items={faqs} />
    </main>
  );
}