/**
 * the printed-edge finish for the one bowlby one title per screen, from the brand bible (page 14):
 * flat fill, gaussian blur 0.8, noise, then a hard threshold.
 */
export function RoughEdgeFilter() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <filter id="m33-rough" x="-2%" y="-6%" width="104%" height="112%" colorInterpolationFilters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation="0.8" result="blur" />
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="33" result="noise" />
        <feColorMatrix
          in="noise"
          type="matrix"
          values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0"
          result="noiseAlpha"
        />
        <feComposite in="blur" in2="noiseAlpha" operator="arithmetic" k1="0" k2="1" k3="0.42" k4="-0.21" result="mixed" />
        <feComponentTransfer in="mixed" result="cut">
          <feFuncA type="linear" slope="14" intercept="-6.9" />
        </feComponentTransfer>
        <feFlood floodColor="#FFFCE1" result="cream" />
        <feComposite in="cream" in2="cut" operator="in" />
      </filter>
    </svg>
  );
}
