"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { MASCOT_LINES } from "@/content/site";
import { useCoarsePointer, useReducedMotionSafe, useWideLayout } from "./client-state";
import { tokenize } from "./text";

type Mode = "hero" | "about" | "left" | "right" | "badge" | "contact";
type Message = { id: number; text: string };

const EASE = [0.16, 1, 0.3, 1] as const;
const ASPECT = 155 / 200; // tone map width / height
const CELL = 3; // on-screen size of one dither pixel, in CSS px

// 8x8 Bayer matrix, normalised to 0..1
const BAYER = (() => {
  const m = [
    0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30,
    54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23,
    61, 29, 53, 21,
  ];
  return Float32Array.from(m, (n) => (n + 0.5) / 64);
})();

/* ---------- viewport size as an external store, so the render stays hydration-safe ---------- */

const subscribeResize = (cb: () => void) => {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
};
const viewportSnapshot = () => `${window.innerWidth}x${window.innerHeight}`;

function useViewport() {
  const snap = useSyncExternalStore(subscribeResize, viewportSnapshot, () => "0x0");
  const [w, h] = snap.split("x").map(Number);
  return { vw: w, vh: h };
}

/* ---------- where the figure sits in each mode ---------- */

type Box = { x: number; y: number; w: number; h: number; badge: boolean };

function place(mode: Mode, vw: number, vh: number, wide: boolean): Box {
  const margin = Math.min(48, Math.max(20, vw * 0.028));
  if (mode === "badge") {
    const s = wide ? 172 : 104;
    const inset = wide ? 18 : 12;
    return { x: inset, y: vh - inset - s, w: s, h: s, badge: true };
  }
  let h: number;
  let x: number;
  if (wide) {
    if (mode === "hero" || mode === "contact") {
      h = Math.min(vh * 0.74, (vw * 0.3) / ASPECT);
      x = vw - margin - h * ASPECT - vw * 0.01;
    } else {
      h = Math.min(vh * 0.56, (vw * 0.26) / ASPECT);
      x = mode === "right" ? vw - margin - h * ASPECT : margin;
    }
  } else if (mode === "hero") {
    h = Math.min(vh * 0.5, (vw * 0.82) / ASPECT);
    x = (vw - h * ASPECT) / 2 - vw * 0.1;
  } else if (mode === "contact") {
    h = Math.min(vh * 0.36, (vw * 0.62) / ASPECT);
    x = vw - margin - h * ASPECT;
  } else {
    h = Math.min(vh * 0.27, (vw * 0.44) / ASPECT);
    x = margin * 0.4;
  }
  return { x, y: vh - h, w: h * ASPECT, h, badge: false };
}

/* ---------- tone map, loaded once ---------- */

type Tone = { w: number; h: number; v: Float32Array; a: Float32Array };
let tonePromise: Promise<Tone> | null = null;

function loadTone(): Promise<Tone> {
  tonePromise ??= new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      if (!ctx) return reject(new Error("no 2d context"));
      ctx.drawImage(img, 0, 0);
      const d = ctx.getImageData(0, 0, c.width, c.height).data;
      const n = c.width * c.height;
      const v = new Float32Array(n);
      const a = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        v[i] = d[i * 4] / 255;
        a[i] = d[i * 4 + 3] / 255;
      }
      resolve({ w: c.width, h: c.height, v, a });
    };
    img.onerror = reject;
    img.src = "/me/tone.png";
  });
  return tonePromise;
}

/** Box-filters the tone map down to a grid of `rows` rows. */
function resample(t: Tone, rows: number): Tone {
  if (rows >= t.h) return t;
  const cols = Math.max(1, Math.round(rows * (t.w / t.h)));
  const v = new Float32Array(cols * rows);
  const a = new Float32Array(cols * rows);
  for (let y = 0; y < rows; y++) {
    const y0 = Math.floor((y * t.h) / rows);
    const y1 = Math.max(y0 + 1, Math.floor(((y + 1) * t.h) / rows));
    for (let x = 0; x < cols; x++) {
      const x0 = Math.floor((x * t.w) / cols);
      const x1 = Math.max(x0 + 1, Math.floor(((x + 1) * t.w) / cols));
      let sv = 0;
      let sa = 0;
      let n = 0;
      for (let yy = y0; yy < y1; yy++)
        for (let xx = x0; xx < x1; xx++) {
          const i = yy * t.w + xx;
          sv += t.v[i] * t.a[i];
          sa += t.a[i];
          n++;
        }
      a[y * cols + x] = sa / n;
      v[y * cols + x] = sa > 0 ? sv / sa : 0;
    }
  }
  return { w: cols, h: rows, v, a };
}

/* ---------- the dithered portrait ---------- */

function DitherPortrait({ rows, still }: { rows: number; still: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let raf = 0;
    let disposed = false;
    const pointer = { tx: -0.4, ty: -0.6, x: -0.4, y: -0.6 };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.3;
      pointer.tx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.5)));
      pointer.ty = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.5)));
    };

    loadTone()
      .then((full) => {
        if (disposed) return;
        const t = resample(full, rows);
        canvas.width = t.w;
        canvas.height = t.h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        const img = ctx.createImageData(t.w, t.h);
        const px = img.data;
        const start = performance.now();
        let last = 0;

        const draw = (now: number) => {
          const reveal = still ? 1 : Math.min(1, (now - start) / 900);
          pointer.x += (pointer.tx - pointer.x) * 0.08;
          pointer.y += (pointer.ty - pointer.y) * 0.08;
          const breathe = still ? 0 : now / 1000;
          for (let y = 0; y < t.h; y++) {
            const ny = y / t.h - 0.5;
            const wave = still ? 0 : 0.018 * Math.sin(breathe * 1.7 + y * 0.11);
            for (let x = 0; x < t.w; x++) {
              const i = y * t.w + x;
              const o = i * 4;
              const threshold = BAYER[((y & 7) << 3) | (x & 7)];
              if (t.a[i] < 0.5 || threshold > reveal) {
                px[o + 3] = 0;
                continue;
              }
              const light = 0.22 * ((x / t.w - 0.5) * pointer.x + ny * pointer.y);
              const on = t.v[i] + light + wave > threshold;
              // paper #fbfbf8 / ink #0b0b0c
              px[o] = on ? 251 : 11;
              px[o + 1] = on ? 251 : 11;
              px[o + 2] = on ? 248 : 12;
              px[o + 3] = 255;
            }
          }
          ctx.putImageData(img, 0, 0);
        };

        const loop = (now: number) => {
          raf = requestAnimationFrame(loop);
          if (document.hidden || now - last < 40) return; // ~25 fps is plenty for this
          last = now;
          draw(now);
        };

        if (still) draw(performance.now());
        else {
          window.addEventListener("pointermove", onMove, { passive: true });
          raf = requestAnimationFrame(loop);
        }
      })
      .catch(() => {
        /* the figure simply stays empty if the image fails */
      });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [rows, still]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pixelated absolute inset-0 h-full w-full object-contain object-bottom"
    />
  );
}

/* ---------- speech bubble ---------- */

function Bubble({ message, shift }: { message: Message; shift: number }) {
  const words = tokenize(message.text);
  return (
    <motion.div
      key={message.id}
      initial={{ opacity: 0, scale: 0.85, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 6, transition: { duration: 0.2 } }}
      transition={{ duration: 0.5, ease: EASE }}
      style={{ x: shift, transformOrigin: "50% 100%" }}
      className="pointer-events-none absolute bottom-[calc(100%+1.25rem)] left-1/2 w-max max-w-[min(20rem,78vw)] -translate-x-1/2"
    >
      <p
        role="status"
        className="dither-box rounded-[1.1rem] px-5 py-3.5 font-display text-[clamp(1rem,1.5vw,1.375rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink"
      >
        {words.map((t, i) => (
          <motion.span
            key={i}
            className="inline-block"
            style={{ color: t.marked ? "var(--color-blue)" : undefined, marginRight: "0.25em" }}
            initial={{ opacity: 0, y: "0.35em" }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.12 + i * 0.045, ease: EASE }}
          >
            {t.word}
          </motion.span>
        ))}
      </p>
      {/* tail */}
      <span
        aria-hidden
        className="absolute left-1/2 top-full block size-0 -translate-x-1/2 border-x-[9px] border-t-[11px] border-x-transparent border-t-paper"
        style={{ marginLeft: -shift }}
      />
    </motion.div>
  );
}

/* ---------- the mascot ---------- */

export default function Mascot() {
  const { vw, vh } = useViewport();
  const wide = useWideLayout();
  const coarse = useCoarsePointer();
  const reduced = useReducedMotionSafe();
  const [mode, setMode] = useState<Mode>("hero");
  const [message, setMessage] = useState<Message | null>(null);
  const [override, setOverride] = useState(false);
  const idRef = useRef(0);
  const timers = useRef<number[]>([]);
  const hintedRef = useRef(false);
  const modeRef = useRef<Mode>("hero");
  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  const say = useCallback((text: string, ms?: number) => {
    idRef.current += 1;
    setMessage({ id: idRef.current, text });
    if (ms) {
      setOverride(true);
      const t = window.setTimeout(() => setOverride(false), ms);
      timers.current.push(t);
    }
  }, []);

  // Which section is under the middle of the screen decides the pose.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-mascot]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setMode((e.target as HTMLElement).dataset.mascot as Mode);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Greeting, then the hint.
  useEffect(() => {
    const list = timers.current;
    const first = window.setTimeout(() => {
      let back = false;
      try {
        back = localStorage.getItem("visited") === "1";
        localStorage.setItem("visited", "1");
      } catch {
        /* storage blocked */
      }
      say(back ? MASCOT_LINES.returning : MASCOT_LINES.hello);
    }, 1100);
    list.push(first);
    return () => list.forEach((t) => window.clearTimeout(t));
  }, [say]);

  useEffect(() => {
    if (!message || hintedRef.current || mode !== "hero") return;
    hintedRef.current = true;
    const t = window.setTimeout(() => {
      if (modeRef.current === "hero") say(coarse ? MASCOT_LINES.hintTouch : MASCOT_LINES.hint);
    }, 6000);
    timers.current.push(t);
  }, [message, mode, coarse, say]);

  // Arriving at the contact section.
  const contactSeen = useRef(false);
  useEffect(() => {
    if (mode !== "contact" || contactSeen.current) return;
    contactSeen.current = true;
    const t = window.setTimeout(() => say(MASCOT_LINES.contact), 500);
    timers.current.push(t);
  }, [mode, say]);

  // Other components can make him talk.
  useEffect(() => {
    const onSay = (e: Event) => {
      const { text, ms } = (e as CustomEvent<{ text: string; ms?: number }>).detail;
      say(text, ms ?? 3500);
    };
    window.addEventListener("mascot:say", onSay);
    return () => window.removeEventListener("mascot:say", onSay);
  }, [say]);

  // Drag physics: tilt with horizontal speed.
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const vx = useVelocity(dragX);
  const tilt = useSpring(useTransform(vx, [-2000, 0, 2000], [-22, 0, 22], { clamp: true }), {
    stiffness: 260,
    damping: 18,
  });
  const [grabbed, setGrabbed] = useState(false);
  const [hop, setHop] = useState(0);

  if (vw === 0) return null; // server render and first hydration pass

  const box = place(mode, vw, vh, wide);
  const rows = Math.max(36, Math.min(200, Math.round((box.badge ? box.h * 0.82 : box.h) / CELL)));
  const talkative = mode === "hero" || mode === "contact" || (override && !box.badge);
  const bubbleShift = Math.min(
    Math.max(0, 16 + 160 - (box.x + box.w / 2)),
    Math.max(-(box.w / 2), vw - 16 - 160 - (box.x + box.w / 2)),
  );
  const canDrag = !coarse && !reduced && !box.badge;

  const poke = () => {
    if (!coarse) return;
    const lines = MASCOT_LINES.poked;
    say(lines[Math.floor(Math.random() * lines.length)], 2600);
    setHop((n) => n + 1);
  };

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-30"
      initial={false}
      animate={{ x: box.x, y: box.y, width: box.w, height: box.h }}
      transition={{ duration: 1.1, ease: EASE }}
    >
      <AnimatePresence>
        {talkative && message ? <Bubble key={message.id} message={message} shift={bubbleShift} /> : null}
      </AnimatePresence>

      <motion.div
        className="pointer-events-auto absolute inset-0"
        drag={canDrag}
        dragSnapToOrigin
        dragElastic={0.9}
        dragTransition={{ bounceStiffness: 220, bounceDamping: 14 }}
        whileDrag={{ scale: 1.06 }}
        onDragStart={() => {
          setGrabbed(true);
          say(MASCOT_LINES.grabbed, 2400);
        }}
        onDragEnd={() => {
          setGrabbed(false);
          say(MASCOT_LINES.dropped, 2400);
        }}
        onTap={poke}
        style={{
          x: dragX,
          y: dragY,
          rotate: tilt,
          cursor: canDrag ? (grabbed ? "grabbing" : "grab") : coarse && !box.badge ? "pointer" : "default",
          touchAction: "pan-y",
          transformOrigin: "50% 15%",
        }}
      >
        <motion.div
          key={hop}
          className="absolute inset-0"
          initial={hop ? { y: 0 } : false}
          animate={hop ? { y: [0, -26, 0, -8, 0] } : undefined}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* badge frame */}
          <motion.div
            className="absolute inset-0 overflow-hidden"
            initial={false}
            animate={{
              borderRadius: box.badge ? "50%" : "0%",
              backgroundColor: box.badge ? "rgba(251,251,248,1)" : "rgba(251,251,248,0)",
              boxShadow: box.badge ? "inset 0 0 0 2px #2261e9" : "inset 0 0 0 0px rgba(34,97,233,0)",
            }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <motion.div
              className="absolute"
              initial={false}
              animate={
                box.badge
                  ? { left: "14%", top: "14%", width: "72%", height: "86%" }
                  : { left: "0%", top: "0%", width: "100%", height: "100%" }
              }
              transition={{ duration: 0.8, ease: EASE }}
            >
              <DitherPortrait rows={rows} still={reduced} />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
