import { About, Skills } from "@/components/about-skills";
import { CaseStudies } from "@/components/case-studies";
import { Contact, Footer } from "@/components/contact";
import { Experience, Writing } from "@/components/experience-writing";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Projects } from "@/components/projects";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <CaseStudies />
        <Experience />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
