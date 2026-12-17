import { CLOSE, FACTS, PS, SCOPE_TICKER } from "../content";
import { CountUp } from "./CountUp";
import { OrbitField } from "./OrbitField";
import { Reel } from "./Reel";

/** the pointseven door: the orbit behind the one title for this screen, then four numbers. */
export function PointSeven() {
  return (
    <section id="pointseven" className="ps sheet s-ink" aria-labelledby="ps-title">
      <div className="wrap ps-inner">
        <p className="status">
          <span className="status-dot" aria-hidden="true" />
          {PS.status}
        </p>

        <div className="ps-title-wrap">
          <OrbitField />
          <h2 id="ps-title" className="m33-title m33-rough ps-title">
            {PS.title}
          </h2>
        </div>
        <p className="ps-name">{PS.name}</p>

        <p className="ps-sub">{PS.sub}</p>
        <p className="body-lg ps-lede">{PS.lede}</p>
        <a className="btn btn-orange pop ps-apply" href={CLOSE.href} target="_blank" rel="noreferrer noopener">
          {CLOSE.cta}
        </a>

        <ul className="facts" aria-label="pointseven at a glance">
          {FACTS.map((f) => (
            <li key={f.unit}>
              <p className="fact-num">{f.numeric ? <CountUp to={Number(f.value)} /> : f.value}</p>
              <p className="fact-unit">{f.unit}</p>
              <p className="fact-label">{f.label}</p>
            </li>
          ))}
        </ul>
      </div>

      <Reel />

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="ticker-list">
              {SCOPE_TICKER.map((w) => (
                <li key={`${copy}-${w}`}>{w}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
