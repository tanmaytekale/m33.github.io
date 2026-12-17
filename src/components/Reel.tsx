import { REEL } from "../content";

/** a strip of real hardware leaving the ground. it runs on its own and stops under the pointer. */
export function Reel() {
  return (
    <div className="reel" aria-label="hardware leaving the ground" role="region">
      <div className="reel-track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="reel-list" aria-hidden={copy === 1 ? true : undefined}>
            {REEL.map((r) => (
              <li key={`${copy}-${r.src}`}>
                <figure className="photo reel-card">
                  <img src={r.src} alt={copy === 1 ? "" : r.alt} loading="lazy" decoding="async" />
                  <figcaption>
                    <b>{r.caption}</b>
                    <span>{r.credit}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
