import About from "@/component/About";
import Contact from "@/component/Contact";
import Education from "@/component/Education";
import Experience from "@/component/Experience";
import Footer from "@/component/Footer";
import Hero from "@/component/Hero";
import Learning from "@/component/Learning";
import Navbar from "@/component/Navbar";
import Projects from "@/component/Projects";
import Skills from "@/component/Skills";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Learning />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
