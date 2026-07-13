"use client";

import { useEffect, useRef } from "react";

type Dot = { nx: number; ny: number; ph: number };

/**
 * Анимированная точечная карта России.
 * Силуэт берётся из /russia.svg (рисуется в offscreen-canvas, точки
 * раскладываются по маске). Анимация: лёгкое мерцание + световая «волна»,
 * бегущая с запада на восток. Уважает prefers-reduced-motion.
 */
export function RussiaDotMap({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isLight = tone === "light";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dots: Dot[] = [];
    let aspect = 2.1;
    let raf = 0;
    let disposed = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const buildDots = (img: HTMLImageElement) => {
      const R = 500;
      const off = document.createElement("canvas");
      off.width = R;
      off.height = R;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;
      octx.drawImage(img, 0, 0, R, R);
      const data = octx.getImageData(0, 0, R, R).data;

      const step = 6;
      const pts: { x: number; y: number }[] = [];
      let minX = R,
        minY = R,
        maxX = 0,
        maxY = 0;
      for (let y = 0; y < R; y += step) {
        for (let x = 0; x < R; x += step) {
          if (data[(y * R + x) * 4 + 3] > 110) {
            pts.push({ x, y });
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      const bw = Math.max(1, maxX - minX);
      const bh = Math.max(1, maxY - minY);
      aspect = bw / bh;
      dots = pts.map((p) => ({
        nx: (p.x - minX) / bw,
        ny: (p.y - minY) / bh,
        ph: Math.sin(p.x * 12.9898 + p.y * 78.233) * 43758.5453,
      })).map((d) => ({ ...d, ph: (d.ph - Math.floor(d.ph)) * Math.PI * 2 }));
    };

    const render = (tms: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      if (cw === 0 || ch === 0) {
        raf = requestAnimationFrame(render);
        return;
      }
      if (canvas.width !== Math.round(cw * dpr)) {
        canvas.width = Math.round(cw * dpr);
        canvas.height = Math.round(ch * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);

      const pad = 0.96;
      let drawW = cw * pad;
      let drawH = drawW / aspect;
      if (drawH > ch * pad) {
        drawH = ch * pad;
        drawW = drawH * aspect;
      }
      const ox = (cw - drawW) / 2;
      const oy = (ch - drawH) / 2;

      const time = reduce ? 0 : tms * 0.001;
      // «волна» проходит слева направо и делает паузу за краем
      const sweep = reduce ? 2 : ((time * 0.16) % 1.35) - 0.12;
      const baseR = Math.max(1.1, drawW / 440);

      for (const d of dots) {
        const sx = ox + d.nx * drawW;
        const sy = oy + d.ny * drawH;
        const tw = reduce ? 0.7 : 0.5 + 0.5 * Math.sin(time * 1.4 + d.ph);
        let a = 0.22 + 0.13 * tw;
        let r = baseR;

        const dist = Math.abs(d.nx - sweep);
        if (dist < 0.09) {
          const g = 1 - dist / 0.09;
          a += 0.6 * g * g;
          r += baseR * 1.8 * g;
          if (dist < 0.05) {
            const gl = 1 - dist / 0.05;
            ctx.beginPath();
            ctx.fillStyle = isLight
              ? `rgba(255,255,255,${0.28 * gl})`
              : `rgba(61,115,230,${0.24 * gl})`;
            ctx.arc(sx, sy, r * 2.6, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.beginPath();
        ctx.fillStyle = isLight
          ? `rgba(200,220,255,${Math.min(1, a + 0.16)})`
          : `rgba(42,95,208,${a})`;
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduce && !disposed) raf = requestAnimationFrame(render);
    };

    const img = new Image();
    img.onload = () => {
      if (disposed) return;
      buildDots(img);
      raf = requestAnimationFrame(render);
    };
    img.src = "/russia.svg";

    const onResize = () => {
      if (reduce) requestAnimationFrame(render);
    };
    window.addEventListener("resize", onResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [isLight]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );
}
