'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
export function ModeToggle(){const path=usePathname();const recruiter=path==='/recruiter';useEffect(()=>{try{if(path==='/'&&!window.location.hash&&localStorage.getItem('ar-mode')==='recruiter')window.location.replace('/recruiter')}catch{}},[path]);return <button className="mode-toggle" onClick={()=>{try{localStorage.setItem('ar-mode',recruiter?'interactive':'recruiter')}catch{}window.location.href=recruiter?'/':'/recruiter'}}>{recruiter?'Interactive mode':'Recruiter mode'}</button>}
