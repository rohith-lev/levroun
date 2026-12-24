import {planners,plannerPath} from "@/lib/planners";
import Link from "next/link";
import styles from "./planner.module.css";
export function PlannerList({city,service,except}:{city?:string;service?:string;except?:string}) {
 const options=planners.filter(p=>p.slug!==except&&(!city||p.city.toLowerCase()===city)&&(!service||p.scope===service));
 if(!options.length)return null;
 return <section className={styles.library}>
 <h2>Project planning guides</h2>
 {options.map(p=><Link prefetch={false} key={p.slug} href={plannerPath(p.slug)}><span>{p.category} · {p.city}</span><strong>{p.title}</strong><b aria-hidden>↗</b></Link>)}
 </section>
}
