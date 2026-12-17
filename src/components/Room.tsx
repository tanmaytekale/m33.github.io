import { CASE, ROOM } from "../content";
import { Photo } from "./Photo";
import { Tape } from "./Tape";

/** the thesis, then the warehouse drawn out. */
export function Room() {
  return (
    <section id="the-room" className="section ps-part s-ink" aria-labelledby="room-title">
      <div className="wrap">
        <Tape left="pointseven · the thesis" />

        <h2 id="room-title" className="head head-xl">
          {CASE.statement}
        </h2>
        <p className="body-lg measure">{CASE.body}</p>

        <div className="room-block">
          <h3 className="head head-md">{ROOM.statement}</h3>
          <p className="body-lg measure">{ROOM.body}</p>
          <div className="floor-fig">
            <Photo id="warehouse" />
            <p className="source">{ROOM.floor.title}. {ROOM.floor.note}</p>
          </div>
        </div>

      </div>
    </section>
  );
}
