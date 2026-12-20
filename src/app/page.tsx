import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import StackSection from "@/components/StackSection";
import Journey from "@/components/Journey";
import Research from "@/components/Research";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <StackSection />
        <Journey />
        <Research />
        <Contact />
      </main>
    </>
  );
}
