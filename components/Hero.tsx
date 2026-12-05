"use client";

import { motion } from "motion/react";
import { HERO, PROFILE } from "@/content/site";
import { ArrowDown } from "./Icons";

const EASE = [0.16, 1, 0.3, 1] as const;

function Rise({ children, i, light }: { children: string; i: number; light?: boolean }) {
  return (
    <span className="word-mask">
      <motion.span
        className={`inline-block ${light ? "font-light" : ""}`}
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.2, delay: 0.2 + i * 0.07, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

// Every word gets a running index so the stagger flows across lines.
const lines = (() => {
  const raw = [...HERO.headline.map((l) => l.split(" ").map((w) => ({ w, light: false }))), [{ w: HERO.lightWord, light: true }]];
  let i = 0;
  return raw.map((line) => line.map((word) => ({ ...word, i: i++ })));
})();

export default function Hero() {
  return (
    <section
      data-mascot="hero"
      className="bg-grid relative flex min-h-[34rem] flex-col overflow-clip bg-blue text-paper [height:100svh]"
    >
      <header className="page flex items-start justify-between gap-4 pt-[clamp(1.1rem,2.6vw,2.5rem)]">
        <motion.p
          className="font-display text-[clamp(1.1rem,2.2vw,2rem)] leading-[1.04] tracking-[-0.03em]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <span className="block font-semibold">{PROFILE.name}</span>
          <span className="block font-light">{PROFILE.role}</span>
        </motion.p>
        <motion.a
          href="#contact"
          className="dither-box inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-[0.9375rem] font-medium text-ink transition-transform duration-500 ease-expo hover:-translate-y-0.5 sm:px-[1.15rem] sm:py-3"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
        >
          Get in touch
          <ArrowDown className="size-4" />
        </motion.a>
      </header>

      <h1 className="page mt-[clamp(2.5rem,9vw,4rem)] font-display text-[clamp(2.9rem,12.4vw,4.25rem)] font-semibold leading-[0.9] tracking-[-0.045em] landscape:md:mt-auto landscape:md:pb-[clamp(1.5rem,3vw,3rem)] landscape:md:text-[min(9.5vw,17vh)]">
        {lines.map((line, li) => (
          <span key={li} className="block">
            {line.map(({ w, i, light }, wi) => (
              <span key={i}>
                <Rise i={i} light={light}>
                  {w}
                </Rise>
                {wi < line.length - 1 ? " " : null}
              </span>
            ))}
          </span>
        ))}
      </h1>
    </section>
  );
}
