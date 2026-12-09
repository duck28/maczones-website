import { useEffect, useRef } from "react";

/**
 * Interactive hero canvas ported from rollando.dev: a Swiss grid of short strokes
 * that smoothly rotate toward the cursor, lengthening and catching the product's
 * --accent signal colour near the pointer. Without a mouse, the focal point drifts
 * in a calm figure-eight. Stops drawing when off-screen, hidden, or under reduced motion.
 */
const SPACING = 30;
const SPACING_NARROW = 24;
const BASE_LEN = 4.5;
const GROW_LEN = 5.5;
const BASE_ALPHA_DARK = 0.14;
const GROW_ALPHA_DARK = 0.52;
const BASE_ALPHA_LIGHT = 0.11;
const GROW_ALPHA_LIGHT = 0.42;
const ALPHA_STEPS = 10;
const EASE = 0.095;

function parseHexRgb(color: string): [number, number, number] | null {
  const hex = color.trim();
  if (/^#[0-9a-f]{6}$/i.test(hex)) {
    return [
      parseInt(hex.slice(1, 3), 16),
      parseInt(hex.slice(3, 5), 16),
      parseInt(hex.slice(5, 7), 16),
    ];
  }
  const m = hex.match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/i);
  if (m) return [Number(m[1]), Number(m[2]), Number(m[3])];
  return null;
}

export function HeroField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let spacing = SPACING;
    let radius = 280;
    let px = 0;
    let py = 0;
    let tx = 0;
    let ty = 0;
    let pointerInside = false;
    let lastPointer = 0;
    let visible = true;
    let frame = 0;
    const start = performance.now();

    let isLight = document.documentElement.getAttribute("data-theme") === "light";
    let accentRgb: [number, number, number] = [255, 255, 255];

    const readTheme = () => {
      isLight = document.documentElement.getAttribute("data-theme") === "light";
      const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent");
      accentRgb = parseHexRgb(accent) ?? (isLight ? [13, 13, 13] : [255, 255, 255]);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      spacing = width < 720 ? SPACING_NARROW : SPACING;
      radius = Math.max(200, Math.min(width, height) * 0.42);
      if (!px && !py) {
        px = tx = width * 0.64;
        py = ty = height * 0.34;
      }
    };

    const drift = (now: number) => {
      const t = (now - start) / 1000;
      tx = width * (0.5 + 0.3 * Math.sin(t * 0.24));
      ty = height * (0.34 + 0.22 * Math.sin(t * 0.34 + 1.2));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      ctx.lineWidth = 1.25;
      const paths = Array.from({ length: ALPHA_STEPS }, () => new Path2D());
      const offset = spacing / 2;
      for (let gx = offset; gx < width; gx += spacing) {
        for (let gy = offset; gy < height; gy += spacing) {
          const dx = px - gx;
          const dy = py - gy;
          const dist = Math.hypot(dx, dy);
          const near = Math.max(0, 1 - dist / radius);
          const len = BASE_LEN + near * GROW_LEN;
          const ux = dist ? dx / dist : 1;
          const uy = dist ? dy / dist : 0;
          const step = Math.min(ALPHA_STEPS - 1, Math.floor(near * ALPHA_STEPS));
          const path = paths[step];
          if (path) {
            path.moveTo(gx - ux * len, gy - uy * len);
            path.lineTo(gx + ux * len, gy + uy * len);
          }
        }
      }
      const baseRgb: [number, number, number] = isLight ? [13, 13, 13] : [255, 255, 255];
      const baseA = isLight ? BASE_ALPHA_LIGHT : BASE_ALPHA_DARK;
      const growA = isLight ? GROW_ALPHA_LIGHT : GROW_ALPHA_DARK;

      paths.forEach((path, step) => {
        const ratio = (step + 0.5) / ALPHA_STEPS;
        const alpha = baseA + ratio * growA;
        const mix = step >= ALPHA_STEPS - 3 ? (step - (ALPHA_STEPS - 4)) / 3 : 0;
        const r = Math.round(baseRgb[0] + (accentRgb[0] - baseRgb[0]) * mix);
        const g = Math.round(baseRgb[1] + (accentRgb[1] - baseRgb[1]) * mix);
        const b = Math.round(baseRgb[2] + (accentRgb[2] - baseRgb[2]) * mix);
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.stroke(path);
      });
    };

    const tick = (now: number) => {
      frame = 0;
      if (!pointerInside || now - lastPointer > 5500) drift(now);
      px += (tx - px) * EASE;
      py += (ty - py) * EASE;
      draw();
      schedule();
    };

    const schedule = () => {
      if (!frame && visible && !document.hidden && !reduced.matches) {
        frame = requestAnimationFrame(tick);
      }
    };

    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      pointerInside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
      if (pointerInside) {
        tx = x;
        ty = y;
        lastPointer = performance.now();
      }
    };

    const restart = () => {
      readTheme();
      stop();
      if (reduced.matches) draw();
      else schedule();
    };

    readTheme();
    resize();
    draw();
    schedule();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw();
    });
    resizeObserver.observe(canvas);

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible) schedule();
      else stop();
    });
    visibility.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      readTheme();
      draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", restart);
    reduced.addEventListener("change", restart);

    return () => {
      stop();
      resizeObserver.disconnect();
      visibility.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", restart);
      reduced.removeEventListener("change", restart);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-field" aria-hidden="true" />;
}
