'use client';
export default function Gauge({ value, label }: { value: number; label?: string }) {
    const size = 170, r = 70, cx = size / 2, cy = size / 2;
    const C = 2 * Math.PI * r;
    const pct = Math.max(0, Math.min(100, value));
    const dash = (pct / 100) * C;

    return (
        <div style={{ height: 170, position: 'relative' }}>
            <svg viewBox={`0 0 ${size} ${size}`} width="100%" height="100%">
                <defs>
                    <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#6EE7FF" /><stop offset="60%" stopColor="#9B87F5" /><stop offset="100%" stopColor="#00FFA3" />
                    </linearGradient>
                </defs>
                <circle cx={cx} cy={cy} r={r} stroke="rgba(255,255,255,.15)" strokeWidth={12} fill="none" />
                <circle cx={cx} cy={cy} r={r} stroke="url(#gaugeGrad)" strokeWidth={12} fill="none"
                    strokeDasharray={`${dash} ${C - dash}`} strokeLinecap="round"
                    transform={`rotate(-90 ${cx} ${cy})`} />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', pointerEvents: 'none' }}>
                <div className="value" style={{ fontSize: 18, fontWeight: 800 }}>{value.toFixed(1)}%</div>
                {label && <div style={{ marginTop: 4, fontSize: 11, opacity: .85 }}>{label}</div>}
            </div>
        </div>
    );
}
