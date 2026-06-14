import { Link } from "react-router-dom";
import { useManifest, useCounter } from "../hooks";
import Reveal from "../components/Reveal";
import HeroCards from "../components/HeroCards";
import CardWall from "../components/CardWall";
import { COMPANY, STATS, GAME, MODES, FEATURES, RETENTION } from "../data/site";

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { ref, val } = useCounter(value);
  return (
    <div className="stat glass">
      <div className="num">
        <span ref={ref}>{val}</span>
        {suffix}
      </div>
      <div className="lbl">{label}</div>
    </div>
  );
}

export default function Home() {
  const m = useManifest();
  // Pick a spread of cards across factions for the floating hero stack.
  const heroCards: string[] = [];
  if (m) {
    for (const c of m.cards) {
      if (c.images.length) heroCards.push(c.images[Math.min(2, c.images.length - 1)].thumb);
    }
  }

  return (
    <>
      {/* HERO */}
      <header className="hero">
        <div className="hero-bgimg" />
        <div className="hero-orb" style={{ width: 480, height: 480, background: "var(--purple)", top: "-10%", insetInlineStart: "-8%" }} />
        <div className="hero-orb" style={{ width: 380, height: 380, background: "var(--cyan)", bottom: "0%", insetInlineEnd: "10%", opacity: 0.35 }} />
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Game Studio</span>
            <h1>
              VEYLAR
              <span className="red">RISE OF SHADOWS</span>
            </h1>
            <p className="lead">{GAME.tagline}. {GAME.intro}</p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#" aria-label="Get it on Google Play">
                ▶ Get it on Google Play
              </a>
              <Link className="btn btn-ghost" to="/game">Explore the Game</Link>
            </div>
          </div>
          {heroCards.length > 0 && <HeroCards images={heroCards} />}
        </div>
      </header>

      {/* STATS */}
      <section style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="stats">
            {STATS.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* STUDIO INTRO */}
      <section>
        <div className="container center">
          <Reveal>
            <span className="eyebrow">Who We Are</span>
            <h2 className="section-title">We Are a Game Studio</h2>
            <p className="section-sub">
              At {COMPANY.brand} ({COMPANY.legalName}) we build studio-quality mobile games —
              from card art and visual identity to competitive gameplay and sustainable monetization.
              Our first title, VEYLAR: Rise of Shadows, is a dark-fantasy card battle game.
            </p>
          </Reveal>
          <div className="grid-4" style={{ marginTop: 44 }}>
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 90}>
                <div className="feature glass" style={{ height: "100%" }}>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CARD WALL — living backdrop from our own cards */}
      <section className="wall-section">
        <CardWall rows={4} />
        <div className="container center">
          <Reveal>
            <span className="eyebrow">100+ Cards · 6 Factions</span>
            <h2 className="section-title">An Arena Forged in Shadow</h2>
            <p className="section-sub" style={{ marginInline: "auto" }}>
              Every card is hand-crafted artwork. Fire, Blood, Spirit, Shadow, Corruption and Death —
              each faction with its own identity.
            </p>
            <Link className="btn btn-primary" to="/cards" style={{ marginTop: 24 }}>
              Browse All Cards
            </Link>
          </Reveal>
        </div>
      </section>

      {/* GAME PREVIEW SPLIT */}
      <section>
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Our Product</span>
            <h2 className="section-title">VEYLAR — Battle of Dark Cards</h2>
            <p className="section-sub" style={{ maxWidth: "none" }}>
              A competitive card game with a dark, fantasy atmosphere; a blend of strategic combat,
              stage progression and deep customization. Six factions with unique visual identities
              and over 100 art cards.
            </p>
            <Link className="btn btn-primary" to="/game" style={{ marginTop: 24 }}>
              See the Full Game
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <div className="frame">
              {m?.game[0] && <img src={"/" + m.game[0]} alt="VEYLAR gameplay" />}
            </div>
          </Reveal>
        </div>
      </section>

      {/* MODES */}
      <section>
        <div className="container">
          <div className="center">
            <Reveal>
              <span className="eyebrow">Game Modes</span>
              <h2 className="section-title">Four Ways to Play</h2>
            </Reveal>
          </div>
          <div className="grid-4" style={{ marginTop: 40 }}>
            {MODES.map((mode, i) => (
              <Reveal key={mode.title} delay={i * 90}>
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

      {/* RETENTION LOOP */}
      <section>
        <div className="container center">
          <Reveal>
            <span className="eyebrow">Player Retention Loop</span>
            <h2 className="section-title">An Endless Loop of Experience</h2>
            <p className="section-sub">Daily rewards, campaign, PvP competition and the gem system combine into a loop that keeps players coming back.</p>
          </Reveal>
          <Reveal delay={120}>
            <div className="loop-row" style={{ marginTop: 36 }}>
              {RETENTION.map((r, i) => (
                <span key={r} style={{ display: "contents" }}>
                  <span className="loop-node">{r}</span>
                  {i < RETENTION.length - 1 && <span className="loop-arrow">⟶</span>}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="container">
          <Reveal>
            <div className="glass center" style={{ padding: "60px 30px" }}>
              <h2 className="section-title">Ready to Enter the World of VEYLAR?</h2>
              <p className="section-sub" style={{ marginInline: "auto" }}>
                Coming soon to Google Play. Discover the cards and factions right now.
              </p>
              <div className="hero-cta" style={{ justifyContent: "center", marginTop: 26 }}>
                <Link className="btn btn-primary" to="/cards">Explore Cards</Link>
                <Link className="btn btn-ghost" to="/contact">Contact Us</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
