import { useMemo, useState } from "react";
import { useManifest } from "../hooks";
import CardTile from "../components/CardTile";
import Reveal from "../components/Reveal";

export default function Cards() {
  const m = useManifest();
  const [active, setActive] = useState<string>("all");
  const [modal, setModal] = useState<string | null>(null);

  const glowOf = useMemo(() => {
    const map: Record<string, string> = {};
    m?.factions.forEach((f) => (map[f.key] = f.glow));
    return map;
  }, [m]);

  const visible = useMemo(() => {
    if (!m) return [];
    const list: { thumb: string; full: string; glow: string }[] = [];
    for (const c of m.cards) {
      if (active !== "all" && c.key !== active) continue;
      for (const img of c.images)
        list.push({ thumb: img.thumb, full: img.full, glow: glowOf[c.key] || "#8b5cf6" });
    }
    return list;
  }, [m, active, glowOf]);

  return (
    <>
      <section className="page-hero" style={{ paddingBottom: 0 }}>
        <div className="container">
          <Reveal>
            <span className="eyebrow">Cards Showcase</span>
            <h1 className="section-title">The VEYLAR Card Gallery</h1>
            <p className="section-sub center">
              Over 100 art cards across six factions. Hover any card to tilt it in 3D, and click to enlarge.
            </p>
          </Reveal>
        </div>
      </section>

      <section style={{ paddingTop: 30 }}>
        <div className="container">
          <div className="faction-tabs">
            <button
              className={`faction-tab ${active === "all" ? "active" : ""}`}
              style={active === "all" ? { background: "linear-gradient(120deg,var(--purple),var(--cyan))" } : undefined}
              onClick={() => setActive("all")}
            >
              All
            </button>
            {m?.factions.map((f) => (
              <button
                key={f.key}
                className={`faction-tab ${active === f.key ? "active" : ""}`}
                style={active === f.key ? { background: f.glow, boxShadow: `0 0 22px ${f.glow}` } : undefined}
                onClick={() => setActive(f.key)}
              >
                {f.en}
              </button>
            ))}
          </div>

          <div className="card-grid" key={active}>
            {visible.map((c, i) => (
              <div
                key={c.full}
                className="reveal in"
                style={{
                  animation: `dealIn .6s cubic-bezier(.2,.8,.2,1) both`,
                  animationDelay: `${Math.min(i * 35, 700)}ms`,
                }}
              >
                <CardTile thumb={c.thumb} full={c.full} glow={c.glow} onOpen={setModal} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {modal && (
        <div className="modal-back" onClick={() => setModal(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <img src={"/" + modal} alt="VEYLAR card enlarged" />
          </div>
        </div>
      )}

      <style>{`
        @keyframes dealIn {
          from { opacity: 0; transform: translateY(60px) rotate(-6deg) scale(.85); }
          to   { opacity: 1; transform: none; }
        }
      `}</style>
    </>
  );
}
