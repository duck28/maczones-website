import { useEffect } from "react";

const REVEAL_SELECTOR = [
  "main .section-head",
  "main .hairline-cell",
  "main .split-col",
  "main .numbered-row",
  "main .changelog-row",
  "main .faq-item",
  "main .support-box",
  "main .editorial-lead-col",
].join(", ");

/**
 * Progressive-enhancement motion controller modeled after rollando.dev:
 * - Drives `--scroll-progress` (0..1) on :root for the hairline progress bar
 * - Staggers scroll-triggered reveals across sections and hairline grids
 * - Leaves SSR HTML and prefers-reduced-motion 100% visible with zero hidden traps
 */
export function useSiteMotion() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      root.style.setProperty("--scroll-progress", progress.toFixed(4));
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    if (reduced || typeof IntersectionObserver === "undefined") {
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        if (rafId) cancelAnimationFrame(rafId);
      };
    }

    const targets = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
    const parentCounts = new Map<Element, number>();

    targets.forEach((el) => {
      const parent = el.parentElement ?? document.body;
      const idx = parentCounts.get(parent) ?? 0;
      parentCounts.set(parent, idx + 1);
      el.setAttribute("data-reveal", "");
      el.style.setProperty("--reveal-i", String(Math.min(idx, 6)));

      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add("is-visible");
      }
    });

    root.classList.add("motion-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    );

    targets.forEach((el) => {
      if (!el.classList.contains("is-visible")) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);
}
