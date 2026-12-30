import {ServiceFinder} from "./ServicePath";
import {creative} from "@/lib/creative";
import {businessReviews} from "@/lib/businessReviews";
import GoogleFeedback from "./GoogleFeedback";
import SiteImage from "@/components/SiteImage";
import Link from "next/link";
import {AskPip} from "./OverlaySpace";
import { pageCopy, stepRows } from "@/lib/pages";
import Destination, { leadership } from "./Destination";
import { Json, Routes, SearchInfo } from "./SearchInfo";
import { origin } from "@/lib/discovery";
import ServiceFlight from "./ServiceFlight";
import { Currents } from "./StudioArt";
import { guides } from "@/lib/guides";
import { site, google } from "@/lib/site";
import { rows } from "@/lib/content";
import { HeroStory } from "./HeroArt";
import { Portfolio, Brief, Industries } from "./Experience";

import Testimonial from "@/lib/models/Testimonial";
import connectDB from "@/lib/mongodb";
async function Reviews({ place }: { place: string }) {
  const snapshot=await businessReviews();
  const p = snapshot?null:await google(place);
  const quotes = process.env.MONGODB_URI
    ? await connectDB()
        .then((conn) => conn ?
          Testimonial.find({ isVisible: true })
            .sort({ order: 1 })
            .limit(12)
            .lean() : [],
        )
        .catch(() => [])
    : [];
  return (
    <>
      {quotes.length>0&&<div className="quotes">
        {quotes.map((q) => (
          <blockquote key={String(q._id)}>
            {q.story}
            <cite>
              {q.name} · {q.company || q.role}
            </cite>
          </blockquote>
        ))}
      </div>}
      {snapshot ? <GoogleFeedback snapshot={snapshot} /> : p?.reviews?.length ? (
        <div className="maps">
          <a href={p.googleMapsUri}>
            Google Maps · {p.displayName.text} · {p.rating}/5 (
            {p.userRatingCount} ratings) ↗
          </a>
          <p>Reviews by relevance</p>
          <div className="quotes">
            {p.reviews.map((r) => (
              <blockquote key={r.name}>
                <a href={r.authorAttribution.uri}>
                  {r.authorAttribution.photoUri && (
                    <SiteImage alt="" src={r.authorAttribution.photoUri} width={36} />
                  )}
                  {r.authorAttribution.displayName}
                </a>
                <p>
                  {r.rating}/5 · {r.relativePublishTimeDescription}
                </p>
                {r.text?.text}
                <cite>
                  <a href={r.googleMapsUri || p.googleMapsUri}>Google Maps ↗</a>
                </cite>
              </blockquote>
            ))}
          </div>
          {p.attributions?.map((a) => (
            <a key={a.provider} href={a.providerUri}>
              {a.provider}
            </a>
          ))}
        </div>
      ) : (
        <GoogleFeedback />
      )}
    </>
  );
}
export default async function PublicSite({
  page,
  scope,
}: {
  page: string;
  scope?: string;
}) {
  const d = await site();
  const copy = pageCopy(d, "home");
  const entity = (
    <Json
      data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": origin + "/#company",
        email: d.email,
        telephone: d.phone,
        founder: leadership(d).map(([name, , , , , id]) => ({
          "@type": "Person",
          "@id": origin + "/founder#" + id,
          name,
        })),
      }}
    />
  );
  if (page !== "home")
    return (
      <>
        {entity}
        <Destination
          page={page}
          d={d}
          scope={scope}
          reviews={<Reviews place={d.placeId} />}
        />
      </>
    );
  const list = (s: string) =>
    rows(s).map(([h, p], index) => (
      <details key={h}>
        <summary>{h}</summary>
        <p>{p}</p>
        {s===d.production && creative[index] && <a href={"/media-production/"+creative[index].slug}>Explore {h.toLowerCase()} ↗</a>}
      </details>
    ));
  return (
    <div className="li daylight">
      {entity}
      <SearchInfo
        path="/"
        title={d.seoTitle}
        summary={d.seoDescription}
        questions={rows(d.questions).filter((r) => r[0] && r[1])}
      />{" "}
      <section className="hero">
        <Currents />
        <HeroStory headline={d.headline} accent={d.accent} intro={d.intro} copy={copy} />
        <a className="scrollCue" href="#services">
          <span /> {copy["Link 3"]}{" "}
        </a>
      </section>
      <section id="services">
        <ServiceFlight
          copy={copy}
          tech={rows(d.technology)}
          media={rows(d.production)}
        />
        <ServiceFinder />
        <details className="directory">
          <summary>All services and guides</summary>
          <div className="columns">
            <article>
              <h3>{copy["Subheading 1"]}</h3>
              <p>{copy["Paragraph 1"]} </p>
              {rows(d.technology).map(([h, p, slug]) => (
                <details key={h}>
                  <summary>{h}</summary>
                  <p>{p}</p>
                  {(guides.some((g) => g.slug === slug)||["billing-systems","ecommerce"].includes(slug)) && (
                    <a href={"/services/" + slug}>{copy["Link 4"]}</a>
                  )}
                </details>
              ))}
              <a href="/tech-stack">{copy["Link 5"]}</a>
            </article>
            <article>
              <h3>{copy["Subheading 2"]}</h3>
              <p>{copy["Paragraph 2"]} </p>
              {list(d.production)}
              <Link prefetch={false} href="/media-production/digital-marketing">Digital marketing & paid ads ↗</Link>

              <Link prefetch={false} href="/media-production">{copy["Link 6"]}</Link>
            </article>
          </div>
          <Routes />
        </details>
      </section>
      <section id="process">
        <div className="stepStage">
          <Currents />
          <small>{copy["Label 3"]}</small>
          <h2>{copy["Heading 2"]}</h2>
          <Portfolio steps={stepRows(copy)} />
          <a className="skipSteps" href="#industries">
            Skip steps ↓
          </a>
        </div>
      </section>
      <section id="industries" className="examples">
        <div className="stepStage">
          <div className="industryLane" aria-hidden="true" />
          <a className="skipSteps" href="#company">
            Skip industries ↓
          </a>
          <small>{copy["Label 4"]}</small>
          <h2>{copy["Heading 3"]}</h2>
          <div className="industryIntro">{copy["Text 1"]} </div>
          <Industries items={rows(d.examples)} />
        </div>
      </section>
      <section id="company">
        <div className="profile">
          <figure>
            <a href="/founder">
              <SiteImage src={d.portrait} alt={d.founder} loading="lazy" decoding="async" />
            </a>
            <figcaption>{copy["Text 2"]}</figcaption>
          </figure>
          <div>
            <small>{copy["Label 5"]}</small>
            <h2>{d.founder}</h2>
            <p>{d.biography}</p>
            <p>{d.company}</p>
            <div className="actions">
              <a href="/founder">{copy["Link 7"]}</a>
              <a href="/about">{copy["Link 8"]}</a>
            </div>
          </div>
        </div>
      </section>
      <section className="pale voices" id="references">
        <small>{copy["Label 6"]}</small>
        <h2>{copy["Heading 4"]}</h2>
        <Reviews place={d.placeId} />
      </section>
      <section className="guide" id="questions">
        <div>
          <small>{copy["Label 7"]}</small>
          <h2>{copy["Heading 5"]}</h2>
          <div className="helpPair"><a href="/contact">{copy["Link 9"]}</a><AskPip/></div>
        </div>
        <div>{list(d.questions)}</div>
      </section>
      <section className="dark" id="contact">
        <Currents />
        <small>{copy["Label 8"]}</small>
        <h2>{copy["Heading 6"]}</h2>
        <div className="columns">
          <div>
            <h3>{copy["Subheading 3"]}</h3>
            <p>{copy["Paragraph 3"]} </p>
            <p>
              <a href={"mailto:" + d.email}>{d.email}</a>
              <br />
              <a href={"tel:" + d.phone.replace(/ /g, "")}>{d.phone}</a>
            </p>
          </div>
          <Brief email={d.email} />
        </div>
      </section>
    </div>
  );
}
