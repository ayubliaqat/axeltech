import FaqSection from "@/components/Home/FaqSection";
import FinalCTA from "@/components/Landing_Page_Common/CtaSection";
import AdChannelsSection from "@/components/Services/ADS/AdChannelsSection";
import AdsHero from "@/components/Services/ADS/AdsHero";
import AdStrategiesSection from "@/components/Services/ADS/AdStrategiesSection";
import GoogleAdsSection from "@/components/Services/ADS/GoogleAdsSection";
import SEOvsAdsSection from "@/components/Services/ADS/SEOvsAdsSection";

export default function AdsPage() {
  return (
    <main className="min-h-screen bg-white">
      <AdsHero />
      <SEOvsAdsSection />
      <GoogleAdsSection />
      <AdChannelsSection/>
      <AdStrategiesSection/>
      <FinalCTA/>
      <FaqSection/>
    </main>
  );
}
