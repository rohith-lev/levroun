"use client";
import SiteImage from "@/components/SiteImage";
import { useScrollCards } from "./Experience";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Search,
  Clapperboard,
  CodeXml,
} from "lucide-react";
export function Meet({ members }: { members: string[][] }) {
  const { ref, i: active, jump } = useScrollCards(members);
  useEffect(() => {
    const read = () => {
      const i = members.findIndex((m) => "#" + m[5] === location.hash);
      if (i >= 0) {
        requestAnimationFrame(() => { if(ref.current) jump(i); });
      }
    };
    function again(event:MouseEvent){
      const link=event.target instanceof Element?event.target.closest(".partnerList a"):null;
      if(link && link.getAttribute("href")===location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey){
        event.preventDefault();
        read();
      }
    }
    read();
    document.addEventListener("click",again);
    addEventListener("hashchange", read);
    return () => {document.removeEventListener("click",again);removeEventListener("hashchange", read);};
  }, [members,jump,ref]);
  function select(i: number) {
    const next = (i + members.length) % members.length;
    jump(next);
    const button=document.activeElement;
    if(button?.matches(".castActions button")){
      const label=button.getAttribute("aria-label");
      requestAnimationFrame(()=>ref.current?.querySelectorAll("article")[next]?.querySelector<HTMLButtonElement>('[aria-label="'+label+'"]')?.focus({preventScroll:true}));
    }
    history.replaceState(history.state, "", "#" + members[next][5]);
  }
  return (
    <>
      <div className="profileIndex">
        <span>Leadership</span>
        <span>{String(active+1).padStart(2,"0")} / {String(members.length).padStart(2,"0")}</span>
      </div>
      <div ref={ref} className="leaderScene" aria-live="polite" aria-label="Leadership profiles" role="region">
        {members.map(([name, role, image, bio, focus, id], i) => (
          <article key={name} id={id} aria-hidden={active !== i} inert={active !== i} data-leader={id}>
            <figure>
              <SiteImage src={image} alt={name} loading="eager" />

            </figure>
            <div>
              <small>{role}</small>
              <h2>{name}</h2>
              <p>{bio}</p>
              <div className="interests">
                {focus.split(",").map((f) => (
                  <span key={f}>{f.trim()}</span>
                ))}
              </div>
              <div className="castActions">
                <button
                  aria-label="Previous leader"
                  onClick={() => select(i - 1)}
                >
                  <ArrowLeft />
                </button>
                <button aria-label="Next leader" onClick={() => select(i + 1)}>
                  <ArrowRight />
                </button>
                <a href="/contact">Talk to the team ↗</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export function ProjectPath({ stages }: { stages: string[][] }) {
  const [film, set] = useState(false);
  return (
    <>
      <div className="pathSwitch">
        <button aria-pressed={!film} onClick={() => set(false)}>
          <CodeXml />
          Software
        </button>
        <button aria-pressed={film} onClick={() => set(true)}>
          <Clapperboard />
          Film
        </button>
      </div>
      <ol key={String(film)} className="routeSteps">
        {stages.map(([title, a, b], i) => (
          <li key={title}>
            <small>0{i + 1}</small>
            <h3>{title}</h3>
            <p>{film ? b : a}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
export function Answers({ items }: { items: string[][] }) {
  const [q, filter] = useState("");
  const result = items.filter((row) =>
    row.join(" ").toLowerCase().includes(q.toLowerCase().trim()),
  );
  return (
    <>
      <label className="guideFind">
        <Search />
        <input
          type="search"
          value={q}
          onChange={(e) => filter(e.target.value)}
          placeholder="Search questions about a project"
          aria-label="Search project questions"
        />
      </label>
      {result.map(([title, answer]) => (
        <details key={title}>
          <summary>{title}</summary>
          <p>{answer}</p>
        </details>
      ))}
      {!result.length && (
        <p>
          Try “film”, “website” or “estimate”.{" "}
          <a href="/contact">Ask our team ↗</a>
        </p>
      )}
    </>
  );
}
export function Checklist({ items }: { items: string[] }) {
  const [done, mark] = useState<string[]>([]);
  return (
    <aside className="prep">
      <small>
        Brief checklist　{done.length} / {items.length}
      </small>
      {items.map((item) => (
        <button
          type="button"
          key={item}
          aria-pressed={done.includes(item)}
          onClick={() =>
            mark((old) =>
              old.includes(item)
                ? old.filter((x) => x !== item)
                : [...old, item],
            )
          }
        >
          <span>{done.includes(item) && <Check size={16} />}</span>
          {item}
        </button>
      ))}
    </aside>
  );
}
