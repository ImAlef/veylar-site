import { useEffect, useRef, useState } from "react";
import type { Manifest } from "./types";

let cache: Manifest | null = null;

export function useManifest(): Manifest | null {
  const [data, setData] = useState<Manifest | null>(cache);
  useEffect(() => {
    if (cache) return;
    fetch("/data/manifest.json")
      .then((r) => r.json())
      .then((m: Manifest) => {
        cache = m;
        setData(m);
      })
      .catch(() => {});
  }, []);
  return data;
}

// Reveal-on-scroll: adds `.in` when element enters viewport.
export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

// Animated number counter when visible.
export function useCounter(target: number, duration = 1600) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.round(eased * target));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, duration]);
  return { ref, val };
}
