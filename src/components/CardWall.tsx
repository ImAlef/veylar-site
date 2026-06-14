import { useMemo } from "react";
import { useManifest } from "../hooks";

// A living, video-like backdrop built from our own card art:
// several rows of cards drifting in alternating directions.
export default function CardWall({ rows = 4 }: { rows?: number }) {
  const m = useManifest();
  const pool = useMemo(() => {
    if (!m) return [];
    const all: string[] = [];
    m.cards.forEach((c) => c.images.forEach((img) => all.push(img.thumb)));
    // shuffle (stable per mount)
    return all.sort(() => Math.random() - 0.5);
  }, [m]);

  if (!pool.length) return null;

  const rowOf = (idx: number) => {
    const slice = pool.slice((idx * 9) % pool.length, ((idx * 9) % pool.length) + 9);
    const filled = slice.length < 9 ? [...slice, ...pool.slice(0, 9 - slice.length)] : slice;
    return [...filled, ...filled]; // duplicate for seamless loop
  };

  return (
    <div className="cardwall" aria-hidden="true">
      {Array.from({ length: rows }).map((_, r) => (
        <div
          key={r}
          className="cardwall-row"
          style={{
            animationDuration: `${44 + r * 9}s`,
            animationDirection: r % 2 ? "reverse" : "normal",
          }}
        >
          {rowOf(r).map((src, i) => (
            <img key={src + i} src={"/" + src} alt="" loading="lazy" />
          ))}
        </div>
      ))}
      <div className="cardwall-veil" />
    </div>
  );
}
