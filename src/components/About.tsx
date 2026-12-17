import { ABOUT, SITE } from "../content";
import { Photo } from "./Photo";
import { Tape } from "./Tape";

/** what m33 is: who it is for, how it behaves, what it runs, and why india needs it. */
export function About() {
  const p = ABOUT.painting;
  return (
    <section id="m33" className="section sheet s-ink" aria-labelledby="m33-title">
      <div className="wrap">
        <Tape left="what is m33" right="builders" />

        <div className="about-grid">
          <figure className="painting pop">
            <img src={p.src} alt={p.alt} width="900" height="720" loading="lazy" decoding="async" />
            <figcaption>
              {p.caption && <span>{p.caption}</span>}
              <span>{p.credit}</span>
            </figcaption>
          </figure>

          <div className="about-copy">
            <h2 id="m33-title" className="head">
              {ABOUT.statement}
            </h2>
            <p className="body-lg">{ABOUT.community}</p>
            <p className="body-md">{ABOUT.culture}</p>
          </div>
        </div>

        <ul className="runs" aria-label="what m33 runs">
          {ABOUT.activities.map((a) => (
            <li key={a.kind}>
              <Photo id={a.kind} />
              <h3>{a.name}</h3>
              <p className="run-line">{a.line}</p>
              <a className="run-go" href={a.go.href} {...(a.go.href.startsWith("http") ? { target: "_blank", rel: "noreferrer noopener" } : {})}>
                {a.go.label} →
              </a>
            </li>
          ))}
        </ul>

        <div className="origin">
          <h3 className="origin-title">{ABOUT.why.title}</h3>
          <p>{ABOUT.why.body}</p>
          <a className="btn btn-cream pop" href={SITE.join} target="_blank" rel="noreferrer noopener">
            {ABOUT.why.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
