import KPICard from '@/components/KPICard';
import ChartSparkline from '@/components/ChartSparkline';
function mockLift():{x:number;y:number}[]{return Array.from({length:14},(_,i)=>({x:i+1,y:3+Math.sin(i/2)*1.2+(i>9?1.1:0)}));}
export default function Page(){
  const lift = mockLift();
  return (<div className='grid'><div className='section-title' style={{gridColumn:'1 / -1'}}>Marketing & Strategy</div>
    <KPICard title='Campaign lift (14 days)' value='+4.2%' cols={3}/>
    <KPICard title='Markdown effectiveness' value='72%' cols={3}/>
    <KPICard title='Price change acceptance' value='93%' cols={3}/>
    <KPICard title='Customer satisfaction (survey)' value='4.6 / 5' cols={3}/>
    <div className='card' style={{gridColumn:'1 / -1'}}><div className='kpi'><h3>Campaign performance trend</h3></div><ChartSparkline data={lift}/></div>
  </div>);
}