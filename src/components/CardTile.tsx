import { useRef } from "react";

// A card with pointer-driven 3D tilt + faction-colored glow.
// Shows the lightweight thumb; opens the full-res image on click.
export default function CardTile({
  thumb,
  full,
  glow,
  onOpen,
}: {
  thumb: string;
  full: string;
  glow: string;
  onOpen: (src: string) => void;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateY(${px * 18}deg) rotateX(${-py * 18}deg) translateZ(20px) scale(1.06)`;
    el.style.boxShadow = `0 24px 60px rgba(0,0,0,.6), 0 0 38px ${glow}`;
  };
  const onLeave = () => {
    const el = ref.current!;
    el.style.transform = "";
    el.style.boxShadow = "";
  };

  return (
    <div
      ref={ref}
      className="game-card"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={() => onOpen(full)}
    >
      <img src={"/" + thumb} alt="VEYLAR card" loading="lazy" />
    </div>
  );
}
