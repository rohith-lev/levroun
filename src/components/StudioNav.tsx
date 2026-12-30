"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";

const groups = [
  {
    title: "IT services",
    path: "/services",
    intro: "Bill in store, sell online or bring in an enquiry.",
    items: [
      ["Billing systems & hardware", "/services/billing-systems"],
      ["E-commerce stores", "/services/ecommerce"],
      ["Business websites", "/services/web-development"],
      ["Business software", "/services/erp-solutions"],
      ["Mobile apps", "/services/app-development"],
      ["AI & automation", "/services/ai-solutions"]
    ]
  },
  {
    title: "Social media production",
    path: "/media-production",
    intro: "From product shots and posters to paid campaigns.",
    items: [
      ["Content creation", "/media-production/content-creation"],
      ["Digital marketing & ads", "/media-production/digital-marketing"],
      ["Videography", "/media-production/video-production"],
      ["Social media management", "/media-production/social-media-handling"],
      ["Product shoots & photography", "/media-production/reels-and-post-shooting"],
      ["Podcast hosting", "/media-production/podcast-hosting"],
      ["Logos, posters & rebranding", "/media-production/rebranding"]
    ]
  },
  { title:"Work", path:"/work" },
  {
    title: "Company",
    path: "/about",
    intro: "Meet the people behind your project.",
    items: [
      ["Our story","/about#story"],["Leadership","/founder"],["Reviews","/reviews"],["Technology","/tech-stack"]
    ]
  },
  { title:"Insights", path:"/insights" },
  { title:"Contact", path:"/contact" }
];

export function Header() {
  const path=usePathname();
  const [mobile,setMobile]=useState(false);
  const [panel,show]=useState(-1);
  const root=useRef<HTMLElement>(null);
  const menu=useRef<HTMLButtonElement>(null);
  const selected=groups[panel];
  function close(){ show(-1);setMobile(false) }
  useEffect(()=>{
    if(!mobile && panel<0)return;
    function away(e:Event){if(!root.current?.contains(e.target as Node)) close()}
    function escape(e:KeyboardEvent){
      if(e.key!=="Escape")return;
      if(panel>=0){
        root.current?.querySelector<HTMLButtonElement>('[data-collection="'+panel+'"]')?.focus();
        show(-1);
      }else{menu.current?.focus();close()}
    }
    document.addEventListener("pointerdown",away);
    document.addEventListener("focusin",away);
    document.addEventListener("keydown",escape);
    const query=window.matchMedia("(max-width: 960px)");
    query.addEventListener("change",close);
    return ()=>{document.removeEventListener("pointerdown",away);document.removeEventListener("focusin",away);document.removeEventListener("keydown",escape);query.removeEventListener("change",close)};
  },[mobile,panel]);
  return (
    <header ref={root} className="mast studioNav">
      <a className="skipContent" href="#main">Skip to content</a>
      <Link href="/" className="word" aria-label="Levroun India home" prefetch={false} onClick={close}><i/>LEVROUN<span>INDIA</span></Link>
      <nav className={mobile?"shown":""} aria-label="Main" id="main-links">
        {groups.map(({title,path:href,items},i)=>
          <div className={"navUnit"+(panel===i?" active":"")} key={href}>
            <Link href={href} prefetch={false} onClick={close} aria-current={path===href?"page":undefined}>{title}</Link>
            {items&&<button className="navToggle" type="button" aria-label={title+" links"} aria-expanded={i===panel} aria-controls={i===panel?"nav-choices":undefined} data-collection={i} onClick={()=>show(i===panel?-1:i)}><ChevronDown size={15} strokeWidth={2.1}/></button>}
            {items && panel===i && <div className="navChoices" id="nav-choices">
              <div className="navNote"><span>0{i+1}　 /　 {title}</span><p>{selected.intro}</p></div>
              <div className="navList">
                {items.map(([label,dest])=><Link href={dest} key={dest} prefetch={false} onClick={close}>{label}<ArrowUpRight size={17} aria-hidden/></Link>)}
              </div>
            </div>}
          </div>
        )}
      </nav>
      <Link href="/quote" prefetch={false} className="cta" onClick={close}>Get a quote <ArrowUpRight size={18}/></Link>
      <button ref={menu} className="mainMenu" type="button" aria-label="Menu" aria-expanded={mobile} aria-controls="main-links" onClick={()=>{show(-1);setMobile(!mobile)}}>{mobile?<X/>:<Menu/>}</button>
    </header>
  )
}
