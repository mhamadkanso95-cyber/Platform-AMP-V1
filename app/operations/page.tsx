import KPICard from '@/components/KPICard';
import ChartSparkline from '@/components/ChartSparkline';
const oosTrend = Array.from({length:12},(_,i)=>({x:i+1,y:2.5+Math.abs(Math.sin(i/2))*1.8}));
export default function Page(){
  return (<div className='grid'><div className='section-title' style={{gridColumn:'1 / -1'}}>Operations — Stock · Waste · Costs</div>
    <KPICard title='On-shelf availability' value='95.6%' cols={3}/>
    <KPICard title='Out-of-stock (now)' value='2.7%' cols={3}/>
    <KPICard title='Days of supply (median)' value='8.4' cols={3}/>
    <KPICard title='Waste %' value='2.9%' cols={3}/>
    <div className='card' style={{gridColumn:'span 6'}}><div className='kpi'><h3>Out-of-stock by hour (today)</h3></div><ChartSparkline data={oosTrend}/></div>
    <div className='card' style={{gridColumn:'span 6'}}><div className='kpi'><h3>Waste drivers</h3></div><ul><li>Produce expiring soon: 6.3% of inventory</li><li>Markdown yield: 72%</li><li>Top risk shelves: Snacks (A2), Freezer (FR1)</li></ul></div>
    <div className='card' style={{gridColumn:'1 / -1'}}><div className='kpi'><h3>AI fix list</h3></div><ul><li>Replenish dairy aisle by 17:00 (forecast peak).</li><li>Move 2 associates to front 16:30–18:30.</li><li>Apply 20% markdown to slow-moving canned soups this week.</li></ul></div>
  </div>);
}