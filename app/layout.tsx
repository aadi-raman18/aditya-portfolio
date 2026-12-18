import type { Metadata } from 'next';
import './globals.css';
import {site} from '@/lib/data';
import {Assistant} from '@/components/playground/assistant';
import {Cursor} from '@/components/showcase';
const origin=process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined);
export const metadata: Metadata={metadataBase:origin?new URL(origin):undefined,title:{default:'Aditya Raman — Software Developer & AI/ML',template:'%s | Aditya Raman'},description:'Aditya Raman builds intelligent software, data systems and practical technology. Computer Science student at SRM Institute of Science and Technology.',openGraph:{title:'Aditya Raman — Building intelligence. Engineering impact.',description:'Software development, AI/ML and data engineering.',type:'website',images:['/opengraph-image']},twitter:{card:'summary_large_image'},...(origin?{alternates:{canonical:origin}}:{})};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}<Assistant/><Cursor/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'Person',name:site.name,email:site.email,jobTitle:'Software Developer',alumniOf:{'@type':'CollegeOrUniversity',name:'SRM Institute of Science and Technology'},sameAs:[site.github,site.linkedin,site.hackerrank,site.leetcode]})}} /></body></html>}
