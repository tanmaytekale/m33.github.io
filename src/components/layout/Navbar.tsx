"use client";

import { useState } from "react";
import Link from "next/link";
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

export default function Navbar() {
  const [open, setOpen] = useState(false);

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
                onClick={() => setOpen(false)}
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
