import { splitEvents, useEvents } from "../events";
import { Past, SourceLine, UpcomingList } from "./Events";
import { Tape } from "./Tape";

/** events.html: every m33 event, the upcoming ones first and all the old ones under them. */
export function EventsPage() {
  const { feed, now } = useEvents();
  const { upcoming, past } = splitEvents(feed.events, now);

  return (
    <>
      <header className="topbar topbar-solo">
        <div className="wrap topbar-inner">
          <a className="topbar-mark" href="./" aria-label="m33, back to the site">
            <img src="./brand/m33-wordmark-cream.webp" alt="m33" width="80" height="35" />
          </a>
          <nav className="topbar-nav" aria-label="main">
            <a href="./">back to the site</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="ev-hero s-red" aria-labelledby="ev-page-title">
          <div className="wrap">
            <Tape left="events" right="from luma.com/m33hq" />
            <h1 id="ev-page-title" className="m33-title m33-rough ev-page-title">
              events
            </h1>
            <p className="body-lg measure">every m33 event, with its poster and details from luma.</p>
          </div>
        </section>

        <section className="section sheet s-ink" aria-label="all events">
          <div className="wrap">
            {upcoming.length > 0 && <h2 className="head head-md">coming up</h2>}
            <UpcomingList upcoming={upcoming} calendarUrl={feed.calendarUrl} />

            {past.length > 0 && (
              <>
                <h2 className="head head-md ev-past-title">past events</h2>
                <ul className="ev-pasts ev-pasts-all" aria-label="past events">
                  {past.map((e) => (
                    <Past key={e.id} e={e} />
                  ))}
                </ul>
              </>
            )}

            <p className="ev-more">
              <a className="btn btn-cream pop" href="./">
                back to the site
              </a>
            </p>
            <SourceLine calendarUrl={feed.calendarUrl} />
          </div>
        </section>
      </main>
    </>
  );
}
