import type { CSSProperties } from "react";
import { FRONTIERS } from "../content";
import { Photo } from "./Photo";
import { Tape } from "./Tape";

/** five frontiers as five wide rows: a drawing, then the name. */
export function Frontiers() {
  return (
    <section id="frontiers" className="section sheet s-red" aria-labelledby="frontiers-title">
      <div className="wrap">
        <Tape left="frontiers" right="five" />
        <h2 id="frontiers-title" className="head head-xl">
          {FRONTIERS.statement}
        </h2>

        <ul className="rows">
          {FRONTIERS.items.map((f, i) => (
            <li key={f.kind} className="row" style={{ "--i": i } as CSSProperties}>
              <Photo id={`frontier-${f.kind}`} />
              <h3>{f.name}</h3>
            </li>
          ))}
        </ul>
        <p className="source">{FRONTIERS.note}</p>
      </div>
    </section>
  );
}
