import Link from "next/link";
import { ArrowUpRight } from "@/components/Icons";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="bg-grid page flex min-h-svh flex-col justify-end bg-blue pb-[clamp(2rem,5vw,4rem)] text-paper">
      <p className="font-display text-[clamp(1.1rem,2.2vw,2rem)] font-light tracking-[-0.03em]">Error 404</p>
      <h1 className="mt-4 font-display text-[clamp(3rem,11vw,10rem)] font-semibold leading-[0.9] tracking-[-0.045em]">
        Nothing
        <br />
        lives <span className="font-light">here.</span>
      </h1>
      <p className="mt-8 max-w-md text-lg text-paper/75">The link might be old, or I moved something. Everything is on the home page.</p>
      <Link
        href="/"
        className="dither-box mt-10 inline-flex w-fit items-center gap-2 rounded-full px-5 py-3 text-[0.9375rem] font-medium text-ink"
      >
        Take me home
        <ArrowUpRight className="size-4" />
      </Link>
    </main>
  );
}
