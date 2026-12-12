import CeoMessageSection from "@/components/About/CeoMessageSection";
import HowWeWorkSection from "@/components/About/HowWeWorkSection";
import WhoWeAreSection from "@/components/About/WhoWeAreSection";
import TrustSection from "@/components/About/WhyClientTrustUs";
import CtaSection from "@/components/Home/CtaSection";
import WaveHeroSection from "@/components/Landing_Page_Common/Landing_Hero";



export default function Home() {
  return (
   <main>
    <WaveHeroSection/>
    <CeoMessageSection/>
    <WhoWeAreSection/>
    <TrustSection/>
    <HowWeWorkSection/>
    <CtaSection/>
    </main>
  );
}
