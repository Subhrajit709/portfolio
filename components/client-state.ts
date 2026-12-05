"use client";

import { useSyncExternalStore } from "react";
import { PROFILE } from "@/content/site";

/* ---------- Local time in Bhubaneswar ---------- */

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: PROFILE.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

const subscribeClock = (cb: () => void) => {
  const id = window.setInterval(cb, 15_000);
  return () => window.clearInterval(id);
};

export function useLocalTime() {
  return useSyncExternalStore(subscribeClock, () => timeFormat.format(new Date()), () => "--:--");
}

/* ---------- Media queries, hydration-safe (false on the server and while hydrating) ---------- */

function makeMediaHook(query: string) {
  const subscribe = (cb: () => void) => {
    const mq = window.matchMedia(query);
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
  };
  return () =>
    useSyncExternalStore(
      subscribe,
      () => window.matchMedia(query).matches,
      () => false,
    );
}

export const useReducedMotionSafe = makeMediaHook("(prefers-reduced-motion: reduce)");
/** Desktop layout: wide and landscape. Tablets in portrait get the phone layout. */
export const useWideLayout = makeMediaHook("(min-width: 48rem) and (orientation: landscape)");
export const useCoarsePointer = makeMediaHook("(pointer: coarse)");

/* ---------- Mascot messaging ---------- */

export function mascotSay(text: string, ms = 3500) {
  window.dispatchEvent(new CustomEvent("mascot:say", { detail: { text, ms } }));
}
