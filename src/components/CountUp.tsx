import { useEffect, useState } from "react";
import { useInViewOnce, usePrefersReducedMotion } from "../hooks";

interface Props {
  readonly to: number;
  readonly ms?: number;
}

/** counts from 0 to `to` once, when scrolled into view. */
export function CountUp({ to, ms = 800 }: Props) {
  const reduced = usePrefersReducedMotion();
  const [ref, seen] = useInViewOnce<HTMLSpanElement>();
  const [n, setN] = useState<number>(to);

  useEffect(() => {
    if (reduced) {
      setN(to);
      return;
    }
    if (!seen) return;
    setN(0);
    const start = performance.now();
    let raf = 0;
    const tick = (now: number): void => {
      const t = Math.min(1, (now - start) / ms);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(eased * to));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, reduced, to, ms]);

  return (
    <span ref={ref} aria-label={String(to)}>
      <span aria-hidden="true">{n}</span>
    </span>
  );
}
