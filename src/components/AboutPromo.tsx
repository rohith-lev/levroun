"use client";
import SiteImage from "@/components/SiteImage";
import { useRef, useEffect } from "react";
import type { Copy } from "@/lib/pages";
const shots = ["inspiration", "development", "mixing", "world"];
export default function AboutPromo({
  copy,
  members,
}: {
  copy: Copy;
  members: string[][];
}) {
  const ref = useRef<HTMLElement>(null);
  function jump(i: number) {
    const track = ref.current!,
      panel = track.firstElementChild as HTMLElement;
    if (getComputedStyle(panel).position !== "sticky") {
      track
        .querySelectorAll<HTMLElement>(".filmBeat,.filmCast")
        [i]?.scrollIntoView();
      return;
    }
    window.scrollTo({
      top:
        scrollY +
        track.getBoundingClientRect().top +
        (track.offsetHeight - panel.offsetHeight) *
          [0.02, 0.23, 0.44, 0.65, 0.985][i],
      behavior: "smooth",
    });
  }
  useEffect(() => {
    function hash() {
      if (location.hash === "#people") requestAnimationFrame(() => jump(4));
    }
    hash();
    addEventListener("hashchange", hash);
    return () => removeEventListener("hashchange", hash);
  }, []);
  return (
    <section
      className="aboutPromo"
      id="story"
      ref={ref}
      aria-label="Levroun India company story"
    >
      <div className="promoPanel">
        <div className="promoBar">
          <small>Levroun India　/　Our story</small>
          <button onClick={() => jump(4)}>Meet the team ↓</button>
        </div>
        <div className="filmWorld">
          {shots.map((shot, i) => (
            <article className="filmBeat" key={shot}>
              <figure>
                <SiteImage src={"/stories/" + shot + ".webp"} alt="" />
              </figure>
              <div className="filmWords">
                <small>
                  0{i + 1}　/　{copy["Chapter " + i]}
                </small>
                <h2>{copy["Scene " + i]}</h2>
                <p>{copy["Story " + i]}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="filmCast" id="people">
          <h2>{copy["Heading 1"]}</h2>
          <div>
            {members.map(([name, role, img, , , id]) => (
              <a
                href={"/founder#" + id}
                key={id}
                onFocus={() => {
                  if (
                    ref.current?.classList.contains("flying") &&
                    Number(ref.current.style.getPropertyValue("--played")) <
                      0.94
                  )
                    jump(4);
                }}
              >
                <SiteImage src={img} alt="" />
                <strong>{name} ↗</strong>
                <span>{role}</span>
              </a>
            ))}
          </div>
        </div>
        <div
          className="promoChapters"
          role="group"
          aria-label="Jump to chapter"
        >
          {[...shots, "team"].map((s, i) => (
            <button key={s} onClick={() => jump(i)}>
              {i === 4 ? "Team" : copy["Chapter " + i]}
            </button>
          ))}
          <span />
        </div>
      </div>
    </section>
  );
}
