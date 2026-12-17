import { HERO, SITE } from "../content";
import { OrbitField } from "./OrbitField";
import { Tape } from "./Tape";

/** the title as big as it will go, the painting in its one rounded card, and a door to pointseven. */
export interface HeroPicture {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly credit: string;
}

export function Hero({ refined = false, picture }: { refined?: boolean; picture?: HeroPicture } = {}) {
  const p = picture ?? HERO.painting;
  const t = HERO.teaser;
  // the hero lab passes its own picture and renders many heroes, so it gets its own ids.
  const lab = picture !== undefined;
  return (
    <section id={lab ? undefined : "top"} className={refined ? "hero hero-r s-red" : "hero s-red"} aria-label={lab ? p.caption : undefined} aria-labelledby={lab ? undefined : "hero-title"}>
      <div className="wrap">
        <Tape left="deeptech builders" right="bom · blr · hyd" />
        <h1 id={lab ? undefined : "hero-title"} className="m33-title m33-rough hero-title">
          {HERO.title}
        </h1>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-sub">{HERO.sub}</p>
            <p className="body-lg">{HERO.lede}</p>
            <div className="hero-actions">
              <a className="btn btn-cream pop" href={SITE.join} target="_blank" rel="noreferrer noopener">
                join the community
              </a>
              <a className="btn btn-line pop" href="#pointseven">
                see pointseven
              </a>
            </div>
          </div>

          <figure className="painting painting-hero pop">
            <img src={p.src} alt={p.alt} width="1100" height="583" fetchPriority="high" decoding="async" />
            {!refined && (
            <div className="sticker" aria-hidden="true">
              <svg viewBox="0 0 200 200" focusable="false">
                <defs>
                  <path id="sticker-ring" d="M100 100 m-72 0 a72 72 0 1 1 144 0 a72 72 0 1 1 -144 0" />
                </defs>
                <text>
                  <textPath href="#sticker-ring" textLength="446" lengthAdjust="spacing">
                    deeptech builders · difficult things · india ·
                  </textPath>
                </text>
                <path d="M100 80 L120 100 L100 120 L80 100 Z" fill="#fffce1" />
              </svg>
            </div>
            )}
            <figcaption>
              <span>{p.caption}</span>
              <span>{p.credit}</span>
            </figcaption>
          </figure>
        </div>

        <a className="door" href="#pointseven" aria-label="pointseven, cohort 1, jump to the section">
          <OrbitField className="orbit-mini" />
          <p className="door-text">
            <b>{t.title}</b>
            <span>{t.line}</span>
            <em>{t.meta}</em>
          </p>
          <span className="door-go" aria-hidden="true">
            go
          </span>
        </a>
      </div>

    </section>
  );
}
