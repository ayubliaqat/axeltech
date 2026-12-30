import FaqSection from "@/components/Home/FaqSection";
import FinalCTA from "@/components/Landing_Page_Common/CtaSection";
import SocialMediaHero from "@/components/Services/SMM/SocialMediaHero";
import SocialPlatformsSection from "@/components/Services/SMM/SocialPlatformsSection";
import SocialSolutionsSection from "@/components/Services/SMM/SocialSolutionsSection";
import WhySocialMediaSection from "@/components/Services/SMM/WhySocialMediaSection";

export default function SMMPage() {
  return (
    <main className="min-h-screen bg-white">
      <SocialMediaHero/>
      <WhySocialMediaSection/>
      <SocialSolutionsSection/>
      <SocialPlatformsSection/>
      <FinalCTA/>
      <FaqSection/>
    </main>
  );
}
