import { useEffect, useRef } from "react";

// Interactive floating card stack: cards drift on their own, follow the cursor
// with a parallax pull, and scatter away when the pointer gets close.
const BASE = [
  { x: 64, y: 6, rot: -10, depth: 1.0, z: 5 },
  { x: 30, y: -4, rot: 7, depth: 0.8, z: 4 },
  { x: 4, y: 30, rot: -3, depth: 0.65, z: 3 },
  { x: 40, y: 44, rot: 5, depth: 0.5, z: 2 },
  { x: 8, y: 60, rot: -7, depth: 0.4, z: 1 },
];

export default function HeroCards({ images }: { images: string[] }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mouse = useRef({ x: 0.5, y: 0.5, active: false });

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const t0 = performance.now();

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      mouse.current.x = (e.clientX - r.left) / r.width;
      mouse.current.y = (e.clientY - r.top) / r.height;
      mouse.current.active = true;
    };
    const onLeave = () => (mouse.current.active = false);
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);

    const tick = (now: number) => {
      const t = (now - t0) / 1000;
      const { x: mx, y: my, active } = mouse.current;
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const b = BASE[i % BASE.length];
        // gentle self-floating
        const floatY = Math.sin(t * 1.1 + i) * 12 * (reduce ? 0 : 1);
        const floatX = Math.cos(t * 0.8 + i) * 8 * (reduce ? 0 : 1);
        // parallax pull toward cursor (deeper cards move more)
        const par = active ? (mx - 0.5) * 40 * b.depth : 0;
        const parY = active ? (my - 0.5) * 40 * b.depth : 0;
        // repulsion: push card away from cursor when close
        let rx = 0, ry = 0, extraRot = 0, scale = 1;
        if (active) {
          const cardCx = b.x / 100;
          const cardCy = (b.y + 28) / 100;
          const dx = cardCx - mx;
          const dy = cardCy - my;
          const dist = Math.hypot(dx, dy);
          const force = Math.max(0, 1 - dist / 0.45);
          rx = (dx / (dist || 1)) * force * 70;
          ry = (dy / (dist || 1)) * force * 70;
          extraRot = force * (dx > 0 ? 14 : -14);
          scale = 1 + force * 0.12;
        }
        el.style.transform =
          `translate(${floatX + par + rx}px, ${floatY + parY + ry}px) ` +
          `rotate(${b.rot + extraRot}deg) scale(${scale})`;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="hero-cards" ref={wrapRef}>
      {images.slice(0, 5).map((src, i) => (
        <div
          key={src}
          ref={(el) => { cardRefs.current[i] = el; }}
          className="fc"
          style={{
            height: 280,
            top: `${BASE[i].y}%`,
            insetInlineStart: `${BASE[i].x}%`,
            zIndex: BASE[i].z,
          }}
        >
          <img src={"/" + src} alt="VEYLAR card" />
        </div>
      ))}
    </div>
  );
}
