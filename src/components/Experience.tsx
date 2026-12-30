"use client";
import { creative } from "@/lib/creative";
import { useEffect, useRef, useState, useCallback } from "react";

import {
  ArrowUpRight,
  Compass,
  PencilRuler,
  Clapperboard,
  PlaneTakeoff,
  Layers,
  GraduationCap,
  ShoppingBag,
  BriefcaseBusiness,
  ArrowRight,
} from "lucide-react";
export function useScrollCards(steps: string[][]) {
  const [i, select] = useState(0);

  const ref = useRef<HTMLDivElement>(null);
  const current = useRef(0);
  function show(n: number) {
    if (current.current === n) return;
    ref.current?.classList.toggle("backwards", n < current.current);
    current.current = n;
    select(n);
  }
  const jump = useCallback((n: number) => {
    const stage = ref.current!.parentElement!,
      track = stage.parentElement!;
    const span = track.classList.contains("scrollSteps")
      ? track.offsetHeight - stage.offsetHeight
      : 0;
    if (span > 0)
      window.scrollTo({
        top:
          scrollY +
          track.getBoundingClientRect().top +
          (span * (n + 0.5)) / steps.length,
        behavior: "instant",
      });
    show(n);
  }, [steps.length]);
  useEffect(() => {
    const stage = ref.current!.parentElement!,
      track = stage.parentElement!;
    let frame = 0;
    function read() {
      frame = 0;
      const span = track.offsetHeight - stage.offsetHeight;
      if (!track.classList.contains("scrollSteps") || span <= 0) return;
      const progress = Math.min(
        1,
        Math.max(0, -track.getBoundingClientRect().top / span),
      );
      show(Math.min(steps.length - 1, Math.floor(progress * steps.length)));
      track.style.setProperty("--step-progress", String(progress));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(read);
    }
    function measure() {
      track.classList.toggle(
        "scrollSteps",
        !document.documentElement.classList.contains("flight-paused") &&
          !matchMedia("(prefers-reduced-motion: reduce)").matches &&
          steps.length > 1,
      );
      stage.style.top = Math.min(0, innerHeight - stage.offsetHeight) + "px";
      schedule();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    const motion = new MutationObserver(measure);
    motion.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      motion.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
    };
  }, [steps.length]);
  return { ref, i, jump };
}
export function Portfolio({ steps }: { steps: string[][] }) {
  const { ref, i, jump } = useScrollCards(steps);
  const Symbol = [Compass, PencilRuler, Clapperboard, PlaneTakeoff][i];
  return (
    <div className="process" ref={ref}>
      <div>
        {steps.map(([name], n) => (
          <button aria-pressed={i === n} key={name} onClick={() => jump(n)}>
            <span>0{n + 1}</span> {name}
            <ArrowRight size={18} />
          </button>
        ))}
      </div>
      <article key={i} aria-live="polite">
        <div className="stageIcon" aria-hidden="true">
          <Symbol size={54} strokeWidth={1.35} />
        </div>
        <h3>{steps[i][0]}</h3>
        <p>{steps[i][1]}</p>
        <small>Deliverable　 /　 {steps[i][2]}</small>
      </article>
    </div>
  );
}
export function Brief({
  email,
  scope = "Website",
  initial = "",
}: {
  email: string;
  scope?: string;
  initial?: string;
}) {
  const [state, set] = useState("");
  const previous = useRef<{body:string; id:string} | null>(null);
  const [city, setCity] = useState("");
  useEffect(() => {
    const value = new URLSearchParams(location.search).get("city");
    if (value && ["salem", "coimbatore", "erode"].includes(value))
      {const t=window.setTimeout(()=>setCity(value),0);return ()=>clearTimeout(t);}
  }, []);
  return (
    <form
      className="brief"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const d = Object.fromEntries(new FormData(form));
        if(state==="Sending…")return;
        const snapshot=JSON.stringify(d);
        if(previous.current?.body!==snapshot)previous.current={body:snapshot,id:Array.from(crypto.getRandomValues(new Uint8Array(12)),x=>x.toString(16).padStart(2,"0")).join("")};
        set("Sending…");
        try {
          const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...d,
              id:previous.current.id,
              message: [
                d.city || "Location unspecified",
                d.scope,
                d.budget,
                d.date,
                d.message,
              ].join(" • "),
            }),
          });
          const saved = await res.json();
          if (!res.ok || !saved.success || !saved.reference) throw Error();
          previous.current = null;
          (window as Window & {dataLayer?:{push:(event:Record<string,unknown>)=>void}}).dataLayer?.push({
            event: "generate_lead",
            service: d.scope,
            city: d.city || "unspecified",
          });
          set("Thank you. Your brief has been received. Reference " + saved.reference + ".");
          form.reset();
        } catch {
          set(
            "Could not send. Your brief is still here. Email " +
              email +
              " instead.",
          );
        }
      }}
    >
      <label>
        Name
        <input required name="name" autoComplete="name" maxLength={100} />
      </label>
      <label>
        Work email
        <input
          type="email"
          required
          name="email"
          autoComplete="email"
          maxLength={150}
        />
      </label>
      <label>
        Phone (optional)
        <input type="tel" name="phone" maxLength={30} />
      </label>
      <label>
        Project location (optional)
        <select
          name="city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >
          <option value="">Select location</option>
          <option value="erode">Erode</option>
          <option value="coimbatore">Coimbatore</option>
          <option value="salem">Salem</option>
          <option value="other">Elsewhere</option>
        </select>
      </label>
      <label>
        Project
        <select name="scope" defaultValue={scope}>
          {[
            "Website",
            "Billing systems & hardware",
            "E-commerce store",
            "Digital marketing & paid ads",
            "Social media production",
            "Business software",
            "App",
            "AI & automation",
            ...creative.map((f) => f.name),
            "Software and film",

            "Other",
          ].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label>
        Budget (optional)
        <input name="budget" placeholder="INR or USD" maxLength={60} />
      </label>
      <label>
        Launch date (optional)
        <input name="date" type="date" />
      </label>
      <label className="wide">
        Your brief
        <textarea
          name="message"
          defaultValue={initial}
          required
          maxLength={1600}
          rows={4}
          placeholder="What would you like to build, create or manage?"
        />
      </label>
      <div className="wide">
        We use these details to respond to your{" "}
        <a href="/privacy">enquiry under our privacy policy</a>.
        <p role="status">{state}</p>
        <button className="cta" disabled={state === "Sending…"}>
          Send brief ↗
        </button>
      </div>
    </form>
  );
}

export function Industries({ items }: { items: string[][] }) {
  const { ref, i: index, jump: pick } = useScrollCards(items);
  const active = items[index] || items[0];
  if (!active) return null;
  const Icon =
    [Layers, GraduationCap, ShoppingBag, BriefcaseBusiness][index] || Layers;
  return (
    <div className="industries" ref={ref}>
      <div>
        {items.map(([name], i) => (
          <button key={name} aria-pressed={i === index} onClick={() => pick(i)}>
            {name}
            <ArrowUpRight size={21} />
          </button>
        ))}
      </div>
      <article key={index} aria-live="polite">
        <Icon aria-hidden="true" strokeWidth={1.25} size={56} />
        <h3>{active[0]}</h3>
        <p>{active[1]}</p>
        <a href="/quote">Discuss a similar brief ↗</a>
      </article>
    </div>
  );
}
