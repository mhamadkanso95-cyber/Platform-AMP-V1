'use client';
type Pt = { x: number; y: number };

export default function ChartSparkline({ data }: { data: Pt[] }) {
  const W = 1000, H = 140, pad = 18;
  const xs = data.map(d => d.x), ys = data.map(d => d.y);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const nx = (x: number) => pad + ((x - minX) / (maxX - minX || 1)) * (W - pad * 2);
  const ny = (y: number) => (H - pad) - ((y - minY) / (maxY - minY || 1)) * (H - pad * 2);
  const path = data.map((d, i) => (i === 0 ? `M ${nx(d.x)} ${ny(d.y)}` : `L ${nx(d.x)} ${ny(d.y)}`)).join(' ');
  const last = data[data.length - 1];

  return (
    <div style={{ height: 140 }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6EE7FF" /><stop offset="60%" stopColor="#9B87F5" /><stop offset="100%" stopColor="#00FFA3" />
          </linearGradient>
        </defs>
        <path d={path} fill="none" stroke="url(#lineGrad)" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={nx(last.x)} cy={ny(last.y)} r={7} fill="#6EE7FF" />
      </svg>
    </div>
  );
}
