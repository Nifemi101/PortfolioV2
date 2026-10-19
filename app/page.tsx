import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import ProjectStack from "@/app/components/ProjectStack";
import About from "@/app/components/About";
import Signature from "@/app/components/Signature";
import Contact from "@/app/components/Contact";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <ProjectStack />
      <About />
      <Signature />
      <Contact />
    </main>
  );
}