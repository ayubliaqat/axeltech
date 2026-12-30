import FaqSection from "@/components/Home/FaqSection";
import FinalCTA from "@/components/Landing_Page_Common/CtaSection";
import AdvancedStoreCapabilitiesSection from "@/components/Services/Ecommerce/AdvancedStoreCapabilitiesSection";
import EcommerceDevelopmentSection from "@/components/Services/Ecommerce/EcommerceDevelopmentSection";
import EcommerceHero from "@/components/Services/Ecommerce/EcommerceHero";
import EcommercePlatformsSection from "@/components/Services/Ecommerce/EcommercePlatformsSection";

export default function ECommercePage() {
  return (
    <main className="min-h-screen bg-white">
    <EcommerceHero/>
    <EcommerceDevelopmentSection/>
    <EcommercePlatformsSection/>
    <AdvancedStoreCapabilitiesSection/>
    <FinalCTA/>
    <FaqSection/>
    </main>
  );
}
