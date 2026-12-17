import { cityName, dateLabel, joinNames, splitEvents, timeLabel, useEvents, voice, type LumaEvent } from "../events";
import { Tape } from "./Tape";

/** how many past events the landing page shows. the rest are on events.html. */
const RECENT = 3;

/** the poster exactly as it is on luma, in a fixed frame so the page does not jump while it loads. */
function Poster({ e }: { readonly e: LumaEvent }) {
  if (!e.poster) {
    return (
      <div className="ev-poster ev-poster-empty" aria-hidden="true">
        <span>m33</span>
      </div>
    );
  }
  const { src, width, height } = e.poster;
  return (
    <div className="ev-poster" style={{ aspectRatio: width && height ? `${width} / ${height}` : "1 / 1" }}>
      <img src={src} width={width ?? undefined} height={height ?? undefined} alt={`poster: ${voice(e.name)}, ${dateLabel(e.start, e.timezone)}`} loading="lazy" decoding="async" />
    </div>
  );
}

/** an upcoming event: the poster big, the details beside it, one button to luma. */
export function Next({ e }: { readonly e: LumaEvent }) {
  const where = [e.venue && e.venue !== "online" ? voice(e.venue) : null, cityName(e.city), e.online ? "online" : null].filter(Boolean).join(", ");
  return (
    <li className="ev-next">
      <a className="ev-poster-link pop" href={e.url} target="_blank" rel="noreferrer noopener" aria-label={`${voice(e.name)} on luma`}>
        <Poster e={e} />
      </a>
      <div className="ev-body">
        {e.soldOut && <p className="ev-flag">sold out. the waitlist is on luma.</p>}
        <p className="stub-date">{dateLabel(e.start, e.timezone)}</p>
        <p className="stub-city">{timeLabel(e)}</p>
        <h3 className="ev-title">{voice(e.name)}</h3>
        {where && <p className="ev-where">{where}</p>}
        {e.hosts.length > 0 && <p className="ev-hosts">hosted by {joinNames(e.hosts.map(voice))}</p>}
        <p className="ev-actions">
          <a className="btn btn-cream pop" href={e.url} target="_blank" rel="noreferrer noopener">
            {e.soldOut ? "see it on luma" : "register on luma"}
          </a>
        </p>
      </div>
    </li>
  );
}

/** a finished event: its poster, date, city and name. */
export function Past({ e }: { readonly e: LumaEvent }) {
  const city = cityName(e.city);
  return (
    <li className="ev-past pop">
      <a href={e.url} target="_blank" rel="noreferrer noopener">
        <Poster e={e} />
        <p className="stub-date">{dateLabel(e.start, e.timezone)}</p>
        {city && <p className="stub-city">{city}</p>}
        <h3>{voice(e.name)}</h3>
      </a>
    </li>
  );
}

/** the upcoming events, or a way to hear about the next one when there are none. */
export function UpcomingList({ upcoming, calendarUrl }: { readonly upcoming: readonly LumaEvent[]; readonly calendarUrl: string }) {
  if (upcoming.length === 0) {
    return (
      <div className="ev-none">
        <p className="body-lg">nothing is scheduled right now. new events appear here as soon as they go on luma.</p>
        <a className="btn btn-cream pop" href={calendarUrl} target="_blank" rel="noreferrer noopener">
          follow the calendar
        </a>
      </div>
    );
  }
  return (
    <ul className="ev-nexts" aria-label="upcoming events">
      {upcoming.map((e) => (
        <Next key={e.id} e={e} />
      ))}
    </ul>
  );
}

export function SourceLine({ calendarUrl }: { readonly calendarUrl: string }) {
  return (
    <p className="source">
      source: <a href={calendarUrl} target="_blank" rel="noreferrer noopener">luma.com/m33hq</a>.
    </p>
  );
}

/** the landing page's events: what is next, then the latest few. everything older is on events.html. */
export function Events() {
  const { feed, now } = useEvents();
  const { upcoming, past } = splitEvents(feed.events, now);
  const recent = past.slice(0, RECENT);

  return (
    <section id="events" className="section sheet s-ink" aria-labelledby="events-title">
      <div className="wrap">
        <Tape left="events" right="from luma.com/m33hq" />
        <h2 id="events-title" className="head head-xl">
          where we meet.
        </h2>

        <UpcomingList upcoming={upcoming} calendarUrl={feed.calendarUrl} />

        {recent.length > 0 && (
          <ul className="ev-pasts" aria-label="recent events">
            {recent.map((e) => (
              <Past key={e.id} e={e} />
            ))}
          </ul>
        )}

        <p className="ev-more">
          <a className="btn btn-line pop" href="./events.html">
            all events
          </a>
        </p>

        <SourceLine calendarUrl={feed.calendarUrl} />
      </div>
    </section>
  );
}
