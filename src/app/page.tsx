import AboutAxelTech from "@/components/Home/AboutAxelTech";
import BusinessChallenges from "@/components/Home/BusinessChallenges";
import CtaSection from "@/components/Home/CtaSection";
import FaqSection from "@/components/Home/FaqSection";
import Hero from "@/components/Home/Hero";
import HowItWorksSection from "@/components/Home/HowItWorks";
import Services from "@/components/Home/Services";


export default function Home() {
  return (
    <main>
      <Hero />
      <BusinessChallenges/>
      <Services/>
      <AboutAxelTech/>
      <HowItWorksSection/>
      <CtaSection/>
      <FaqSection/>
    </main>
  );
}
