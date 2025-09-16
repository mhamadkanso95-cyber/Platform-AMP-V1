'use client';

import KPICard from '@/components/KPICard';
import ChartSparkline from '@/components/ChartSparkline';
import Gauge from '@/components/Gauge';
import Donut from '@/components/Donut';
import BarTiny from '@/components/BarTiny';

// …rest of the page stays the same…


function mkTrend(): { x: number; y: number }[] {
  return Array.from({ length: 14 }, (_, i) => ({ x: i + 1, y: 100 + Math.sin(i / 2) * 6 + i * 1.5 }));
}

export default function Page() {
  // Demo series
  const revenue = mkTrend();
  const footfall = Array.from({ length: 12 }, (_, h) => ({ x: (8 + h), y: Math.max(0, (Math.sin((h - 2) / 2) + 1.1) * 120) }));
  const wasteMix = [
    { name: 'Produce', value: 42 },
    { name: 'Bakery', value: 18 },
    { name: 'Dairy', value: 14 },
    { name: 'Meat', value: 12 },
    { name: 'Other', value: 14 }
  ];

  return (
    <div className="grid">
      <div className="section-title" style={{ gridColumn: '1 / -1' }}>Overview</div>

      {/* KPI row */}
      <KPICard title="Runway" value="6.2 months" cols={3} />
      <KPICard title="On-shelf availability" value="95.6%" delta="+0.8pp" cols={3} />
      <KPICard title="Waste" value="2.9%" delta="-0.2pp" cols={3} />
      <KPICard title="Queue wait (now)" value="5 min" cols={3} />

      {/* Visuals row 1 */}
      <div className="card" style={{ gridColumn: 'span 6' }}>
        <div className="kpi"><h3>Sales trend (14 days)</h3></div>
        <ChartSparkline data={revenue} />
      </div>

      <div className="card" style={{ gridColumn: 'span 6' }}>
        <div className="kpi"><h3>On-shelf availability</h3></div>
        <Gauge value={95.6} label="Target ≥ 95%" />
      </div>

      {/* Visuals row 2 */}
      <div className="card" style={{ gridColumn: 'span 6' }}>
        <div className="kpi"><h3>Waste composition</h3></div>
        <Donut data={wasteMix} />
      </div>

      <div className="card" style={{ gridColumn: 'span 6' }}>
        <div className="kpi"><h3>Footfall by hour (today)</h3></div>
        <BarTiny data={footfall} />
      </div>

      {/* Actions */}
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div className="kpi"><h3>AI recommended actions</h3><span className="badge">auto-refresh hourly</span></div>
        <ul>
          <li>Order +120 × Milk 2L for tomorrow (prevent evening stockout).</li>
          <li>Markdown strawberries 30% between 4–7pm (expiry in 2 days).</li>
          <li>Open 2 lanes 17:00–18:00 to keep queue &lt; 4 minutes.</li>
        </ul>
      </div>
    </div>
  );
}
