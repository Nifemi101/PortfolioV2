import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import ProjectStack from "@/app/components/ProjectStack";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <ProjectStack />
    </main>
  );
}