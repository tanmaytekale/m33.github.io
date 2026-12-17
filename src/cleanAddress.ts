import { SECTION_PATHS } from "./sections";

/**
 * in-page links (href="#pointseven" and so on) scroll to their section and leave the address as plain m33hq.com, with no #.
 * a section's own address (m33hq.com/pointseven) is for sharing: opening it lands on the section and keeps it in the bar.
 * the smooth scroll and where a section stops come from the css (scroll-behavior, scroll-padding-top, scroll-margin-top).
 */
const PATH_FOR: Record<string, string> = Object.fromEntries(Object.entries(SECTION_PATHS).map(([path, id]) => [id, path]));

/** the folder the site lives in, e.g. "/" on m33hq.com */
const base = (): string => location.pathname.replace(/[^/]*$/, "");
const lastPart = (): string => decodeURIComponent(location.pathname.slice(base().length)).replace(/\.html$/, "");

function jump(id: string, instant = false): boolean {
  const target = document.getElementById(id);
  if (target === null) return false;
  const html = document.documentElement;
  const smooth = html.style.scrollBehavior;
  if (instant) html.style.scrollBehavior = "auto"; // arriving should land, not glide down the whole page
  target.scrollIntoView({ block: "start" });
  html.style.scrollBehavior = smooth;
  // keyboard focus follows, as it would after a normal link jump
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
  return true;
}

/** the address for a section: its own path, or the home address */
const addressFor = (id: string): string => base() + (PATH_FOR[id] ?? "") + location.search;

/** onHome: true on the home page, whose sections have addresses; the events page passes false. */
export function keepAddressClean(onHome: boolean): void {
  document.addEventListener("click", (ev) => {
    // let ctrl/cmd/shift/middle clicks open a new tab or window as usual
    if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    const link = ev.target instanceof Element ? ev.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
    const href = link?.getAttribute("href");
    if (!href || href.length < 2) return;
    const id = decodeURIComponent(href.slice(1));
    if (!jump(id)) return;
    ev.preventDefault();
    if (!onHome) return;
    // clicking keeps the plain home address (m33hq.com). a shared m33hq.com/pointseven stays as it is until you click on.
    const home = base() + location.search;
    if (home !== location.pathname + location.search) history.replaceState(history.state, "", home);
  });

  if (!onHome) {
    if (location.hash.length > 1) history.replaceState(history.state, "", location.pathname + location.search);
    return;
  }

  // back and forward move between the sections you visited
  window.addEventListener("popstate", () => {
    const id = SECTION_PATHS[lastPart()];
    if (id) jump(id);
    else window.scrollTo({ top: 0 });
  });

  // arriving: m33hq.com/pointseven, or an old m33hq.com/#pointseven link
  const fromHash = location.hash.length > 1 ? decodeURIComponent(location.hash.slice(1)) : "";
  const id = fromHash || SECTION_PATHS[lastPart()] || "";
  if (fromHash) history.replaceState(history.state, "", addressFor(fromHash));
  if (id) {
    history.scrollRestoration = "manual";
    // react draws the page just after this runs: try each frame until the section is there (about 3 s at most)
    let tries = 180;
    const land = (): void => {
      if (!jump(id, true) && --tries > 0) requestAnimationFrame(land);
    };
    requestAnimationFrame(land);
  }
}
