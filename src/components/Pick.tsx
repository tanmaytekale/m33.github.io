import { useState } from "react";
import { PICK } from "../content";
import { Tape } from "./Tape";

/** who pointseven picks: five criteria as rows, and what is in and out of scope. */
export function Pick() {
  const [active, setActive] = useState<number>(0);

  return (
    <section id="who-we-pick" className="section ps-part s-ink" aria-labelledby="pick-title">
      <div className="wrap">
        <Tape left="pointseven · who we pick" right="seven per cohort" />

        <h2 id="pick-title" className="head head-xl">
          {PICK.heading}
        </h2>
        <p className="body-lg measure">{PICK.lede}</p>

        <ul className="criteria" aria-label="what we look for">
          {PICK.criteria.map((c, i) => {
            const on = i === active;
            return (
              <li key={c.name} className={on ? "criterion is-on" : "criterion"}>
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <span className="criterion-name">{c.name}</span>
                  <span className="criterion-line">{c.line}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="scope">
          <div>
            <h3 className="sub">in scope</h3>
            <ul className="chips">
              {PICK.inScope.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="sub">not a fit</h3>
            <ul className="nofit">
              {PICK.notAFit.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}
