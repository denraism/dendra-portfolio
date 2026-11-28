import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Areas } from "@/components/sections/Areas";
import { Works } from "@/components/sections/Works";
import { Playground } from "@/components/sections/Playground";
import { Process } from "@/components/sections/Process";
import { Now } from "@/components/sections/Now";
import { BeyondCode } from "@/components/sections/BeyondCode";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Areas />
      <Works />
      <Playground />
      <Process />
      <Now />
      <BeyondCode />
      <Contact />
    </main>
  );
}
