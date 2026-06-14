import { Link } from "react-router-dom";
import { useManifest } from "../hooks";
import Reveal from "../components/Reveal";
import { MODES } from "../data/site";

const IDENTITY = [
  { title: "Art Cards", desc: "Bespoke artwork for every card with fantasy illustration." },
  { title: "Decorative Frames", desc: "High-detail profile frames with rich visuals." },
  { title: "Detailed UI", desc: "An interface designed for complete immersion." },
];

const REVENUE = [
  { title: "Gem Sales", desc: "The primary revenue source. Players buy gems to unlock cosmetic items, exclusive cards and customization content." },
  { title: "Rewarded Video", desc: "Players watch video ads to earn rewards such as chips or limited items — a non-paying acquisition path." },
];

const SHOP_ITEMS = [
  { title: "Avatar & Profile Image", desc: "A dedicated visual identity across every part of the game." },
  { title: "Profile Frame", desc: "Unique decorative frames around the player's profile." },
  { title: "Card Back", desc: "Exclusive designs shown on the back of cards in battle." },
  { title: "Cards & Card Items", desc: "Special cards and items that reinforce deck identity." },
];

export default function Game() {
  const m = useManifest();
  const g = (i: number) => (m?.game[i] ? "/" + m.game[i] : undefined);
  const Shot = ({ src, alt }: { src?: string; alt: string }) =>
    src ? <img src={src} alt={alt} /> : null;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Game Project Summary</span>
            <h1 className="section-title display" style={{ fontSize: "clamp(40px,8vw,80px)" }}>
              VEYLAR
            </h1>
            <p className="section-sub center" style={{ fontSize: 19 }}>
              A competitive dark-fantasy card battle game — a blend of strategic combat, stage progression and deep profile customization.
            </p>
          </Reveal>
        </div>
      </section>

      {/* big hero shot */}
      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="frame">
              <Shot src={g(0)} alt="VEYLAR gameplay" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Genre split */}
      <section>
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Genre & Experience</span>
            <h2 className="section-title">Fantasy Card Battle</h2>
            <p className="section-sub" style={{ maxWidth: "none" }}>
              Designed as a fantasy card-battler; players select and combine cards to execute
              their own strategy in every match. The visual world is built on a dark-fantasy theme
              with decorative frames, bespoke artwork and a rich interface.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="frame"><Shot src={g(2)} alt="Visual identity" /></div>
          </Reveal>
        </div>
      </section>

      {/* Modes */}
      <section>
        <div className="container">
          <div className="center">
            <Reveal>
              <span className="eyebrow">Game Modes</span>
              <h2 className="section-title">Random · PvP · Campaign · Shop</h2>
            </Reveal>
          </div>
          <div className="grid-4" style={{ marginTop: 40 }}>
            {MODES.map((mode, i) => (
              <Reveal key={mode.title} delay={i * 80}>
                <div className="feature glass" style={{ height: "100%" }}>
                  <span className="ico">{mode.icon}</span>
                  <h3>{mode.title}</h3>
                  <p>{mode.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Campaign shot */}
      <section>
        <div className="container split">
          <Reveal delay={120}>
            <div className="frame"><Shot src={g(3) || g(1)} alt="Campaign" /></div>
          </Reveal>
          <Reveal>
            <span className="eyebrow">Campaign</span>
            <h2 className="section-title">A Path of Progression</h2>
            <p className="section-sub" style={{ maxWidth: "none" }}>
              A progression path of challenging stages and exclusive rewards. Each stage brings the
              player one step closer to mastering every faction.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Visual identity */}
      <section>
        <div className="container">
          <div className="center">
            <Reveal>
              <span className="eyebrow">Visual Identity</span>
              <h2 className="section-title">A Dark-Fantasy World</h2>
            </Reveal>
          </div>
          <div className="grid-3" style={{ marginTop: 40 }}>
            {IDENTITY.map((it, i) => (
              <Reveal key={it.title} delay={i * 90}>
                <div className="feature glass" style={{ height: "100%" }}>
                  <h3>{it.title}</h3>
                  <p>{it.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Revenue */}
      <section>
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Revenue Model</span>
            <h2 className="section-title">Monetization</h2>
            <div className="grid-2" style={{ marginTop: 24, gridTemplateColumns: "1fr" }}>
              {REVENUE.map((r) => (
                <div key={r.title} className="feature glass">
                  <h3>{r.title}</h3>
                  <p>{r.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="frame"><Shot src={g(4) || g(1)} alt="Shop" /></div>
          </Reveal>
        </div>
      </section>

      {/* Shop items */}
      <section>
        <div className="container">
          <div className="center">
            <Reveal>
              <span className="eyebrow">Customization</span>
              <h2 className="section-title">Items You Can Buy With Gems</h2>
              <p className="section-sub">The player's profile mirrors their identity — every frame, avatar and card tells the story of a distinct player.</p>
            </Reveal>
          </div>
          <div className="grid-4" style={{ marginTop: 40 }}>
            {SHOP_ITEMS.map((it, i) => (
              <Reveal key={it.title} delay={i * 80}>
                <div className="feature glass" style={{ height: "100%" }}>
                  <h3>{it.title}</h3>
                  <p>{it.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="container">
          <Reveal>
            <div className="glass center" style={{ padding: "56px 30px" }}>
              <h2 className="section-title">100+ Cards Across 6 Factions Await</h2>
              <div className="hero-cta" style={{ justifyContent: "center", marginTop: 24 }}>
                <Link className="btn btn-primary" to="/cards">Enter the Card Gallery</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
