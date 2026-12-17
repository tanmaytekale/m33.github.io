import { useEffect, useRef, useState } from "react";
import { BET } from "../content";
import { Tape } from "./Tape";
import { DayWipe } from "./DayWipe";

const DAYS = Array.from({ length: 45 }, (_, i) => i + 1);
/** one day every 9 ms: 45 days in about 0.4 seconds */
const TICK = 9;

/** 30 minutes of pitch, or 45 days of work. the squares, the photos and the words all run on one day counter. */
export function Bet() {
  const [day, setDay] = useState(1);
  const [target, setTarget] = useState<1 | 45>(1);
  const dayRef = useRef(1);
  const section = useRef<HTMLElement>(null);
  const played = useRef(false);

  // walk the counter toward the target, one day per tick
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dayRef.current = target;
      setDay(target);
      return;
    }
    const id = window.setInterval(() => {
      const cur = dayRef.current;
      if (cur === target) {
        window.clearInterval(id);
        return;
      }
      const next = cur + (target > cur ? 1 : -1);
      dayRef.current = next;
      setDay(next);
    }, TICK);
    return () => window.clearInterval(id);
  }, [target]);

  // the first time the section is properly on screen, run day 1 to day 45 once
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (played.current) return;
        if (entries.some((e) => e.isIntersecting)) {
          played.current = true;
          window.setTimeout(() => setTarget(45), 500);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    const teams = el.querySelector(".teams li");
    if (teams) io.observe(teams);
    return () => io.disconnect();
  }, []);

  const go = (t: 1 | 45) => {
    played.current = true;
    setTarget(t);
  };
  const done45 = day === 45;

  return (
    <section ref={section} id="the-45-days" className="section sheet s-red" aria-labelledby="bet-title">
      <div className="wrap">
        <Tape left="pointseven · the bet" right={`day ${String(day).padStart(2, "0")} / 45`} />

        <h2 id="bet-title" className="head head-xl">
          {BET.statement}
        </h2>
        <p className="body-lg measure">{BET.body}</p>

        <ol className="loop" aria-label="how each team works">
          {BET.loop.map((w, i) => (
            <li key={w}>
              <span>{w}</span>
              {i < BET.loop.length - 1 && <i aria-hidden="true">→</i>}
            </li>
          ))}
        </ol>

        <ol className="days" aria-label={`day ${day} of 45`}>
          {DAYS.map((d) => (
            <li key={d} className={d <= day ? "day is-on" : "day"}>
              {d === 1 || d === 45 ? <span>{d}</span> : null}
            </li>
          ))}
        </ol>

        <div className="daytoggle" role="group" aria-label="show the teams on day 1 or day 45">
          <button type="button" className="pop" aria-pressed={target === 1} onClick={() => go(1)}>
            day 1
          </button>
          <button type="button" className="pop" aria-pressed={target === 45} onClick={() => go(45)}>
            day 45
          </button>
        </div>

        <ul className="teams" aria-live="polite">
          {BET.teams.map((t, i) => (
            <li key={t.kind}>
              <DayWipe from={`day1-${t.kind}` as const} to={`team-${t.kind}` as const} day={day} order={i} />
              <h3>{t.name}</h3>
              <p>{done45 ? t.leaves : t.arrives}</p>
            </li>
          ))}
        </ul>

        <p className="source">{BET.note}</p>
      </div>
    </section>
  );
}
