"use client";
import {useState} from "react";
import styles from "./planner.module.css";
export default function PlannerForm({items,title,quote}:{items:string[],title:string,quote:string}){
 const [selected,set]=useState<number[]>([]);
 const selectedItems=items.filter((_,i)=>selected.includes(i));
 const brief="I’m interested in "+title+". "+(selectedItems.length?"My priorities are "+selectedItems.join(", ")+".":"Please help me decide the scope.")+" Could you share the next steps and a quote?";
 return <div className={styles.form}>
 <fieldset><legend>Build your brief</legend>
 <p>Choose the work you need. You can edit the WhatsApp draft before sending.</p>
 {items.map((item,i)=><label key={item}><input type="checkbox" checked={selected.includes(i)} onChange={e=>set(e.target.checked?[...selected,i]:selected.filter(n=>n!==i))}/>{item}</label>)}
 </fieldset>
 <p role="status">{selectedItems.length} of {items.length} priorities selected</p>
 <a className="cta" target="_blank" rel="noopener noreferrer" href={"https://wa.me/918939806110?text="+encodeURIComponent(brief)}>Open WhatsApp draft ↗</a>
 <a href={quote}>Use the quote form instead →</a>
 </div>
}
