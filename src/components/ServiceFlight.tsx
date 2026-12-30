"use client";
import { useScrollCards } from "./Experience";
import { Photo } from "./Photo";
import { creative } from "@/lib/creative";
import type { Copy } from "@/lib/pages";
const slots: Record<string, string> = {
  "billing-systems": "Counter",
  ecommerce: "Shop",
  "web-development": "Laptop",
  "erp-solutions": "ERP",
  "app-development": "Apps",
  "ai-solutions": "Automation",
  "content-creation": "Content",
  "video-production": "Slate",
  "social-media-handling": "Social",
  "reels-and-post-shooting": "Reels",
  "podcast-hosting": "Podcast",
  rebranding: "Brand",
};
export default function ServiceFlight({
  copy,
  tech,
  media,
}: {
  copy: Copy;
  tech: string[][];
  media: string[][];
}) {
  const services = [
    ...tech,
    ...media.map(([name, text], n) => [name, text, creative[n]?.slug]),
  ];
  const { ref, i, jump } = useScrollCards(services);
  const [title, text, slug] = services[i] || services[0] || [];
  const category = i < tech.length ? "services" : "media-production";
  return (
    <div className="serviceTrack">
      <div className="serviceStage">
        <div data-service={slug} className="serviceShow" ref={ref}>
          <div className="industryLane" aria-hidden />
          <div className="serviceBar">
            <small>{copy["Label 2"]}</small>
            <a href="#process">Skip services ↓</a>
          </div>
          <h2>{copy["Heading 1"]}</h2>
          <article key={i} aria-live="polite">
            <Photo copy={copy} slot={slots[slug] || "Laptop"} />
            <div>
              <small>
                {String(i + 1).padStart(2, "0")} / {services.length}　·　
                {i < tech.length ? "IT services" : "Social media production"}
              </small>
              <h3>{title}</h3>
              <p>{text}</p>
              <a
                className="cta"
                href={"/" + category + (slots[slug] ? "/" + slug : "")}
              >
                {slug === "billing-systems"
                  ? "Explore billing & hardware"
                  : "Explore service"}{" "}
                ↗
              </a>
            </div>
          </article>
          <div className="serviceNav">
            <button
              aria-label="Previous service"
              disabled={!i}
              onClick={() => jump(i - 1)}
            >
              ←
            </button>
            <select
              aria-label="Choose a service"
              value={i}
              onChange={(e) => jump(Number(e.target.value))}
            >
              {services.map(([name], n) => (
                <option value={n} key={n}>
                  {n + 1}. {name}
                </option>
              ))}
            </select>
            <button
              aria-label="Next service"
              disabled={i === services.length - 1}
              onClick={() => jump(i + 1)}
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
