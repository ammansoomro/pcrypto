"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight animated cryptographic background: drifting hex glyphs +
 * floating particles drawn on a single canvas. Respects reduced-motion.
 */
export function CryptoBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let w = 0;
    let h = 0;

    const glyphs = "0123456789abcdef".split("");
    type P = { x: number; y: number; vy: number; ch: string; alpha: number; size: number };
    let parts: P[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(70, Math.floor((w * h) / 26000));
      parts = Array.from({ length: count }, () => seed(true));
    };

    const seed = (anywhere: boolean): P => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -20,
      vy: 0.18 + Math.random() * 0.5,
      ch: glyphs[Math.floor(Math.random() * glyphs.length)],
      alpha: 0.06 + Math.random() * 0.22,
      size: 10 + Math.random() * 6,
    });

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.y += p.vy;
        if (p.y > h + 20) Object.assign(p, seed(false));
        ctx.font = `${p.size}px var(--font-mono), monospace`;
        ctx.fillStyle = `rgba(54, 185, 255, ${p.alpha})`;
        ctx.fillText(p.ch, p.x, p.y);
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    if (!reduced) draw();
    else {
      // single static frame
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        ctx.font = `${p.size}px monospace`;
        ctx.fillStyle = `rgba(54,185,255,${p.alpha})`;
        ctx.fillText(p.ch, p.x, p.y);
      }
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* animated aurora gradient */}
      <div className="absolute -top-1/3 left-1/2 h-[60rem] w-[60rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-neon-600/20 via-neon-400/10 to-emerald-500/10 blur-3xl bg-gradient-animated" />
      {/* faint grid */}
      <div className="absolute inset-0 bg-grid-faint [background-size:46px_46px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] opacity-60" />
      {/* hex rain */}
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
