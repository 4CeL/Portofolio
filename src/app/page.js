import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

export default function Home(){
  return(
    <>
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Contact />
    </>
  );
}
