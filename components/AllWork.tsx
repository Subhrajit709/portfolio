"use client";

import Image from "next/image";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { ALL_WORK, type WorkItem } from "@/content/site";
import DitherCover from "./DitherCover";
import { MaskHeading } from "./Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

// A finished game of Battleship, drawn on a 10x10 board.
const SHIPS = new Set([12, 13, 14, 15, 41, 51, 61, 37, 38, 77, 87, 97, 94, 95]);
const SHOTS = new Set([13, 14, 15, 51, 61, 37, 38, 77, 87, 5, 28, 44, 59, 66, 70, 83, 92, 99, 21, 33]);

function Board() {
  return (
    <svg viewBox="0 0 100 100" className="absolute inset-[12%_auto_12%_50%] aspect-square h-[76%] -translate-x-1/2" aria-hidden>
      {Array.from({ length: 100 }, (_, i) => {
        const x = (i % 10) * 10;
        const y = Math.floor(i / 10) * 10;
        const ship = SHIPS.has(i);
        const shot = SHOTS.has(i);
        return (
          <g key={i}>
            <rect x={x + 0.6} y={y + 0.6} width={8.8} height={8.8} fill="#fbfbf8" opacity={ship ? 0.22 : 0.05} />
            {shot && ship ? <rect x={x + 2.5} y={y + 2.5} width={5} height={5} fill="#2261e9" /> : null}
            {shot && !ship ? <rect x={x + 4} y={y + 4} width={2} height={2} fill="#fbfbf8" opacity={0.6} /> : null}
          </g>
        );
      })}
    </svg>
  );
}

function Card({ item, big, wideOnPhone, index }: { item: WorkItem; big: boolean; wideOnPhone: boolean; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const developed = useInView(ref, { amount: 0.45, once: true });

  return (
    <motion.a
      ref={ref}
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block ${wideOnPhone ? "col-span-2" : "col-span-1"} ${big ? "landscape:md:col-span-3" : "landscape:md:col-span-2"}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, delay: (index % 3) * 0.08, ease: EASE }}
    >
      <div className="relative aspect-[3/2] overflow-hidden rounded-[0.6rem]" style={{ backgroundColor: item.tone }}>
        {item.image ? (
          <div className="absolute inset-x-[9%] top-[13%] aspect-[16/10] overflow-hidden rounded-[0.4rem] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] transition-transform duration-[900ms] ease-expo group-hover:-translate-y-[3%] group-hover:scale-[1.03]">
            <Image
              src={item.image}
              alt=""
              fill
              sizes={big ? "(min-width: 48rem) 48vw, 92vw" : "(min-width: 48rem) 31vw, 45vw"}
              className="object-cover object-top transition-[filter] duration-[1400ms] ease-expo motion-reduce:filter-none!"
              style={{ filter: developed ? "none" : "grayscale(1) contrast(1.5)" }}
            />
          </div>
        ) : (
          <div className="absolute inset-0 transition-transform duration-[900ms] ease-expo group-hover:scale-[1.04]">
            <Board />
          </div>
        )}
        <DitherCover play={developed} color="#f1f1ec" cell={big ? 6 : 5} delay={120} />
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h3 className="font-display text-[clamp(1.05rem,1.5vw,1.375rem)] font-semibold tracking-[-0.02em]">
          {item.name}
          <span className="sr-only"> (opens in a new tab)</span>
        </h3>
        <span className="shrink-0 text-[0.8125rem] text-muted sm:text-[0.9375rem]">{item.tag}</span>
      </div>
    </motion.a>
  );
}

export default function AllWork() {
  // Desktop rows go three, then two, then two. Phones go one big, then two small.
  return (
    <section
      id="work"
      data-mascot="badge"
      aria-labelledby="work-title"
      className="bg-grid relative bg-stone pb-[clamp(6rem,12vw,10rem)] pt-[clamp(5rem,11vw,9rem)] text-ink"
    >
      <div className="page">
        <div className="flex items-start justify-between gap-6">
          <MaskHeading
            id="work-title"
            text="All work"
            className="font-display text-[clamp(3rem,13vw,4.5rem)] font-semibold leading-[0.9] tracking-[-0.04em] landscape:md:text-[min(7vw,12vh)]"
          />
          <p className="pt-2 text-right text-[0.9375rem] leading-tight text-muted">
            {ALL_WORK.length}
            <br />
            projects
          </p>
        </div>

        <div className="mt-[clamp(3rem,7vw,6rem)] grid grid-cols-2 gap-x-[var(--gutter)] gap-y-[clamp(2.5rem,5vw,4.5rem)] landscape:md:grid-cols-6">
          {ALL_WORK.map((item, i) => (
            <Card key={item.name} item={item} index={i} big={i >= 3} wideOnPhone={i % 3 === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
