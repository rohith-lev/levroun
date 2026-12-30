"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import { CodeXml, Video, Megaphone, ArrowUpRight } from "lucide-react";

const layers = [
  { name: "Programming", short:"Code", icon: CodeXml, href:"/work/retail-pos", action:"See billing screens" },
  { name: "Filming", short:"Filming", icon: Video, href:"/media-production/reels-and-post-shooting", action:"Plan a shoot" },
  { name: "Advertising", short:"Ads", icon: Megaphone, href:"/media-production/digital-marketing", action:"Explore ads" },
];

function MapRoutes(){
 return <svg className="mapRoutes" viewBox="0 0 1000 403" aria-hidden focusable="false">
   <path d="M716 205 Q475 -64 220 130" pathLength="100" />
   <path d="M716 205 Q652 53 500 93" pathLength="100" />
   <path d="M716 205 Q812 171 860 302" pathLength="100" />
 </svg>
}

export function HeroStory({headline,accent,intro,copy}:{headline:string;accent:string;intro:string;copy:Record<string,string>}) {
  const [pick,change]=useState<number|null>(null);
  const service=pick===null?null:layers[pick];
  return <>
    <div className="story">
      <h1><small>{copy["Label 1"]} </small>{headline} <br/><span>{accent}</span></h1>
      <p aria-live="polite" aria-atomic="true"><span key={pick??"intro"} className="storyLine">{service?copy[["Code example","Film example","Edit example"][pick!]]:intro}</span></p>
      <div className="actions">
        <a className="cta" href={service?.href??"#services"}>{service?.action??copy["Link 1"]}</a>
        <a href="#contact">{copy["Link 2"]}</a>
      </div>
    </div>
    <Flight onChoose={change}/>
  </>
}
export function Flight({onChoose}:{onChoose?:(i:number)=>void}={}) {
  const [focus, set] = useState(0);
  const [exploring, choose] = useState(false);
  const deck=useRef<HTMLDivElement>(null);
  function select(i:number) {set(i);choose(true);onChoose?.(i)}
  function tilt(x:number,y:number) {
    const d=deck.current;
    if(!d || document.documentElement.classList.contains("flight-paused"))return;
    d.style.setProperty("--lean-x",x.toFixed(2)+"deg");
    d.style.setProperty("--lean-y",y.toFixed(2)+"deg");
  }
  return (
    <div className="flight" data-collection={focus}>
      <div className="atlas" aria-hidden="true">
        <i className="erodePin"><span>Erode</span></i><i/><i/><i/>
        <MapRoutes/>
      </div>
      <div className="engine">
        <div className="orbit" aria-hidden="true"><i/><i/><i/></div>
        <div className="deck" ref={deck} onPointerMove={e=>{
          if(e.pointerType!=="mouse" || matchMedia("(prefers-reduced-motion:reduce)").matches)return;
          const frame=e.currentTarget.parentElement!.getBoundingClientRect();
          tilt(4*(e.clientX-frame.left-frame.width/2)/frame.width, -3*(e.clientY-frame.top-frame.height/2)/frame.height)
        }} onPointerLeave={()=>tilt(0,0)}>
          {layers.map(({ name, icon: Icon }, i) => {
            const slot = (i - focus + 3) % 3;
            return (
              <button type="button" className={"sheet slot" + slot + " material" + i}
                key={name} aria-label={"Show " + name} aria-pressed={focus === i}
                onClick={() => select(i)}>
                <span aria-hidden="true" className="tileRibbon"><i/><i/><i/></span>
                <Icon strokeWidth={2.2} aria-hidden="true"/>
                <span aria-hidden="true" className="tileScale"/>
              </button>
            );
          })}
        </div>
      </div>
      <div className="selectors" role="group" aria-label="Explore our capabilities">
        {layers.map(({ name,short,icon: Icon }, i) => (
          <button key={name} type="button" aria-label={name} title={name}
            aria-pressed={focus === i} onClick={() => select(i)}>
            <Icon size={18} aria-hidden="true" />
            <span>{short}</span>
          </button>
        ))}
        {exploring && !onChoose && <Link key={focus} prefetch={false} className="sceneLink" href={layers[focus].href}>{layers[focus].action}<ArrowUpRight size={15} aria-hidden/></Link>}
      </div>
    </div>
  );
}
