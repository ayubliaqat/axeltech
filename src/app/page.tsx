import AboutAxelTech from "@/components/Home/AboutAxelTech";
import BusinessChallenges from "@/components/Home/BusinessChallenges";
import Hero from "@/components/Home/Hero";
import Services from "@/components/Home/Services";


export default function Home() {
  return (
    <main>
      <Hero />
      <BusinessChallenges/>
      <Services/>
      <AboutAxelTech/>
    </main>
  );
}
