"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";

// Reserve the space actually occupied by visible text, fields and controls.
// Sample only elements entering the bottom portion of the viewport.
const content = "a, button, video, input, textarea, select, label, summary, h1, h2, h3, h4, p, blockquote, small, address, figcaption, [role=status], .industryIntro";
export default function OverlaySpace(){
 const path=usePathname();
 useEffect(()=>{
  const pip=document.querySelector<HTMLButtonElement>(".pip");
  const pause=document.querySelector<HTMLButtonElement>(".motion");
  const main=document.querySelector("main");
  const footer=document.querySelector("footer.foot");
  if(!pip || !pause || !main)return;
  const inView=new Set<Element>();
  let raf=0;
  function schedule(){if(!raf) raf=requestAnimationFrame(update)}
  const nearBottom=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.isIntersecting)inView.add(entry.target);else inView.delete(entry.target);
    }
    schedule();
  },{rootMargin:"-40% 0px 0px 0px"});
  function observe(el:Element){
    if(el.matches(content))nearBottom.observe(el);
    el.querySelectorAll(content).forEach(x=>nearBottom.observe(x));
  }
  function update(){
    raf=0;
    if(!pip||!pause)return;
    const button=pip.getBoundingClientRect(),pauseBox=pause.getBoundingClientRect();
    const boxList:DOMRect[]=[];
    const floor=innerHeight - Math.max(button.height+24,136);
    for(const el of inView){
      const r=el.getBoundingClientRect();
      if(!el.isConnected){inView.delete(el);nearBottom.unobserve(el);continue}
      if(r.bottom<floor||r.top>=innerHeight||!r.width||!r.height)continue;
      boxList.push(r);
    }
    const hits=(left:number,right:number,top:number,bottom:number)=>boxList.some(r=>r.left<right&&r.right>left&&r.top<bottom&&r.bottom>top);
    const crowd=hits(button.left-4,button.right+4,button.top-6,button.bottom);
    const runningSpace=hits(46,innerWidth-4,innerHeight-button.height-19,innerHeight);
    const hidePause=hits(pauseBox.left-4,pauseBox.right+5,pauseBox.top-4,pauseBox.bottom+4);
    const hold=pip.matches(".carried,.falling,[aria-expanded=true],:active,:focus-visible");
    pip.toggleAttribute("data-parked",crowd&&!hold);
    pip.toggleAttribute("data-stay",runningSpace);
    pause.toggleAttribute("data-parked",hidePause);
    if(pip.matches(".running") && runningSpace)pip.dispatchEvent(new Event("pip:stop"));
    if(!hold&&pip.classList.contains("running"))schedule();
  }
  const mutations = new MutationObserver(changes=>{
    for(const m of changes)for(const el of m.addedNodes)if(el instanceof Element && main.contains(el))observe(el);
    schedule();
  });
  observe(main);
  if(footer)observe(footer);
  mutations.observe(main,{childList:true,subtree:true});
  mutations.observe(pip,{attributes:true,attributeFilter:["aria-expanded","class"]});
  const size=new ResizeObserver(schedule);
  size.observe(main); if(footer)size.observe(footer);
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",schedule);
  window.addEventListener("focusin",schedule);
  window.addEventListener("focusout",schedule);
  document.addEventListener("toggle",schedule,true);
  document.addEventListener("animationend",schedule);
  schedule();
  return ()=>{
    cancelAnimationFrame(raf);mutations.disconnect();nearBottom.disconnect();size.disconnect();
    window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);
    window.removeEventListener("focusin",schedule);window.removeEventListener("focusout",schedule);
    document.removeEventListener("toggle",schedule,true);document.removeEventListener("animationend",schedule);
  }
 },[path]);
 return null;
}

export function AskPip(){
 return <button type="button" className="askInline" onClick={()=>window.dispatchEvent(new Event("pip:open"))}><span aria-hidden="true">••</span> Ask Pip</button>
}
