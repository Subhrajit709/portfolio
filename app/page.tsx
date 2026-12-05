import About from "@/components/About";
import AllWork from "@/components/AllWork";
import Chapter from "@/components/Chapter";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Mascot from "@/components/Mascot";
import ResumeButton from "@/components/ResumeButton";
import Toolkit from "@/components/Toolkit";
import { CHAPTERS } from "@/content/site";

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <About />
        <div aria-label="Selected projects" role="region">
          {CHAPTERS.map((c, i) => (
            <Chapter key={c.slug} chapter={c} n={i + 1} />
          ))}
        </div>
        <Experience />
        <AllWork />
        <Toolkit />
        <Contact />
      </main>
      <Mascot />
      <ResumeButton />
    </>
  );
}
