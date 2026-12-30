import {NextStep} from "./ServicePath";
import Link from "next/link";
import {Regional} from "@/components/Regional";
import { Photo } from "./Photo";
import { Routes, FilmLinks, SearchInfo } from "./SearchInfo";
import { projects } from "@/lib/showcase";
import type { Copy } from "@/lib/pages";
import Showcase from "./Showcase";
export default function CreativePage({
  slug,
  c,
  questions,
}: {
  slug: string;
  c: Copy;
  questions: string[][];
}) {
  const items = projects(c.portfolio);
  const art = <Photo copy={c} slot="Example" />;
  const name = <h1>{c.title}</h1>;
  const description = <p>{c.intro.replace(/^Levroun India · /, "")}</p>;
  const example = (
    <aside className="sceneExample">
      <small>{c.exampleLabel}</small>
      <h2>{c.exampleTitle}</h2>
      <p>{c.example}</p>
    </aside>
  );
  const actions = (
    <div className="sceneButtons">
      <a className="cta" href={"/quote?scope=" + slug}>
        {c.callToAction}
      </a>
      {items.length > 0 && <a href="#portfolio">View portfolio ↓</a>}
    </div>
  );
  const intro = (
    <div className="sceneIntro">
      {name}
      {description}
      {actions}
    </div>
  );
  const marks = (
    <div className="sound" aria-hidden>
      {Array.from({ length: 64 }, (_, i) => (
        <i
          key={i}
          style={{
            height:
              14 + Math.abs(Math.sin(i * 7) * Math.cos(i * 0.18)) * 82 + "%",
            animationDelay: -i * 0.13 + "s",
          }}
        />
      ))}
    </div>
  );
  const heroes: Record<string, React.ReactNode> = {
    "content-creation": (
      <div className="editorial">
        <div>
          {intro}
          <hr />
          {example}
        </div>
        <div className="paper">{art}</div>
      </div>
    ),
    "video-production": (
      <div className="screening">
        {name}
        <div className="widescreen">{art}</div>
        <div className="screenFooter">
          {description}
          {actions}
        </div>
      </div>
    ),
    "social-media-handling": (
      <div className="calendar">
        {intro}
        <div className="planner">
          <div className="planningSteps">
            {[c.plan, c.publish, c.review].map((label, i) => (
              <strong key={i}>
                0{i + 1} / {label}
              </strong>
            ))}
          </div>
          {art}
          {example}
        </div>
      </div>
    ),
    "reels-and-post-shooting": (
      <div className="vertical">
        <div className="phoneFrame">{art}</div>
        {intro}
      </div>
    ),
    "podcast-hosting": (
      <div className="onair">
        <div className="record">{art}</div>
        <div>
          {marks}
          {intro}
        </div>
      </div>
    ),
    rebranding: (
      <div className="identity">
        <div className="brandTitle">
          {name}
          {actions}
        </div>
        <div className="swatches" aria-hidden>
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="brandBoard">
          {art}
          <div>
            {description}
            {example}
          </div>
        </div>
      </div>
    ),
  };
  return (
    <div className={"li creativePage " + slug}>
      <section className="searchGuide premiere">
        <SearchInfo
          path={"/media-production/" + slug}
          title={c.title}
          summary={c.intro}
          questions={questions}
          service
        />
        <Link prefetch={false} className="backMedia" href="/media-production">
          ← Social media production
        </Link>
        {heroes[slug]}
      </section>
      <section className="creativeBody">
        <Showcase items={items} heading={c.portfolioTitle} />
        {!["content-creation", "social-media-handling", "rebranding"].includes(
          slug,
        ) && example}
        <div className="productionNotes">
          {questions.map(([q, a], i) => (
            <details key={i} open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
        <NextStep slug={slug}/>
        <FilmLinks />
        <Regional service={slug}/><Routes />
      </section>
    </div>
  );
}
