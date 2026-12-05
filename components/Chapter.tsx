"use client";

import Image from "next/image";
import {
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import { useRef, useState } from "react";
import type { Chapter as ChapterData } from "@/content/site";
import DitherCover from "./DitherCover";
import { ArrowUpRight } from "./Icons";
import { plain, tokenize } from "./text";

const EASE = [0.16, 1, 0.3, 1] as const;
const INK = "#0b0b0c";
const PAPER = "#fbfbf8";

/* ---------- devices ---------- */

function Screens({
  images,
  index,
  alt,
  sizes,
  developed,
  veil,
  cell,
}: {
  images: string[];
  index: number;
  alt: string;
  sizes: string;
  developed: boolean;
  veil: string;
  cell: number;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-ink">
      <motion.div
        className="h-full w-full"
        animate={{ y: `${-index * 100}%` }}
        transition={{ duration: 1, ease: EASE }}
      >
        {images.map((src, i) => (
          <div key={src} className="relative h-full w-full">
            <Image
              src={src}
              alt={i === 0 ? alt : ""}
              fill
              sizes={sizes}
              className="object-cover object-top transition-[filter] duration-[1400ms] ease-expo motion-reduce:filter-none!"
              style={{ filter: developed ? "none" : "grayscale(1) contrast(1.5) brightness(1.05)" }}
            />
          </div>
        ))}
      </motion.div>
      <DitherCover play={developed} color={veil} cell={cell} />
    </div>
  );
}

function Browser({ chapter, index, developed }: { chapter: ChapterData; index: number; developed: boolean }) {
  return (
    <div className="dither-box rounded-[0.7rem] [--box-bg:var(--color-stone)]">
      <div className="relative flex h-7 items-center px-3 sm:h-9">
        <span className="flex gap-1.5" aria-hidden>
          {[0, 1, 2].map((d) => (
            <span key={d} className="size-2 rounded-full bg-ink/20 sm:size-2.5" />
          ))}
        </span>
        <span className="absolute left-1/2 max-w-[60%] -translate-x-1/2 truncate rounded-full bg-paper px-3 py-0.5 text-[0.625rem] text-ink/70 sm:text-xs">
          {chapter.hosts[0]}
        </span>
      </div>
      <div className="aspect-[16/10] overflow-hidden rounded-b-[0.7rem]">
        <Screens
          images={chapter.desktop}
          index={index}
          alt={`${chapter.alt}, desktop`}
          sizes="(min-width: 48rem) 58vw, 92vw"
          developed={developed}
          veil={chapter.bg}
          cell={7}
        />
      </div>
    </div>
  );
}

function Phone({ chapter, index, developed }: { chapter: ChapterData; index: number; developed: boolean }) {
  return (
    <div className="dither-box rounded-[13%/6%] p-[4.5%] [--box-bg:var(--color-ink)]">
      <div className="relative aspect-[585/1266] overflow-hidden rounded-[10%/4.6%]">
        <Screens
          images={chapter.phone}
          index={index}
          alt={`${chapter.alt}, phone`}
          sizes="(min-width: 48rem) 16vw, 30vw"
          developed={developed}
          veil={chapter.bg}
          cell={4}
        />
        <span aria-hidden className="absolute left-1/2 top-[2.2%] z-20 h-[4%] w-[32%] -translate-x-1/2 rounded-full bg-ink" />
      </div>
    </div>
  );
}

/* ---------- speech bubbles ---------- */

function Line({
  text,
  accent,
  bubbleBg,
  skew,
}: {
  text: string;
  accent: string;
  bubbleBg: string;
  skew: MotionValue<number>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.3"] });
  const opacity = useTransform(scrollYProgress, [0, 0.14, 0.82, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.14], [24, 0]);
  const inView = useInView(ref, { amount: 0.2 });
  const words = tokenize(text);

  return (
    <div
      ref={ref}
      className="flex flex-1 flex-col justify-end pb-[4svh] landscape:md:justify-start landscape:md:pb-0 landscape:md:pt-[14svh]"
    >
      <motion.div
        className="sticky bottom-[4svh] origin-left landscape:md:bottom-auto landscape:md:top-[14svh]"
        style={{ opacity, y, skewY: skew }}
      >
        <p
          className="dither-box rounded-[1.1rem] px-4 py-3 font-display text-[clamp(1rem,4.3vw,1.25rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-ink landscape:md:rounded-[1.4rem] landscape:md:px-6 landscape:md:py-5 landscape:md:text-[min(1.95vw,3.5vh)]"
          style={{ ["--box-bg" as string]: bubbleBg }}
        >
          {words.map((t, i) => (
            <motion.span
              key={i}
              className="inline-block"
              style={{ color: t.marked ? accent : undefined, marginRight: "0.24em" }}
              initial={false}
              animate={{ opacity: inView ? 1 : 0.15 }}
              transition={{ duration: 0.4, delay: inView ? 0.1 + i * 0.035 : 0, ease: EASE }}
            >
              {t.word}
            </motion.span>
          ))}
        </p>
      </motion.div>
    </div>
  );
}

/* ---------- title ---------- */

function Title({ name, show, id }: { name: string; show: boolean; id: string }) {
  return (
    <h2
      id={id}
      className="font-display text-[clamp(2rem,9.6vw,3rem)] font-semibold leading-[0.95] tracking-[-0.035em] landscape:md:text-[min(5.2vw,8.6vh)]"
    >
      <span className="sr-only">{name}</span>
      <span aria-hidden className="word-mask">
        {Array.from(name).map((ch, i) => (
          <motion.span
            key={i}
            className="inline-block whitespace-pre"
            initial={false}
            animate={{ y: show ? "0%" : "150%" }}
            transition={{ duration: 1, delay: show ? 0.15 + i * 0.03 : 0, ease: EASE }}
          >
            {ch}
          </motion.span>
        ))}
      </span>
    </h2>
  );
}

/* ---------- chapter ---------- */

export default function Chapter({ chapter, n }: { chapter: ChapterData; n: number }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const lines = chapter.lines.length;
  const right = chapter.side === "right";

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(lines - 1, Math.max(0, Math.floor(p * lines * 1.04)));
    setIndex((cur) => (cur === next ? cur : next));
  });

  const shown = useInView(stageRef, { amount: 0.35 });
  const developed = useInView(stageRef, { amount: 0.5, once: true });

  // Bubbles lean into fast scrolling and wobble back.
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const skew = useSpring(useTransform(velocity, [-3000, 0, 3000], [5, 0, -5], { clamp: true }), {
    stiffness: 180,
    damping: 9,
  });

  const bubbleBg = chapter.fg === "paper" ? `color-mix(in srgb, var(--color-paper) 84%, ${chapter.bg})` : PAPER;
  const titleId = `chapter-${chapter.slug}`;

  return (
    <article
      ref={sectionRef}
      aria-labelledby={titleId}
      data-mascot={right ? "left" : "right"}
      className="bg-grid relative"
      style={{
        backgroundColor: chapter.bg,
        color: chapter.fg === "paper" ? PAPER : INK,
        height: `${(lines + 0.5) * 100}svh`,
      }}
    >
      {/* the stage */}
      <div ref={stageRef} className="page sticky top-0 h-svh overflow-clip">
        <div className="grid h-full grid-cols-4 content-start gap-x-[var(--gutter)] pt-[clamp(1.5rem,6vw,2.5rem)] landscape:md:grid-cols-12 landscape:md:pt-[7vh]">
          <div
            className={`col-span-4 flex flex-col items-start gap-3 landscape:md:col-span-7 landscape:md:flex-row landscape:md:items-center landscape:md:justify-between landscape:md:gap-6 ${
              right ? "landscape:md:col-start-6" : "landscape:md:col-start-1"
            }`}
          >
            <Title name={chapter.name} show={shown} id={titleId} />
            <motion.a
              href={chapter.href}
              target="_blank"
              rel="noopener noreferrer"
              className="dither-box inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-[0.9375rem] font-medium text-ink transition-transform duration-500 ease-expo hover:-translate-y-0.5 landscape:md:px-5 landscape:md:py-3"
              initial={false}
              animate={{ opacity: shown ? 1 : 0, scale: shown ? 1 : 0.8 }}
              transition={{ duration: 0.6, delay: shown ? 0.45 : 0, ease: EASE }}
              aria-label={`View ${chapter.name} (opens in a new tab)`}
            >
              View project
              <ArrowUpRight className="size-4" />
            </motion.a>
          </div>

          <div
            className={`relative col-span-4 mt-[clamp(1.5rem,5vw,2.5rem)] w-[min(100%,calc((100svh-24rem)*1.45))] landscape:md:col-span-7 landscape:md:mt-[5vh] landscape:md:w-[min(100%,calc((100svh-17rem)*1.48))] ${
              right ? "landscape:md:col-start-6 landscape:md:justify-self-end" : "landscape:md:col-start-1"
            }`}
          >
            <motion.div
              initial={false}
              animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : 60 }}
              transition={{ duration: 1.1, delay: shown ? 0.2 : 0, ease: EASE }}
            >
              <Browser chapter={chapter} index={index} developed={developed} />
            </motion.div>
            <motion.div
              className={`absolute bottom-[-30%] w-[27%] right-[-2%] landscape:md:bottom-[-24%] ${
                right ? "landscape:md:left-[-14%] landscape:md:right-auto" : "landscape:md:right-[-14%]"
              }`}
              initial={false}
              animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : 90 }}
              transition={{ duration: 1.2, delay: shown ? 0.35 : 0, ease: EASE }}
            >
              <Phone chapter={chapter} index={index} developed={developed} />
            </motion.div>
          </div>
        </div>
      </div>

      {/* the lines, scrolling past in the mascot's column */}
      <div aria-hidden className="page pointer-events-none absolute inset-0 grid grid-cols-4 gap-x-[var(--gutter)] landscape:md:grid-cols-12">
        <div
          className={`col-span-4 col-start-1 ml-[44%] flex flex-col landscape:md:col-span-4 landscape:md:ml-0 ${
            right ? "landscape:md:col-start-1" : "landscape:md:col-start-9"
          }`}
        >
          {chapter.lines.map((line) => (
            <Line key={line} text={line} accent={chapter.accent} bubbleBg={bubbleBg} skew={skew} />
          ))}
        </div>
      </div>

      <p className="sr-only">
        Project {n}: {chapter.lines.map(plain).join(" ")}
      </p>
    </article>
  );
}
