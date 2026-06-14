import { Link } from "react-router-dom";
import { COMPANY } from "../data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="nav-logo" style={{ marginBottom: 16 }}>
            <span className="dot" />
            <span>{COMPANY.brand}</span>
          </div>
          <p>Game studio — creators of VEYLAR: Rise of Shadows.</p>
          <p>{COMPANY.legalName}</p>
          <div className="socials" style={{ marginTop: 16 }}>
            {COMPANY.social.map((s) => (
              <a key={s.name} href={s.href} aria-label={s.name} target="_blank" rel="noreferrer">
                {s.name[0]}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4>Navigation</h4>
          <p><Link to="/">Home</Link></p>
          <p><Link to="/game">VEYLAR Game</Link></p>
          <p><Link to="/cards">Card Gallery</Link></p>
          <p><Link to="/contact">Contact Us</Link></p>
        </div>
        <div>
          <h4>Contact</h4>
          <p><a href={COMPANY.phoneHref} dir="ltr">{COMPANY.phone}</a></p>
          <p><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p>
          <p>{COMPANY.address}</p>
        </div>
      </div>
      <div className="footer-bottom">{COMPANY.copyright}</div>
    </footer>
  );
}
