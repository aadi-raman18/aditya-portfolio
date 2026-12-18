'use client';
export function Slider({label,value,min=0,max=100,step=1,onChange,unit=''}:{label:string;value:number;min?:number;max?:number;step?:number;onChange:(n:number)=>void;unit?:string}){return <label className="lab-slider"><span>{label}<strong>{value}{unit}</strong></span><input type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(Number(e.target.value))}/></label>}
export function Disclaimer({children}:{children:React.ReactNode}){return <p className="lab-disclaimer">{children}</p>}
