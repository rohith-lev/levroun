"use client";
import SiteImage from "@/components/SiteImage";
import { useRef, useState } from "react";
import type { Project } from "@/lib/showcase";
export default function Showcase({
  items,
  heading,
}: {
  items: Project[];
  heading: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null),
    [index, set] = useState(-1),
    current = items[index];
  const move = (delta: number) =>
    set((index + delta + items.length) % items.length);
  if (!items.length) return null;
  return (
    <div className="showcase" id="portfolio">
      <small>Levroun India / Portfolio</small>
      <h2>{heading}</h2>
      <div className="exhibits">
        {items.map((p, i) => (
          <button
            key={i}
            type="button"
            className={"exhibit " + p.kind}
            onClick={() => {
              set(i);
              dialog.current?.showModal();
            }}
          >
            <span>
              {p.kind === "Photo" ? (
                <SiteImage loading="lazy" src={p.src} alt={p.title} />
              ) : (
                <video
                  muted
                  playsInline
                  preload="metadata"
                  src={p.src + "#t=0.1"}
                />
              )}
              <b>
                {p.kind === "Photo" ? "↗" : "▶"} {p.kind}
              </b>
            </span>
            <strong>{p.title}</strong>
          </button>
        ))}
      </div>
      <dialog
        aria-label="Project viewer"
        ref={dialog}
        onClose={() => set(-1)}
        onKeyDown={(e) => {
          if ((e.target as HTMLElement).tagName === "VIDEO") return;
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        {current && (
          <>
            <div className="viewBar">
              <strong>
                {index + 1} / {items.length}
              </strong>
              {items.length > 1 && (
                <>
                  <button onClick={() => move(-1)}>← Previous</button>
                  <button onClick={() => move(1)}>Next →</button>
                </>
              )}
              <button onClick={() => dialog.current?.close()}>Close ×</button>
            </div>
            {current.kind === "Photo" ? (
              <SiteImage alt={current.title} src={current.src} />
            ) : (
              <video
                key={index}
                src={current.src}
                controls
                autoPlay
                playsInline
                aria-label={current.title}
              />
            )}
            <h3>{current.title}</h3>
            <p>{current.caption}</p>
          </>
        )}
      </dialog>
    </div>
  );
}
