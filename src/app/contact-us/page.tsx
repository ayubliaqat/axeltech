import ContactForm from "@/components/Contact/ContactForm";
import CtaSection from "@/components/Home/CtaSection";
import WaveHeroSection from "@/components/Landing_Page_Common/Landing_Hero";
export default function Home() {
  return (
   <main>
    <WaveHeroSection highlight="Contact US"/>
    <ContactForm />
    <CtaSection/>
    </main>
  );
}
