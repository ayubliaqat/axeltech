import FaqSection from "@/components/Home/FaqSection";
import Testimonials from "@/components/Home/Testimonials";
import FinalCTA from "@/components/Landing_Page_Common/CtaSection";
import AIRecommendSection from "@/components/Services/SEO/AIRecommendSeo";
import SeoHero from "@/components/Services/SEO/SeoHero";
import SEOProcessSection from "@/components/Services/SEO/SEOProcessSection";
import SEOServicesSection from "@/components/Services/SEO/SEOServicesSection";

export default function SEOPage() {
  return (
    <main className="min-h-screen bg-white">
      <SeoHero/>
      <AIRecommendSection/>
      <SEOServicesSection/>
      <SEOProcessSection/>
      <Testimonials/>
      <FinalCTA/>
      <FaqSection/>
    </main>
  );
}
