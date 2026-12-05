"use client";

import { useEffect, useRef } from "react";

const BAYER4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((n) => (n + 0.5) / 16);

/**
 * A field of chunky pixels over a picture that dissolves in ordered-dither
 * order once `play` turns true, so screens look like they "develop".
 */
export default function DitherCover({
  play,
  color,
  cell = 6,
  duration = 1100,
  delay = 0,
}: {
  play: boolean;
  color: string;
  cell?: number;
  duration?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || done.current) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.ceil(r.width / cell));
      canvas.height = Math.max(1, Math.ceil(r.height / cell));
    };

    const draw = (p: number) => {
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) if (BAYER4[((y & 3) << 2) | (x & 3)] >= p) ctx.fillRect(x, y, 1, 1);
    };

    size();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      done.current = true;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    if (!play) {
      draw(0.5); // a half-tone veil while waiting
      return;
    }

    let raf = 0;
    const start = performance.now() + delay;
    const tick = (now: number) => {
      const p = Math.max(0, Math.min(1, (now - start) / duration));
      // Starts from the veil and eases out to nothing.
      draw(0.5 + 0.55 * (1 - Math.pow(1 - p, 2)));
      if (p < 1) raf = requestAnimationFrame(tick);
      else done.current = true;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [play, color, cell, duration, delay]);

  return <canvas ref={ref} aria-hidden className="pixelated pointer-events-none absolute inset-0 z-10 h-full w-full" />;
}
