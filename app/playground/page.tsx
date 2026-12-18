import Link from 'next/link';
import {Nav} from '@/components/interactive';
import {Catalog} from '@/components/playground/catalog';
import type {Metadata} from 'next';
export const metadata:Metadata={title:'Engineering Playground',description:'Interactive explorations of data, algorithms, AI and software engineering.',alternates:{canonical:'/playground'}};
export default function Playground(){return <><Nav/><main className="wrap lab-page"><div className="eyebrow"><span>AR /</span> EXPERIMENTS IN ENGINEERING</div><div className="lab-hero"><div><h1>The Engineering<br/><em>Playground</em><span>.</span></h1><p>Explore the ideas behind the work. Adjust inputs, inspect the logic and see what changes.</p></div><div className="lab-hero-mark" aria-hidden="true">AR<span> / </span>01</div></div><Catalog/><div className="lab-footer"><span>BUILT TO EXPLORE / NO SIGN-IN REQUIRED</span><Link href="/">← BACK TO PORTFOLIO</Link></div></main></>}
