import { PROVIDES, type PhotoId } from "../content";
import { Photo } from "./Photo";
import { Tape } from "./Tape";

const PHOTO_FOR: Record<string, PhotoId> = {
  "the room": "founders-room",
  "the network": "founders-network",
  "build and test": "founders-build",
  "support": "founders-support",
};

/** what a founder gets from pointseven. the main thing on the pointseven side of the page. */
export function Founders() {
  return (
    <section id="for-founders" className="section founders ps-part s-ink" aria-labelledby="founders-title">
      <div className="wrap">
        <Tape left="pointseven · for founders" right="cohort 1" />

        <h2 id="founders-title" className="head head-xl">
          what founders get.
        </h2>

        <ul className="provides">
          {PROVIDES.map((p) => (
            <li key={p.title}>
              <Photo id={PHOTO_FOR[p.title]!} />
              <h3>{p.title}</h3>
              <p>{p.line}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
