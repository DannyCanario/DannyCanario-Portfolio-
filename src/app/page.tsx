import { SceneMount } from "@/components/three/SceneMount";
import { About } from "@/components/sections/About";
import { Capabilities } from "@/components/sections/Capabilities";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey";
import { Method } from "@/components/sections/Method";
import { Projects } from "@/components/sections/Projects";

export default function HomePage() {
  return (
    <>
      <SceneMount />
      <Hero />
      <About />
      <Capabilities />
      <Method />
      <Projects />
      <Journey />
      <Contact />
    </>
  );
}
