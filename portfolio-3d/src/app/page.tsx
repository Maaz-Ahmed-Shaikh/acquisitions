import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { TechUniverse } from "@/components/sections/TechUniverse";
import { Projects } from "@/components/sections/Projects";
import { Pipeline } from "@/components/sections/Pipeline";
import { Timeline } from "@/components/sections/Timeline";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <TechUniverse />
      <Projects />
      <Pipeline />
      <Timeline />
      <Contact />
    </>
  );
}
