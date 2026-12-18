'use client';
import dynamic from 'next/dynamic';
import type {WidgetId} from '@/lib/widgets/registry';
const loading=()=> <p className="lab-panel" role="status">Loading experiment…</p>;
const DecisionForge=dynamic(()=>import('@/components/widgets/simulators').then(m=>m.DecisionForge),{loading});
const Atlas=dynamic(()=>import('@/components/widgets/simulators').then(m=>m.Atlas),{loading});
const BlockTrust=dynamic(()=>import('@/components/widgets/simulators').then(m=>m.BlockTrust),{loading});
const Neural=dynamic(()=>import('@/components/widgets/education').then(m=>m.NeuralNetwork),{loading});
const Terminal=dynamic(()=>import('@/components/widgets/education').then(m=>m.Terminal),{loading});
const Architecture=dynamic(()=>import('@/components/widgets/education').then(m=>m.Architecture),{loading});
const Algorithms=dynamic(()=>import('@/components/widgets/algorithms').then(m=>m.Algorithms),{loading});
const Research=dynamic(()=>import('@/components/widgets/explorers').then(m=>m.Research),{loading});
const Skills=dynamic(()=>import('@/components/widgets/explorers').then(m=>m.SkillsExplorer),{loading});
const Github=dynamic(()=>import('@/components/widgets/explorers').then(m=>m.GithubExplorer),{loading});
export function WidgetLoader({id}:{id:WidgetId}){switch(id){case 'decisionforge':return <DecisionForge/>;case 'atlas':return <Atlas/>;case 'blocktrust':return <BlockTrust/>;case 'neural-network':return <Neural/>;case 'terminal':return <Terminal/>;case 'architecture':return <Architecture/>;case 'algorithms':return <Algorithms/>;case 'research':return <Research/>;case 'skills':return <Skills/>;case 'github':return <Github/>}}
