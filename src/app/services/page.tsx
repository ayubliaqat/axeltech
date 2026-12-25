
import FinalCTA from "@/components/Landing_Page_Common/CtaSection";
import FaqSection, { type FaqItem } from "@/components/Home/FaqSection";
import Testimonials from "@/components/Home/Testimonials";
import HowWeWorkSection from "@/components/Services/HowWeWorkSection";
import OurServicesSection from "@/components/Services/OurServicesSection";
import ServicesHeroSection from "@/components/Services/ServicesHeroSection";
import WhyChooseUsSection from "../../components/Services/WhyChooseUs";

const servicesFaqs: FaqItem[] = [
  {
    question: "What services does AxelTech offer?",
    answer:
      "AxelTech offers web development, SEO, paid advertising, e-commerce development, social media marketing, branding and creative design, and custom software development.",
  },
  {
    question: "Can I hire AxelTech for just one service?",
    answer:
      "Absolutely. You can choose an individual service or combine multiple services depending on your business needs and goals.",
  },
  {
    question: "Do you build custom websites?",
    answer:
      "Yes. We build websites tailored to your brand, business requirements and target audience, with a focus on responsive design, performance and user experience.",
  },
  {
    question: "How can SEO and digital marketing help my business?",
    answer:
      "SEO improves your website's visibility in search results, while digital marketing helps you reach potential customers, build brand awareness and generate enquiries.",
  },
  {
    question: "Can you develop an e-commerce website?",
    answer:
      "Yes. We develop e-commerce websites with product management, user-friendly shopping experiences and the essential functionality needed to sell online.",
  },
  {
    question: "How long does a project usually take?",
    answer:
      "Timelines depend on the type, scope and complexity of your project. We'll discuss the expected timeline after understanding your requirements.",
  },
  {
    question: "How much do your services cost?",
    answer:
      "Pricing depends on the services you need and the scope of your project. Get in touch with your requirements, and we'll discuss a suitable solution and estimate.",
  },
  {
    question: "Do you provide support after project completion?",
    answer:
      "Yes. We can provide ongoing support, maintenance, updates and improvements based on your project and agreed requirements.",
  },
  {
    question: "How can I get started with AxelTech?",
    answer:
      "Simply contact us or book a meeting. We'll learn about your business goals, understand your requirements and recommend the right services for your project.",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <ServicesHeroSection />
      <OurServicesSection />
      <HowWeWorkSection />
      <WhyChooseUsSection/>
      <Testimonials/>
      <FinalCTA />
      <FaqSection
        items={servicesFaqs}
        title="Questions about our services"
        subtitle="Explore our services, understand our process and find the right solutions for your business."
      />
    </main>
  );
}
