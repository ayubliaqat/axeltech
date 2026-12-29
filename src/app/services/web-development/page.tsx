
import FaqSection from "@/components/Home/FaqSection";
import Testimonials from "@/components/Home/Testimonials";
import FinalCTA from "@/components/Landing_Page_Common/CtaSection";
import TechStackSection from "@/components/Services/Website _Development/TechStackSection";
import WebDevHero from "@/components/Services/Website _Development/WebDevHero";
import WebsiteCTASection from "@/components/Services/Website _Development/WebsiteCTASection";
import WebsiteTypes from "@/components/Services/Website _Development/WebsiteTypes";
import WhyWebsite from "@/components/Services/Website _Development/WhyWebsite";

export default function Page() {
  return (
    <main className="min-h-screen bg-white">
      <WebDevHero />
      <WhyWebsite />
      <WebsiteTypes />
      <TechStackSection/>
      <WebsiteCTASection/>
     <FinalCTA
             id="about-cta"
             title="Building digital systems that last"
             description="From strategy and web engineering to search and paid growth, our team is ready to help."
             actions={[
               { label: "Contact us", href: "/contact-us", variant: "primary" },
               {
                 label: "Create your own design",
                 href: "/design-aspiration",
                 variant: "secondary",
               },
             ]}
           />
    <Testimonials />
    <FaqSection/>
    </main>
  );
}
