"use client";
import Image from "next/image";
import {useRef,useState} from "react";
import {ArrowLeft,ArrowRight,Maximize2,X} from "lucide-react";
import css from "./pos.module.css";
const screens=[
 ["02-billing-counter","Billing counter","Scan an item, find the customer and check the GST breakdown before accepting cash, UPI, card or split payment."],
 ["05-items-inventory","Inventory","Each size and colour can carry its own barcode, stock count and rack location. Select items to print a batch of tags."],
 ["03-customers","Customers","Find a returning shopper, check their order history and load the customer into the current bill."],
 ["04-sales-bills","Sales and returns","Look up the original invoice, reprint the receipt or start a return against the sale."],
 ["06-cash-sessions","Shift close","Compare the amount counted in the drawer with the opening float and cash movements. Record a note for any difference."],
 ["07-reports","Owner reports","Review sales, returns and tax totals for the selected dates. Export the breakdown for your accountant."],
 ["01-login","Staff sign-in","Cashiers select a counter and sign in with staff credentials. Assign permissions for overrides and returns."]
];
export default function Tour(){
 const [active,select]=useState(0),modal=useRef<HTMLDialogElement>(null);
 const [file,title,caption]=screens[active];
 const move=(d:number)=>select(i=>(i+d+screens.length)%screens.length);
 const picture=<Image unoptimized key={file} src={"/showcase/"+file+".webp"} width={2880} height={1800} alt={"Retail POS · "+title}/>;
 const controls=<div className={css.controls}>
 <button aria-label="Previous screen" onClick={()=>move(-1)}><ArrowLeft/></button>
 <span aria-live="polite">{active+1} / 7 · {title}</span>
 <button aria-label="Next screen" onClick={()=>move(1)}><ArrowRight/></button></div>;
 return <section className={css.tour} aria-label="Retail POS tour" onKeyDown={e=>{
 if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();move(e.key==="ArrowLeft"?-1:1)}
 }}>
 <div className={css.options}>{screens.map(([,name],i)=><button key={name} aria-pressed={active===i} onClick={()=>select(i)}>{name}</button>)}</div>
 <button className={css.zoom} aria-label={"Enlarge "+title} onClick={()=>modal.current?.showModal()}>{picture}<Maximize2/></button>
 {controls}<p>{caption}</p>
 <dialog ref={modal} className={css.viewer} aria-label="Enlarged POS screen">
 <div><button aria-label="Close viewer" onClick={()=>modal.current?.close()}><X/></button>{controls}</div>
 <div className={css.canvas} key={file} tabIndex={0}>{picture}</div>
 </dialog>
 </section>
}
