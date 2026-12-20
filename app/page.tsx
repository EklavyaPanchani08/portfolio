import Hero from "@/components/Hero";
import Approach from "@/components/Approach";
import { About, Collaboration, Contact, Experience, Skills, Work } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <About />
      <Approach />
      <Experience />
      <Collaboration />
      <Skills />
      <Contact />
    </>
  );
}
