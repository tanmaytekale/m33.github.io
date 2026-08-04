import Link from "next/link";
import Container from "@/components/ui/Container";
import Marginalia from "@/components/ui/Marginalia";

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-ink text-cream">
      <Container className="flex flex-col gap-10 py-14 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/m33.png" alt="m33" className="h-8 w-auto self-start" />
          <p className="max-w-xs text-sm leading-relaxed text-cream/60">
            A community for the world&apos;s most ambitious deeptech builders.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-10 gap-y-4 text-sm">
          <a href="mailto:hello@m33.build" className="text-cream/60 transition-colors hover:text-red-3">
            hello@m33.build
          </a>
          <a href="https://x.com/m33hq" className="text-cream/60 transition-colors hover:text-red-3">
            Twitter
          </a>
          <a href="https://www.instagram.com/m33.hq" className="text-cream/60 transition-colors hover:text-red-3">
            Instagram
          </a>
          <a href="https://www.linkedin.com/company/m33hq" className="text-cream/60 transition-colors hover:text-red-3">
            LinkedIn
          </a>
          <Link href="/events" className="text-cream/60 transition-colors hover:text-red-3">
            Meetups
          </Link>
          <Link href="/privacy" className="text-cream/60 transition-colors hover:text-red-3">
            Privacy
          </Link>
        </div>
      </Container>

      <Container className="border-t border-cream/10 py-8 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-cream/40">
          You reached the bottom. Go build something.
        </span>
      </Container>

      <Container className="relative flex flex-col gap-2 border-t border-cream/10 py-6 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} m33. All rights reserved.</span>
        <span className="font-mono uppercase tracking-[0.08em]">Coordinates withheld</span>
        <Marginalia rotate={-6} className="absolute -top-2 right-0 hidden text-cream/25 sm:inline-block">
          m33 was here
        </Marginalia>
      </Container>
    </footer>
  );
}
