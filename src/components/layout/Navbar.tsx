"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { TALLY_FORM_ID } from "@/lib/config";

const LINKS = [
  { href: "/#why", label: "Why m33" },
  { href: "/#who", label: "Who we back" },
  { href: "/#program", label: "Program" },
  { href: "/events", label: "Meetups" },
];

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  // Measure the real sticky header height instead of relying on a
  // scroll-margin value staying in sync with it, so the section lands
  // flush under the nav with no sliver of the previous section peeking
  // through above it.
  const headerHeight = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
  const top = window.scrollY + el.getBoundingClientRect().top - headerHeight;
  window.scrollTo({ top, behavior: "smooth" });
}

// The home page has GSAP ScrollTrigger pins that can shift section
// positions a beat after mount. Wait for this specific section's own
// offset to stop moving before jumping to it — watching whole-page height
// instead would also wait on unrelated below-the-fold image loads (e.g. a
// large event cover further down) that never affect this section's
// position at all.
function scrollToIdWhenStable(id: string) {
  const start = Date.now();
  let lastTop = NaN;
  let stableFrames = 0;
  function tick() {
    const el = document.getElementById(id);
    const top = el?.getBoundingClientRect().top ?? NaN;
    if (top === lastTop) {
      stableFrames++;
    } else {
      stableFrames = 0;
      lastTop = top;
    }
    if (stableFrames >= 3 || Date.now() - start > 1500) {
      scrollToId(id);
    } else {
      requestAnimationFrame(tick);
    }
  }
  requestAnimationFrame(tick);
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const pendingScrollId = useRef<string | null>(null);

  // These links are in-page anchors on the one-pager, not real routes, so
  // the URL bar should never show a #hash for them. On "/" that just means
  // scrolling instead of letting the browser's default anchor-jump happen.
  // From another page (e.g. /events) there's nothing to scroll to yet, so
  // navigate to "/" itself (no hash) and scroll once that page has mounted.
  function handleAnchorClick(e: React.MouseEvent, href: string) {
    if (!href.includes("#")) return; // real route (e.g. /events) — let Link navigate normally
    const id = href.split("#")[1];
    e.preventDefault();
    setOpen(false);
    if (pathname === "/") {
      scrollToId(id);
    } else {
      pendingScrollId.current = id;
      router.push("/");
    }
  }

  useEffect(() => {
    if (pathname !== "/" || !pendingScrollId.current) return;
    const id = pendingScrollId.current;
    pendingScrollId.current = null;
    scrollToIdWhenStable(id);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-cream/10 bg-ink">
      <Container className="flex h-18 items-center justify-between py-4">
        <Link href="/" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/m33.png" alt="m33" className="h-6 w-auto sm:h-7" />
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(e) => handleAnchorClick(e, link.href)}
              className="text-sm tracking-wide text-cream/65 transition-colors hover:text-cream"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center lg:flex">
          <Button tallyOpen={TALLY_FORM_ID} size="md">
            Join the community
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span
            className={cn(
              "h-px w-6 bg-cream transition-transform duration-300",
              open && "translate-y-[3.5px] rotate-45",
            )}
          />
          <span
            className={cn(
              "h-px w-6 bg-cream transition-transform duration-300",
              open && "-translate-y-[3.5px] -rotate-45",
            )}
          />
        </button>
      </Container>

      {open && (
        <div className="border-t border-cream/10 bg-ink lg:hidden">
          <Container className="flex flex-col gap-1 py-6">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  handleAnchorClick(e, link.href);
                  setOpen(false);
                }}
                className="py-3 font-display text-2xl text-cream"
              >
                {link.label}
              </Link>
            ))}
            <Button
              tallyOpen={TALLY_FORM_ID}
              className="mt-4 w-full"
              onClick={() => setOpen(false)}
            >
              Join the community
            </Button>
          </Container>
        </div>
      )}
    </header>
  );
}
