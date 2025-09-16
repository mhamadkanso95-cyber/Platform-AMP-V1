'use client';
export default function KPICard({ title, value, delta, cols = 3 }:{ title:string; value:string; delta?:string; cols?:number; }){
  return (<div className='card' style={{gridColumn:`span ${cols}`}}><div className='kpi'><h3>{title}</h3>{delta && <span className='delta'>{delta}</span>}</div><div className='value'>{value}</div></div>);
}