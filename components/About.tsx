"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { ABOUT } from "@/content/site";
import { tokenize } from "./text";

const tokens = tokenize(ABOUT);

function Word({ progress, i, marked, children }: { progress: MotionValue<number>; i: number; marked: boolean; children: string }) {
  const start = (i / tokens.length) * 0.85;
  const opacity = useTransform(progress, [start, start + 0.12], [0.12, 1]);
  return (
    <motion.span style={{ opacity, color: marked ? "var(--color-blue)" : undefined }}>
      {children}{" "}
    </motion.span>
  );
}

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.65", "end end"] });

  return (
    <section ref={ref} data-mascot="about" aria-label="About" className="bg-grid relative bg-paper text-ink [height:150svh]">
      <div className="page sticky top-0 grid h-svh grid-cols-4 content-start gap-x-[var(--gutter)] pt-[clamp(4rem,14vh,8rem)] landscape:md:grid-cols-12 landscape:md:content-center landscape:md:pt-0">
        <p className="col-span-4 font-display text-[clamp(1.6rem,7.4vw,2.6rem)] font-semibold leading-[1.02] tracking-[-0.025em] landscape:md:col-span-6 landscape:md:col-start-6 landscape:md:text-[min(3.5vw,6.2vh)] landscape:lg:col-span-6 landscape:lg:col-start-7">
          {tokens.map((t, i) => (
            <Word key={i} i={i} marked={t.marked} progress={scrollYProgress}>
              {t.word}
            </Word>
          ))}
        </p>
      </div>
    </section>
  );
}
