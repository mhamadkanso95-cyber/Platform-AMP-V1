'use client';

type LogoProps = {
  /** overall width of the pill (height scales with it) */
  width?: number;
  height?: number;
};

export default function Logo({ width = 160, height = 48 }: LogoProps) {
  // We draw into a fixed 240×72 viewBox, then scale via width/height props
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 240 72"
      role="img"
      aria-label="AMP logo"
    >
      <defs>
        <linearGradient id="ampGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6EE7FF" />
          <stop offset="0.6" stopColor="#9B87F5" />
          <stop offset="1" stopColor="#00FFA3" />
        </linearGradient>

        <filter id="ampGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* pill background */}
      <rect
        x="4"
        y="4"
        width="232"
        height="64"
        rx="18"
        fill="url(#ampGrad)"
        fillOpacity="0.08"
        stroke="url(#ampGrad)"
        strokeOpacity="0.45"
      />

      {/* three nodes (bottom-left → top-middle → bottom-right) */}
      <circle cx="36" cy="50" r="8" fill="url(#ampGrad)" filter="url(#ampGlow)" />
      <circle cx="118" cy="22" r="8" fill="url(#ampGrad)" filter="url(#ampGlow)" />
      <circle cx="204" cy="50" r="8" fill="url(#ampGrad)" filter="url(#ampGlow)" />

      {/* orthogonal path connecting them */}
      <path
        d="M36 50 H118 V22 H204"
        stroke="url(#ampGrad)"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
        filter="url(#ampGlow)"
      />
    </svg>
  );
}
