import Reveal from "../components/Reveal";
import { COMPANY } from "../data/site";

export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Contact</span>
            <h1 className="section-title">Get in Touch</h1>
            <p className="section-sub center">
              For partnership, publishing or any question about {COMPANY.brand} and the VEYLAR game, reach out to us.
            </p>
          </Reveal>
        </div>
      </section>

      <section style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="contact-grid">
            <Reveal>
              <a className="contact-item feature glass" href={COMPANY.phoneHref} style={{ display: "block" }}>
                <div className="ico">📞</div>
                <div>Phone</div>
                <div className="v">{COMPANY.phone}</div>
              </a>
            </Reveal>
            <Reveal delay={90}>
              <a className="contact-item feature glass" href={`mailto:${COMPANY.email}`} style={{ display: "block" }}>
                <div className="ico">✉️</div>
                <div>Email</div>
                <div className="v">{COMPANY.email}</div>
              </a>
            </Reveal>
            <Reveal delay={180}>
              <div className="contact-item feature glass">
                <div className="ico">📍</div>
                <div>Address</div>
                <div className="v">{COMPANY.address}</div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="glass center" style={{ marginTop: 28, padding: "40px 24px" }}>
              <div style={{ fontWeight: 700, marginBottom: 6 }}>{COMPANY.legalName}</div>
              <div className="socials" style={{ justifyContent: "center", marginTop: 16 }}>
                {COMPANY.social.map((s) => (
                  <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name}>
                    {s.name[0]}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
