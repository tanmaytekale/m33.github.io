import { INTERLUDE } from "../content";

/** one painting in the card, one line under it. the idea before the ask. */
export function Interlude() {
  return (
    <div className="interlude">
      <figure className="interlude-fig">
        <img src={INTERLUDE.src} alt={INTERLUDE.alt} loading="lazy" decoding="async" />
      </figure>
      <div className="interlude-foot">
        <p className="interlude-line">{INTERLUDE.line}</p>
        <span className="interlude-credit">{INTERLUDE.credit}</span>
      </div>
    </div>
  );
}
