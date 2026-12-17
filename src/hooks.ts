import { useEffect, useRef, useState, type RefObject } from "react";

/** true when the visitor asked their system for less motion. */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() =>
    typeof window === "undefined" ? false : window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (): void => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/** fires once when the element first enters the viewport. */
export function useInViewOnce<T extends Element>(): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return [ref, seen];
}

const pad = (n: number, len = 2): string => String(n).padStart(len, "0");

/** camcorder-style running timecode hh:mm:ss:ff at 30 fps, counted from page load. */
export function useTimecode(): string {
  const reduced = usePrefersReducedMotion();
  const [tc, setTc] = useState("00:00:00:00");
  useEffect(() => {
    if (reduced) {
      setTc("00:00:00:00");
      return;
    }
    const start = performance.now();
    let raf = 0;
    let last = "";
    const tick = (now: number): void => {
      const frames = Math.floor(((now - start) / 1000) * 30);
      const ff = frames % 30;
      const total = Math.floor(frames / 30);
      const next = `${pad(Math.floor(total / 3600))}:${pad(Math.floor((total % 3600) / 60))}:${pad(total % 60)}:${pad(ff)}`;
      if (next !== last) {
        last = next;
        setTc(next);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);
  return tc;
}

/** which section id is nearest the middle of the screen; also fills `fill` (scaleY 0 to 1) with how far down the page the visitor is.
 * section positions are measured once and again only when the page changes size, so scrolling never forces a layout,
 * and the fill is written straight to the element, so scrolling never re-renders. */
export function useScrollSpy(ids: readonly string[], fill?: RefObject<HTMLElement | null>): { readonly active: string } {
  const [active, setActive] = useState<string>(ids[0] ?? "");
  const key = ids.join("|");
  useEffect(() => {
    const list = key.split("|");
    let raf = 0;
    let tops: number[] = [];
    let max = 0;
    const measure = (): void => {
      max = document.documentElement.scrollHeight - window.innerHeight;
      tops = list.map((id) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : Number.POSITIVE_INFINITY;
      });
    };
    const read = (): void => {
      raf = 0;
      const y = window.scrollY;
      const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (fill?.current) fill.current.style.transform = `scaleY(${p.toFixed(4)})`;
      const mid = y + window.innerHeight * 0.4;
      let cur = list[0] ?? "";
      list.forEach((id, i) => {
        if ((tops[i] ?? Number.POSITIVE_INFINITY) <= mid) cur = id;
      });
      setActive(cur);
    };
    const onScroll = (): void => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    const onResize = (): void => {
      measure();
      onScroll();
    };
    measure();
    read();
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [key, fill]);
  return { active };
}
