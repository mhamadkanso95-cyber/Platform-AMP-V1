import KPICard from '@/components/KPICard';
export default function Page(){
  return (<div className='grid'><div className='section-title' style={{gridColumn:'1 / -1'}}>People & Staffing</div>
    <KPICard title='Coverage (today)' value='92%' cols={4}/>
    <KPICard title='Overtime risk' value='Medium' cols={4}/>
    <KPICard title='Late arrivals (7 days)' value='6' cols={4}/>
    <div className='card' style={{gridColumn:'1 / -1'}}><div className='kpi'><h3>AI roster suggestions (today)</h3></div><ul><li>Front: add 1 cashier 16:30–18:30 to cover peak.</li><li>Deli: shift swap E-02 ↔ E-05 to balance hours.</li><li>Cap E-04 at 40h, move 3h to E-07.</li></ul></div>
  </div>);
}