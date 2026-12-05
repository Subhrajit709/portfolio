"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Fades and lifts its children in the first time they scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li";
}) {
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}

/** Big section heading whose words slide up out of a mask. The heading itself is
 *  what gets watched, because the hidden words sit outside their clipping mask. */
export function MaskHeading({ text, className, id }: { text: string; className?: string; id?: string }) {
  const words = text.split(" ");
  return (
    <motion.h2
      id={id}
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.5 }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <span key={i}>
            <span className="word-mask">
              <motion.span
                className="inline-block"
                variants={{ hidden: { y: "110%" }, shown: { y: "0%" } }}
                transition={{ duration: 1.1, delay: i * 0.07, ease: EASE }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </motion.h2>
  );
}
