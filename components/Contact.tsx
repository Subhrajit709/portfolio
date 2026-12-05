"use client";

import { useRef, useState } from "react";
import { CONTACT, MASCOT_LINES, PROFILE } from "@/content/site";
import { mascotSay, useLocalTime } from "./client-state";
import { ArrowUp, ArrowUpRight } from "./Icons";
import { MaskHeading, Reveal } from "./Reveal";

export default function Contact() {
  const time = useLocalTime();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
      return;
    }
    setCopied(true);
    mascotSay(MASCOT_LINES.copied, 3000);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2400);
  };

  const links = [
    { label: "LinkedIn", href: PROFILE.linkedin },
    { label: "GitHub", href: PROFILE.github },
    { label: "Résumé", href: PROFILE.resume },
  ];

  return (
    <section
      id="contact"
      data-mascot="contact"
      aria-labelledby="contact-title"
      className="bg-grid relative flex min-h-svh flex-col bg-ink text-paper"
    >
      <div className="page flex flex-1 flex-col pt-[clamp(3.5rem,18vh,11rem)]">
        <MaskHeading
          id="contact-title"
          text={CONTACT.heading}
          className="max-w-[9ch] font-display text-[clamp(2.9rem,12.5vw,4.5rem)] font-semibold leading-[0.92] tracking-[-0.045em] landscape:md:text-[min(8vw,13vh)]"
        />
        <Reveal delay={0.15}>
          <p className="mt-5 font-display text-[clamp(1.15rem,2vw,1.75rem)] tracking-[-0.02em] text-paper/55">{CONTACT.sub}</p>
        </Reveal>

        <Reveal delay={0.25} className="mt-[clamp(2.5rem,6vh,4rem)]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              type="button"
              onClick={copy}
              onMouseEnter={() => mascotSay(MASCOT_LINES.emailHover, 2800)}
              onFocus={() => mascotSay(MASCOT_LINES.emailHover, 2800)}
              className="group relative text-left font-display text-[clamp(1.35rem,6.4vw,3.25rem)] font-normal leading-[1.1] tracking-[-0.025em]"
            >
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-bottom bg-no-repeat pb-1 transition-[background-size] duration-700 ease-expo group-hover:bg-[length:0%_1px] group-hover:bg-right">
                {PROFILE.email}
              </span>
              <span className="sr-only"> (copy email address)</span>
            </button>
            <span
              role="status"
              className={`rounded-full bg-paper px-3 py-1 text-sm font-medium text-ink transition-all duration-500 ease-expo ${
                copied ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
              }`}
            >
              {copied ? "Copied" : ""}
            </span>
          </div>
          <a
            href={`mailto:${PROFILE.email}`}
            className="mt-3 inline-block text-[0.9375rem] text-paper/55 underline-offset-4 transition-colors hover:text-paper hover:underline"
          >
            or open your mail app
          </a>
        </Reveal>

        <div className="mt-auto pb-[clamp(1.25rem,3vw,2.5rem)] pt-[clamp(2.5rem,12vh,8rem)]">
          <ul className="grid max-w-[46rem] grid-cols-3 gap-x-[var(--gutter)] gap-y-4 landscape:md:max-w-[60%]">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-1 font-display text-[clamp(1.2rem,3vw,2.5rem)] font-semibold tracking-[-0.035em]"
                >
                  {l.label}
                  <ArrowUpRight className="mt-[0.2em] size-[0.55em] transition-transform duration-500 ease-expo group-hover:-translate-y-1 group-hover:translate-x-1" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex max-w-[46rem] flex-wrap gap-x-5 gap-y-1.5 text-[0.8125rem] text-paper/55 sm:grid sm:grid-cols-3 sm:gap-x-[var(--gutter)] sm:text-[0.875rem] landscape:md:mt-8 landscape:md:max-w-[60%]">
            <p suppressHydrationWarning>© {new Date().getFullYear()} {PROFILE.name}</p>
            <p>
              <span className="tabular-nums">{time}</span> in Bhubaneswar
            </p>
            <a
              href="#main"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-paper"
            >
              Back to top <ArrowUp className="size-3.5" />
            </a>
          </div>
        </div>
        {/* on phones the figure stands below everything, as the last thing on the page */}
        <div aria-hidden className="h-[calc(36svh+6.5rem)] shrink-0 landscape:md:hidden" />
      </div>
    </section>
  );
}
