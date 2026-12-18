import {notFound} from 'next/navigation';
import Link from 'next/link';
import {ArrowLeft} from 'lucide-react';
import {Nav} from '@/components/interactive';
import {widgets} from '@/lib/widgets/registry';
import {WidgetLoader} from '@/components/playground/widget-loader';
export function generateStaticParams(){return widgets.map(w=>({slug:w.id}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const w=widgets.find(x=>x.id===slug);return {title:w?.title??'Playground',description:w?.description,alternates:{canonical:`/playground/${slug}`}}}
export default async function WidgetPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const widget=widgets.find(w=>w.id===slug);if(!widget)notFound();return <><Nav/><main className="wrap lab-page"><Link href="/playground" className="back-link"><ArrowLeft size={16}/> ALL EXPERIMENTS</Link><div className="eyebrow"><span>AR /</span> {widget.category.toUpperCase()} &nbsp; / &nbsp; {widget.tag}</div><h1 className="widget-title">{widget.title}<span>.</span></h1><p className="widget-intro">{widget.description}</p><WidgetLoader id={widget.id}/><div className="lab-footer"><Link href="/playground">← MORE EXPERIMENTS</Link><Link href="/">PORTFOLIO ↗</Link></div></main></>}
