import ContactForm from "@/components/Contact/ContactForm";
import CtaSection from "@/components/Landing_Page_Common/CtaSection";
import FaqSection, { type FaqItem } from "@/components/Home/FaqSection";
import WaveHeroSection from "@/components/Landing_Page_Common/Landing_Hero";
import FinalCTA from "@/components/Landing_Page_Common/CtaSection";

const contactFaqs: FaqItem[] = [
  {
    question: "How quickly do you reply to enquiries?",
    answer:
      "We respond to every message within one business day with clear next steps.",
  },
  {
    question: "What should I include in my message?",
    answer:
      "Share a brief summary of your project, your goals, and any rough timeline or budget. If you're not sure yet, a few lines are enough to get started.",
  },
  {
    question: "Is the discovery meeting free?",
    answer:
      "Yes. Our initial discovery call is completely free with no obligation.",
  },
  {
    question: "What happens during the meeting?",
    answer:
      "We review your current site or idea, clarify priorities, discuss realistic timelines, and outline the best next step.",
  },
  {
    question: "Can I reschedule or cancel a booked meeting?",
    answer:
      "Yes. Use the reschedule or cancel link in your confirmation email, or message us and we'll adjust the time.",
  },
  {
    question: "Do you handle different time zones and remote calls?",
    answer:
      "Yes. All meetings can be booked in your local time zone via video call, with no need to travel.",
  },
  {
    question: "Who will I meet with?",
    answer:
      "You'll speak directly with the people involved in scoping and delivering your project—not a scripted sales rep.",
  },
  {
    question: "Can I book a call instead of filling out the form?",
    answer:
      "Yes. Use Book a meeting to pick an open slot directly on our calendar.",
  },
];

export default function Home() {
  return (
    <main>
      <WaveHeroSection
        title="Contact us"
        description="Tell us about your project and where you want your business to go. Whether you need a new website, better search rankings or more customers from ads, we'll listen to your goals and come back with a tailored proposal within one business day."
        buttonLabel="Book a meeting"
        href="#contact"
      />
      <ContactForm />
      <FinalCTA
        id="contact-cta"
        title="Prefer a direct call or office visit?"
        description="Email us at mayub7540@gmail.com or book a meeting to walk through your goals with our team."
        actions={[
          {
            label: "Book a meeting",
            href: "/book-a-meeting",
            variant: "primary",
          },
          {
            label: "Call now",
            href: "tel:+923045270495",
            variant: "secondary",
          },
        ]}
      />
      <FaqSection
        items={contactFaqs}
        title="Contact & meeting FAQs"
        subtitle="Answers about enquiries, discovery calls, rescheduling, and time zones."
      />
    </main>
  );
}
