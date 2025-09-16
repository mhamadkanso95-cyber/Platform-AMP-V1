'use client';
type Pt = { x: number; y: number };

export default function BarTiny({ data }: { data: Pt[] }) {
    const W = 1000, H = 160, pad = 20;
    const maxY = Math.max(...data.map(d => d.y), 1);
    const barW = (W - pad * 2) / data.length;

    return (
        <div style={{ height: 160 }}>
            <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
                {data.map((d, i) => {
                    const h = (d.y / maxY) * (H - pad * 2);
                    const x = pad + i * barW + 3;
                    const y = (H - pad) - h;
                    return <rect key={i} x={x} y={y} width={barW - 6} height={h} rx={8} fill="#9B87F5" />;
                })}
            </svg>
        </div>
    );
}
