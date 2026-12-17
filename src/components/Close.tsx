import { CLOSE, SITE, SOCIAL } from "../content";
import { Interlude } from "./Interlude";
import { SafeLink } from "./Placeholder";
import { Tape } from "./Tape";

/** the close and the footer. the one cream button is the ask. */
export function Close() {
  return (
    <section id="signup" className="section close sheet s-red" aria-labelledby="close-title">
      <div className="wrap">
        <Interlude />

        <Tape left={CLOSE.line} />

        <h2 id="close-title" className="m33-title m33-rough close-title">
          {CLOSE.title}
        </h2>

        <p className="close-sub">{CLOSE.sub}</p>

        <SafeLink className="btn btn-orange pop" href={CLOSE.href}>
          {CLOSE.cta}
        </SafeLink>

        <footer className="footer">
          <img src="./brand/m33-wordmark-cream.webp" alt="m33" width="112" height="49" loading="lazy" decoding="async" />
          <p className="footer-tag">{SITE.tagline}</p>
          <ul className="footer-links">
            <li>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              <a href={SITE.join} target="_blank" rel="noreferrer noopener">
                join the community
              </a>
            </li>
            {SOCIAL.map((s) => (
              <li key={s.label}>
                <SafeLink href={s.href}>{s.label}</SafeLink>
              </li>
            ))}
          </ul>
          <p className="footer-end">you reached the bottom. go build something.</p>
          <p className="footer-legal">© 2026 m33 · pointseven is a residency by the m33 team</p>
        </footer>
      </div>
    </section>
  );
}
