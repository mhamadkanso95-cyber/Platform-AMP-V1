'use client';
type Slice = { name: string; value: number };
const COLORS = ['#6EE7FF', '#9B87F5', '#00FFA3', '#FDBA74', '#F472B6'];

export default function Donut({ data }: { data: Slice[] }) {
    const size = 170, r = 62, cx = size / 2, cy = size / 2, w = 20;
    const total = data.reduce((s, d) => s + d.value, 0) || 1;
    const C = 2 * Math.PI * r;

    let offset = 0;
    const rings = data.map((d, i) => {
        const frac = d.value / total, dash = frac * C;
        const el = (
            <circle key={i} cx={cx} cy={cy} r={r} fill="none"
                stroke={COLORS[i % COLORS.length]} strokeWidth={w}
                strokeDasharray={`${dash} ${C - dash}`}
                strokeDashoffset={-offset}
                transform={`rotate(-90 ${cx} ${cy})`} />
        );
        offset += dash; return el;
    });

    return (
        <div style={{ height: 170 }}>
            <svg viewBox={`0 0 ${size} ${size}`} width="100%" height="100%">
                <circle cx={cx} cy={cy} r={r} stroke="rgba(255,255,255,.12)" strokeWidth={w} fill="none" />
                {rings}
            </svg>
        </div>
    );
}
