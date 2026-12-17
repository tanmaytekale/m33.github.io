import { useEffect, useRef, useState } from "react";
import { PHOTOS, type PhotoId } from "../content";

/**
 * one team on day 1 and on day 45, in the brand's reel grammar: the days run fast,
 * then a hard cut with two frames of cream
 * lands on the day-45 photo. no wipe, no fade. the running day sits in the caption.
 */
export function DayWipe({ from, to, day, order }: { readonly from: PhotoId; readonly to: PhotoId; readonly day: number; readonly order: number }) {
  const a = PHOTOS[from];
  const b = PHOTOS[to];
  const [cut, setCut] = useState(false);
  const [flash, setFlash] = useState(false);
  const first = useRef(true);
  const want = day >= 45;

  // each card cuts a beat after the one before it
  useEffect(() => {
    if (first.current) {
      first.current = false;
      setCut(want);
      return;
    }
    if (want === cut) return;
    const t = window.setTimeout(() => {
      setCut(want);
      setFlash(true);
      window.setTimeout(() => setFlash(false), 66);
    }, want ? order * 80 : 0);
    return () => window.clearTimeout(t);
  }, [want, cut, order]);

  const p = cut ? b : a;
  return (
    <figure className="photo pop wipe">
      <div className="wipe-frame" style={{ aspectRatio: b.ratio }}>
        <img src={p.src ?? ""} alt={p.alt} loading="lazy" decoding="async" />
        <i className={flash ? "wipe-flash is-on" : "wipe-flash"} aria-hidden="true" />
      </div>
      <figcaption>
        <span>{p.credit}</span>
        <span className="wipe-day" aria-hidden="true">
          day {String(cut ? 45 : Math.min(day, 44)).padStart(2, "0")}
        </span>
      </figcaption>
    </figure>
  );
}
