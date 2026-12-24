import Link from "next/link";
import {notFound} from "next/navigation";
import {planners,plannerPath,servicePath} from "@/lib/planners";
import {origin} from "@/lib/discovery";
import {PlannerList} from "@/components/PlannerList";
import PlannerForm from "@/components/PlannerForm";
import styles from "@/components/planner.module.css";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return planners.map(({slug})=>({slug}))}
async function getPlan({params}:Props){
 const {slug}=await params;
 const plan=planners.find(p=>p.slug===slug);
 if(!plan)notFound();
 return plan;
}
export async function generateMetadata(props:Props){
 const p=await getPlan(props);
 const url=origin+plannerPath(p.slug);
 const title=p.title,description=p.question+" "+p.answer.split(". ")[0]+".";
 return {title,description,alternates:{canonical:url},openGraph:{type:"article",title,description,url,images:["/brand.jpg"]},twitter:{title,description,images:["/brand.jpg"]}}
}
export default async function Guide(props:Props){
 const p=await getPlan(props);
 const url=origin+plannerPath(p.slug),city=p.city.toLowerCase();
 const company={"@id":origin+"/#company"};
 const schema={"@context":"https://schema.org","@graph":[
 {"@type":"Article","@id":url+"#article",headline:p.title,description:p.answer,author:company,publisher:company,mainEntityOfPage:url,inLanguage:"en-IN",about:{"@type":"Service",name:p.category,provider:company,url:origin+servicePath(p.scope),areaServed:{"@type":"City",name:p.city}}},
 {"@type":"BreadcrumbList",itemListElement:[["Home","/"],["Insights","/insights"],[p.title,plannerPath(p.slug)]].map(([name,path],i)=>({"@type":"ListItem",position:i+1,name,item:origin+path}))}
 ]};
 return <article className={styles.story}>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
 <header><nav aria-label="Breadcrumb"><Link prefetch={false} href="/">Home</Link> / <Link prefetch={false} href="/insights">Insights</Link> / <Link prefetch={false} href={"/areas/"+city}>{p.city}</Link></nav>
 <h1>{p.title}</h1>
 <Link prefetch={false} href={servicePath(p.scope)}>Explore {p.category.toLowerCase()} ↗</Link></header>
 <div className={styles.layout}>
 <div>
 <h2>{p.question}</h2><p>{p.answer}</p>
 <aside><strong>Example brief</strong><p>{p.sample}</p></aside>
 {[[ "What you receive",p.deliverable],["What to prepare",p.bring],["How to measure results",p.measure],[p.faq,p.reply]].map(([h,t])=><section key={h}><h2>{h}</h2><p>{t}</p></section>)}
 <p><Link prefetch={false} href="/about">Levroun India</Link> works from Erode, Tamil Nadu. For an on-site visit, confirm travel, access and dates with our team.</p>
 </div>
 <PlannerForm items={p.checklist} title={p.title} quote={"/quote?city="+city+"&scope="+p.scope}/>
 </div>
 <PlannerList except={p.slug}/>
 </article>
}
