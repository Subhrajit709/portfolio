import { Fragment } from "react";

export type Token = { word: string; marked: boolean };

/** Splits "plain [[marked words]] plain" into words, remembering which were marked. */
export function tokenize(text: string): Token[] {
  const out: Token[] = [];
  text.split(/(\[\[.*?\]\])/).forEach((part) => {
    if (!part) return;
    const marked = part.startsWith("[[");
    const clean = marked ? part.slice(2, -2) : part;
    clean
      .split(/\s+/)
      .filter(Boolean)
      .forEach((word) => out.push({ word, marked }));
  });
  return out;
}

export function plain(text: string) {
  return text.replace(/\[\[|\]\]/g, "");
}

/** Static rendering with highlighted spans, for places without word animation. */
export function Marked({ text, color }: { text: string; color?: string }) {
  return (
    <>
      {text.split(/(\[\[.*?\]\])/).map((part, i) =>
        part.startsWith("[[") ? (
          <span key={i} style={{ color: color ?? "var(--color-blue)" }}>
            {part.slice(2, -2)}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
