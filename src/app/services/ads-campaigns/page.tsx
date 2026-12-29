import AdsHero from "@/components/Services/ADS/AdsHero";
import GoogleAdsSection from "@/components/Services/ADS/GoogleAdsSection";
import SEOvsAdsSection from "@/components/Services/ADS/SEOvsAdsSection";

export default function AdsPage() {
  return (
    <main className="min-h-screen bg-white">
      <AdsHero />
      <SEOvsAdsSection />
      <GoogleAdsSection />
    </main>
  );
}
