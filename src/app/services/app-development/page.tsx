import FaqSection from "@/components/Home/FaqSection";
import FinalCTA from "@/components/Landing_Page_Common/CtaSection";
import WhyChooseAxelTech from "@/components/Landing_Page_Common/WhyChooseAxelTech";
import AppApproachesSection from "@/components/Services/Apps/AppApproachesSection";
import AppDevelopmentSolutionsSection from "@/components/Services/Apps/AppDevelopmentSolutionsSection";
import AppDevHero from "@/components/Services/Apps/AppDevHero";
import AppFrameworksSection from "@/components/Services/Apps/AppFrameworksSection";
import AppProcessSection from "@/components/Services/Apps/AppProcessSection";
import WhatMakesAppGreatSection from "@/components/Services/Apps/WhatMakesAppGreatSection";

export default function AppsPage() {
  return (
    <main className="min-h-screen bg-white">
      <AppDevHero />
      <WhatMakesAppGreatSection />
      <AppDevelopmentSolutionsSection />
      <AppFrameworksSection />
      <AppProcessSection />
      <WhyChooseAxelTech
        description="We design, build and launch mobile apps for iOS and Android, and stay with you after release."
        points={[
          {
            icon: "diamond",
            title: "Design people enjoy",
            text: "Clear screens your users understand from the first tap.",
          },
          {
            icon: "code",
            title: "The right technology",
            text: "Native or cross-platform, chosen to suit your goals and budget.",
          },
          {
            icon: "shield",
            title: "Secure and tested",
            text: "We check devices, speed and data protection before launch.",
          },
          {
            icon: "clock",
            title: "Support after launch",
            text: "Updates, fixes and new features as your app grows.",
          },
        ]}
      />
      <FinalCTA />
      <FaqSection />
    </main>
  );
}
