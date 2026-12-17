import { useState } from "react";
import { CLOSE, NAV } from "../content";

/** until the form link is supplied, the button jumps to the apply section instead. */
const formReady = !CLOSE.href.startsWith("[add");

/** the pill nav, stuck to the top: the mark on the left, the pointseven apply button on the right. */
export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="topbar">
      <div className="wrap topbar-inner">
        <a className="topbar-mark" href="#top" aria-label="m33, back to top">
          <img src="./brand/m33-wordmark-cream.webp" alt="m33" width="80" height="35" />
        </a>

        <nav className="topbar-nav" aria-label="main">
          {NAV.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <a
          className="topbar-cta"
          href={formReady ? CLOSE.href : "#signup"}
          {...(formReady ? { target: "_blank", rel: "noreferrer noopener" } : {})}
        >
          pointseven apply
        </a>

        <button
          type="button"
          className="topbar-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "close" : "menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="mobile-nav wrap" aria-label="main">
          {NAV.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
