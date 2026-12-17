import { useEffect, useRef, useState } from "react";
import { BUILDERS, BUILDERS_HEAD, type Builder } from "../content";
import { Tape } from "./Tape";

function initials(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
}

function Tile({ b, i, hidden, near }: { readonly b: Builder; readonly i: number; readonly hidden: boolean; readonly near: boolean }) {
  const tone = i % 2 === 0 ? "t-cream" : "t-ink";
  return (
    <li className={`btile ${tone}`} aria-hidden={hidden || undefined}>
      {b.photo !== null ? (
        <img
          src={near ? b.photo : undefined}
          alt={hidden ? "" : `${b.name}, ${b.role} of ${b.startup}`}
          width={290}
          height={300}
          decoding="async"
        />
      ) : (
        <span className="t-ini" aria-hidden="true">
          {initials(b.name)}
        </span>
      )}
      {b.href !== "" ? (
        <a className="t-cap" href={b.href} target="_blank" rel="noreferrer" tabIndex={hidden ? -1 : undefined}>
          <b>{b.startup}</b>
          <span>{b.name}</span>
        </a>
      ) : (
        <span className="t-cap">
          <b>{b.startup}</b>
          <span>{b.name}</span>
        </span>
      )}
    </li>
  );
}

/** pixels per second the rows move. */
const ROLL_SPEED = 90;

/** one rolling row: the row's builders once, then once more so the loop has no seam.
 * a short row is doubled first so it still covers a wide screen.
 * the move is a plain pixel translate run by the browser's compositor, so it costs the page nothing per frame. */
function Roll({ people, reverse, near }: { readonly people: readonly Builder[]; readonly reverse: boolean; readonly near: boolean }) {
  const run = people.length >= 8 ? people : [...people, ...people];
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!near || el === null || typeof el.animate !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let anim: Animation | null = null;
    let dist = 0;
    let gone = false;
    const box = el.closest(".rolls");

    const start = () => {
      const first = el.children[0] as HTMLElement | undefined;
      const second = el.children[run.length] as HTMLElement | undefined;
      if (gone || first === undefined || second === undefined) return;
      const d = second.offsetLeft - first.offsetLeft;
      if (d === dist && anim !== null) return; // nothing moved: keep the running loop as it is
      const ms = (d / ROLL_SPEED) * 1000;
      const at = anim === null ? 0 : Number(anim.currentTime ?? 0) % ms;
      anim?.cancel();
      dist = d;
      const from = "translate3d(0, 0, 0)";
      const to = `translate3d(${-d}px, 0, 0)`;
      anim = el.animate([{ transform: reverse ? to : from }, { transform: reverse ? from : to }], { duration: ms, iterations: Infinity });
      anim.currentTime = at;
      if (box?.classList.contains("is-off")) anim.pause();
    };

    // decode every photo first, so the rows never stop to load a picture mid-roll.
    const imgs = Array.from(el.querySelectorAll("img"));
    void Promise.all(imgs.map((i) => i.decode().catch(() => undefined))).then(start);

    const ro = new ResizeObserver(() => start());
    ro.observe(el);
    const mo = new MutationObserver(() => (box?.classList.contains("is-off") ? anim?.pause() : anim?.play()));
    if (box) mo.observe(box, { attributes: true, attributeFilter: ["class"] });
    return () => {
      gone = true;
      ro.disconnect();
      mo.disconnect();
      anim?.cancel();
    };
  }, [run.length, reverse, near]);

  return (
    <div className={reverse ? "roll roll-rev" : "roll"}>
      <ul className="roll-track" ref={track}>
        {[0, 1].map((copy) =>
          run.map((b, k) => <Tile key={`${copy}-${k}`} b={b} i={k} hidden={copy === 1 || k >= people.length} near={near} />),
        )}
      </ul>
    </div>
  );
}

/** the people in the m33 community and what they are building. */
export function Builders() {
  const rolls = useRef<HTMLDivElement>(null);
  // the photos load only once a visitor scrolls within about two screens of the rows, so they never slow the first load.
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = rolls.current;
    if (el === null || !("IntersectionObserver" in window)) {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting === true) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "1600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // stop the rows while they are off screen, so the page does no work for them.
  useEffect(() => {
    const el = rolls.current;
    if (el === null || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => el.classList.toggle("is-off", entries[0]?.isIntersecting !== true), { rootMargin: "200px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="builders" className="section builders sheet s-red" aria-labelledby="builders-title">
      <div className="wrap">
        <Tape left="m33 · builders" right="a few of the many in the community" />

        <h2 id="builders-title" className="head head-xl">
          {BUILDERS_HEAD.title}
        </h2>

      </div>

      <div className="rolls" ref={rolls}>
        <Roll people={BUILDERS.filter((_, i) => i % 2 === 0)} reverse={false} near={near} />
        <Roll people={BUILDERS.filter((_, i) => i % 2 === 1)} reverse near={near} />
      </div>

      <div className="wrap">
        <p className="builders-note">{BUILDERS_HEAD.note}</p>
      </div>
    </section>
  );
}
