import { useRef } from "react";
import { useScrollSpy } from "../hooks";

const STOPS: readonly (readonly [string, string])[] = [
  ["m33", "m33"],
  ["frontiers", "frontiers"],
  ["events", "events"],
  ["pointseven", "pointseven"],
  ["for-founders", "for founders"],
  ["the-room", "the room"],
  ["who-we-pick", "who we pick"],
];

const IDS = STOPS.map(([id]) => id);

/** a thin line down the right edge with seven nodes, one per stop. fills as you scroll. */
export function Rail() {
  const fill = useRef<HTMLSpanElement>(null);
  const { active } = useScrollSpy(IDS, fill);
  return (
    <nav className="rail" aria-label="where you are on the page">
      <span className="rail-line" aria-hidden="true">
        <span className="rail-fill" ref={fill} style={{ transform: "scaleY(0)" }} />
      </span>
      <ul>
        {STOPS.map(([id, label]) => (
          <li key={id}>
            <a href={`#${id}`} className={active === id ? "rail-node is-on" : "rail-node"} aria-current={active === id ? "true" : undefined}>
              <span className="rail-label">{label}</span>
              <span className="rail-dot" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
