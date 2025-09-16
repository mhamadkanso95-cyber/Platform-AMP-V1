import KPICard from '@/components/KPICard';
import ChartSparkline from '@/components/ChartSparkline';
function makeForecast(days=30):{x:number;y:number}[]{return Array.from({length:days},(_,i)=>{const base=100+i*1.6, seasonal=Math.sin(i/3)*6;return {x:i+1,y:Math.round(base+seasonal)};});}
export default function Page(){
  const forecast = makeForecast();
  return (<div className='grid'><div className='section-title' style={{gridColumn:'1 / -1'}}>Finance & Accounting</div>
    <KPICard title='Sales (month to date)' value='$128,400' cols={3}/>
    <KPICard title='Gross margin %' value='28.4%' delta='+0.6pp' cols={3}/>
    <KPICard title='Net profit (month to date)' value='$18,900' delta='+4.1%' cols={3}/>
    <KPICard title='Cash on hand' value='$242,000' delta='-2.0%' cols={3}/>
    <div className='card' style={{gridColumn:'1 / -1'}}><div className='kpi'><h3>AI sales forecast (next 30 days)</h3><span className='badge'>experimental</span></div><ChartSparkline data={forecast}/></div>
  </div>);
}