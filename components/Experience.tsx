import { JOBS } from "@/content/site";
import { ArrowUpRight } from "./Icons";
import { MaskHeading, Reveal } from "./Reveal";

export default function Experience() {
  return (
    <section
      id="experience"
      data-mascot="badge"
      aria-labelledby="experience-title"
      className="bg-grid relative bg-paper pb-[clamp(6rem,14vw,12rem)] pt-[clamp(5rem,12vw,10rem)] text-ink"
    >
      <div className="page">
        <div className="flex items-start justify-between gap-6">
          <MaskHeading
            id="experience-title"
            text="Experience"
            className="font-display text-[clamp(3rem,13vw,4.5rem)] font-semibold leading-[0.9] tracking-[-0.04em] landscape:md:text-[min(7vw,12vh)]"
          />
          <p className="pt-2 text-right text-[0.9375rem] leading-tight text-muted">
            {JOBS.length}
            <br />
            roles
          </p>
        </div>

        <ol className="mt-[clamp(3rem,7vw,6rem)]">
          {JOBS.map((job) => (
            <Reveal
              as="li"
              key={job.org}
              className="grid grid-cols-4 gap-x-[var(--gutter)] gap-y-5 border-t border-ink/15 py-[clamp(2rem,4vw,3.5rem)] md:grid-cols-12"
            >
              <div className="col-span-4 md:col-span-3">
                <p className="font-display text-xl font-semibold tracking-[-0.02em]">{job.when}</p>
                <p className="mt-1 text-[0.9375rem] text-muted">{job.place}</p>
              </div>
              <div className="col-span-4 md:col-span-4">
                <h3 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
                  {job.org}
                </h3>
                <p className="mt-3 text-[0.9375rem] text-muted">{job.role}</p>
              </div>
              <div className="col-span-4 md:col-span-5">
                <ul className="space-y-4 text-[1.0625rem] leading-[1.55] text-ink/80">
                  {job.points.map((p) => (
                    <li key={p.slice(0, 32)} className="relative pl-5">
                      <span aria-hidden className="absolute left-0 top-[0.7em] size-1.5 bg-blue" />
                      {p}
                    </li>
                  ))}
                </ul>
                {job.link ? (
                  <a
                    href={job.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-6 inline-flex items-center gap-1.5 border-b border-current pb-0.5 text-[0.9375rem] font-medium"
                  >
                    {job.link.label}
                    <ArrowUpRight className="size-4 transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : null}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
