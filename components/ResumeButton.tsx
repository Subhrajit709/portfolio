import { PROFILE } from "@/content/site";
import { FileIcon } from "./Icons";

export default function ResumeButton() {
  return (
    <a
      href={PROFILE.resume}
      target="_blank"
      rel="noopener noreferrer"
      className="group dither-box fixed bottom-4 right-4 z-50 grid size-11 place-items-center rounded-full text-ink sm:bottom-6 sm:right-6"
      aria-label="Open my résumé (PDF, opens in a new tab)"
    >
      <FileIcon className="size-[1.1rem]" />
      <span className="pointer-events-none absolute right-[calc(100%+0.6rem)] whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-[0.8125rem] font-medium text-paper opacity-0 transition-all duration-300 ease-expo group-hover:opacity-100 group-focus-visible:opacity-100">
        Résumé
      </span>
    </a>
  );
}
