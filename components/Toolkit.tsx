import { SCHOOLING, STACK } from "@/content/site";
import { MaskHeading, Reveal } from "./Reveal";

const heading =
  "font-display text-[clamp(2.4rem,10vw,3.5rem)] font-semibold leading-[0.92] tracking-[-0.035em] landscape:md:text-[min(5.2vw,9vh)]";

export default function Toolkit() {
  return (
    <section
      id="toolkit"
      data-mascot="badge"
      aria-label="Skills and education"
      className="bg-grid relative bg-paper pb-[clamp(6rem,12vw,10rem)] pt-[clamp(5rem,11vw,9rem)] text-ink"
    >
      <div className="page grid grid-cols-4 gap-x-[var(--gutter)] md:grid-cols-12">
        <MaskHeading text="What I work with" className={`col-span-4 md:col-span-5 ${heading}`} />
        <ul className="col-span-4 mt-10 grid grid-cols-2 gap-x-[var(--gutter)] gap-y-10 md:col-span-7 md:mt-2 md:grid-cols-3">
          {STACK.map((g, i) => (
            <Reveal as="li" key={g.label} delay={(i % 3) * 0.06}>
              <p className="border-t border-ink/15 pt-3 text-[0.9375rem] text-muted">{g.label}</p>
              <ul className="mt-3 space-y-1 font-display text-[clamp(1.05rem,1.6vw,1.375rem)] font-semibold leading-[1.25] tracking-[-0.015em]">
                {g.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>

        <MaskHeading text="Where I learned" className={`col-span-4 mt-[clamp(5rem,10vw,9rem)] md:col-span-12 ${heading}`} />
        <ol className="col-span-4 mt-[clamp(2rem,4vw,3.5rem)] md:col-span-12">
          {SCHOOLING.map((s) => (
            <Reveal
              as="li"
              key={s.place}
              className="grid grid-cols-4 gap-x-[var(--gutter)] gap-y-1 border-t border-ink/15 py-6 md:grid-cols-12 md:items-baseline"
            >
              <p className="col-span-4 font-display text-[clamp(1.4rem,2.6vw,2.25rem)] font-semibold leading-[1] tracking-[-0.03em] md:col-span-6">
                {s.place}
              </p>
              <p className="col-span-3 mt-2 text-[1rem] text-ink/75 md:col-span-4 md:mt-0">{s.what}</p>
              <p className="col-span-1 mt-2 text-right text-[0.9375rem] text-muted md:col-span-2 md:mt-0">{s.when}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
