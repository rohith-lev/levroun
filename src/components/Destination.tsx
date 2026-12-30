import { PlannerList } from "./PlannerList";
import Link from "next/link";
import { Cases } from "@/components/Regional";
import AboutPromo from "./AboutPromo";
import { creative } from "@/lib/creative";
import { pageCopy, stepRows } from "@/lib/pages";
import { Photo, FieldNote } from "./Photo";
import { type ReactNode } from "react";
import { type Content, defaults, rows } from "@/lib/content";
import { origin, formats } from "@/lib/discovery";
import { guides } from "@/lib/guides";
import { Json, Routes, SearchInfo } from "./SearchInfo";
import { Brief } from "./Experience";
import { Meet, Answers, ProjectPath, Checklist } from "./Meet";
import { whatsappLink } from "@/lib/whatsapp";
import {
  ArrowUpRight,
  Phone,
  Mail,
  MessageCircle,
  CodeXml,
  Boxes,
  Smartphone,
  Workflow,
} from "lucide-react";

const rank = (name: string) =>
  /logu|prasa/i.test(name)
    ? 0
    : /chitra/i.test(name)
      ? 1
      : /sarvesh/i.test(name)
        ? 2
        : 3;
export function leadership(d: Content) {
  const base = rows(defaults.team);
  return [
    [
      d.founder,
      "Founder & CEO",
      d.portrait,
      d.biography,
      rows(d.founderFocus)
        .map((r) => r[0])
        .join(","),
      "person",
    ],
    ...rows(d.team)
      .map(([name, role, img, bio, focus], i) => {
        const fallback = base.find((r) => r[0] === name);
        return [
          name,
          role,
          img,
          bio || fallback?.[3] || role + " at Levroun India.",
          focus || fallback?.[4] || role,
          "cofounder-" + (i + 1),
        ];
      })
      .sort((a, b) => rank(a[0]) - rank(b[0])),
  ];
}
export default function Destination({
  page,
  d,
  reviews,
  scope,
}: {
  page: string;
  d: Content;
  reviews: ReactNode;
  scope?: string;
}) {
  const members = leadership(d);
  const copy = pageCopy(d, page);
  const phone = d.phone.replace(/[^+0-9]/g, "");
  const tech = rows(d.technology);
  const film = rows(d.production);
  const names: Record<string, string> = {
    founder: "Founder and co-founders",
    about: "About Levroun India",
    services: "Software development and IT services",
    work: "Project process",
    insights: "Project planning library",
    "media-production": "Social media production and digital marketing",
    contact: "Contact Levroun India",
    quote: "Project estimate",
    reviews: "Client reviews",
    privacy: "Privacy policy",
    terms: "Website terms",
  };
  return (
    <div className={"li destination page-" + page}>
      <SearchInfo
        path={"/" + page}
        title={names[page]}
        summary={
          page === "founder"
            ? d.biography
            : page === "about"
              ? d.company
              : names[page] + " · Levroun India, Erode"
        }
        questions={page === "insights" ? rows(d.questions) : []}
        service={page === "services" || page === "media-production"}
      />
      {page === "founder" && (
        <>
          <Json
            data={{
              "@context": "https://schema.org",
              "@graph": members.map(([name, role, img, bio, , id]) => ({
                "@type": "Person",
                "@id": origin + "/founder#" + id,
                name,
                jobTitle: role,
                description: bio,
                image: new URL(img, origin).href,
                worksFor: { "@id": origin + "/#company" },
              })),
            }}
          />
          <section className="castRoom">
            <small>{copy["Label 1"]}</small>
            <h1>
              {copy["Title 1"]} <em>{copy["Accent 1"]}</em>
            </h1>
          </section>
          <section id="leaders">
            <div className="leaderStage">
              <div className="industryLane" aria-hidden="true" />
              <Meet members={members} />
              <a className="skipLeaders" href="#focus">
                Skip profiles ↓
              </a>
            </div>
          </section>
          <section className="founderNotes" id="focus">
            <div>
              <CompanyRegistration gstin={d.gstin} />
              <small>{copy["Label 2"]}</small>
              <h2>
                {d.founder}
                {copy["Heading 1"]}
              </h2>
              <a href="/about">{copy["Link 1"]}</a>
            </div>
            <div>
              {rows(d.founderFocus).map(([title, description], i) => (
                <details key={title} open={i === 0}>
                  <summary>{title}</summary>
                  <p>{description}</p>
                </details>
              ))}
            </div>
          </section>
          <section className="partnerList">
            <small>{copy["Label 3"]}</small>
            <h2>{copy["Heading 2"]}</h2>
            {members.slice(1).map(([name, role, , bio, , id]) => (
              <a key={name} href={"#" + id}>
                <span className="roleSeal">{role.split("&").pop()}</span>
                <div>
                  <b>{name}</b>
                  <small>{role}</small>
                </div>
                <p>{bio}</p>
                <ArrowUpRight />
              </a>
            ))}
          </section>
        </>
      )}
      {page === "about" && (
        <>
          <section className="companyMap">
            <small>{copy["Label 1"]}</small>
            <h1>
              {copy["Title 1"]} <br />
              <em>{copy["Accent 1"]}</em>
            </h1>
            <p>{d.company}</p>
            <CompanyRegistration gstin={d.gstin} />
            <a className="watchStory" href="#story">
              Play our story
            </a>
            <a href="/founder">{copy["Link 1"]}</a>
          </section>
          <AboutPromo copy={copy} members={members} />
          <section className="teamWall">
            <FieldNote
              copy={copy}
              slot="Sketch"
              title={copy["Example heading"]}
            >
              <p>{copy["Paragraph 1"]} </p>
              <p>{copy["Paragraph 2"]} </p>
            </FieldNote>
          </section>
          <section className="aboutApproach">
            <small>Working with Levroun</small>
            <h2>{copy.approach}</h2>
            <div className="principles">
              {[0, 1, 2].map((i) => (
                <article key={i}>
                  <small>0{i + 1}</small>
                  <h3>{copy["Principle " + i]}</h3>
                  <p>{copy["Detail " + i]}</p>
                </article>
              ))}
            </div>
            <a className="cta" href="/quote">
              Tell us about your project ↗
            </a>
            <Routes />
          </section>
        </>
      )}
      {page === "services" && (
        <>
          <section className="capabilities">
            <small>{copy["Label 1"]}</small>
            <h1>
              {copy["Title 1"]} <em>{copy["Accent 1"]}</em>
            </h1>
            <p>{copy["Paragraph 1"]} </p>
            <aside className="campaignBridge"><strong>See a sale from scan to receipt</strong><p>Step through seven screens covering checkout, stock, returns and end-of-day reports.</p><Link prefetch={false} href="/work/retail-pos">Open the billing walkthrough ↗</Link></aside>
            <Photo copy={copy} slot="Code" />
            {tech.map(([title, desc, slug], i) => {
              const Icon = [CodeXml, Boxes, Smartphone, Workflow][i] || CodeXml;
              return (
                <a
                  className="capRow"
                  key={title}
                  href={
                    guides.some((g) => g.slug === slug) || ["billing-systems","ecommerce"].includes(slug)
                      ? "/services/" + slug
                      : "/quote"
                  }
                >
                  <Icon size={36} />
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <ArrowUpRight />
                </a>
              );
            })}
          </section>
          <section className="crossLink">
            <FieldNote copy={copy} slot="Data" title={copy["Example heading"]}>
              <p>{copy["Paragraph 2"]} </p>
              <p>{copy["Paragraph 3"]} </p>
            </FieldNote>
            <small>{copy["Label 2"]}</small>
            <h2>{copy["Heading 1"]}</h2>
            <p>{copy["Paragraph 4"]} </p>
            <Link prefetch={false} className="cta" href="/media-production/reels-and-post-shooting">
              {copy["Link 1"]}{" "}
            </Link>
            <Routes />
          </section>
        </>
      )}
      {page === "media-production" && (
        <>
          <section className="filmDesk">
            <small>{copy["Label 1"]}</small>
            <h1>
              {copy["Title 1"]} <em>{copy["Accent 1"]}</em>
            </h1>
            <p>{copy["Paragraph 1"]} </p>
            <aside className="campaignBridge"><strong>Posting regularly but still waiting for enquiries?</strong><p>Follow the customer from the ad to your store or contact form. We plan audiences, creative, spend and tracking together.</p><Link prefetch={false} href="/media-production/digital-marketing">Explore digital marketing & paid ads ↗</Link></aside>
            <div className="filmFrames">
              {creative.map((f, i) => {
                return (
                  <article key={f.slug}>
                    <small>
                      {copy["Label 2"]}
                      {i + 1}
                    </small>
                    <Photo copy={copy} slot={"Scene" + (i + 1)} />
                    <h3>{film[i]?.[0] || f.name}</h3>
                    <p>{film[i]?.[1] || formats[i].intro}</p>
                    <a href={"/media-production/" + f.slug}>
                      <b>{copy["Text 1"]}</b>
                    </a>
                  </article>
                );
              })}
            </div>
          </section>
          <nav className="filmLinks" aria-label="More film guides">
            {formats.slice(creative.length).map((f) => (
              <a key={f.slug} href={"/media-production/" + f.slug}>
                {f.name} ↗
              </a>
            ))}
          </nav>
          <section className="shotPrep">
            <div>
              <small>{copy["Label 3"]}</small>
              <h2>{copy["Heading 1"]}</h2>
              <p>{copy["Paragraph 2"]} </p>
              <p>{copy["Paragraph 3"]} </p>
              <a href="/quote?scope=film">{copy["Link 1"]}</a>
            </div>
            <Checklist
              items={[0, 1, 2, 3, 4].map((i) => copy["Checklist " + i])}
            />
          </section>
        </>
      )}
      {page === "work" && (
        <>
          <section className="workflow">
            <small>{copy["Label 1"]}</small>
            <h1>
              {copy["Title 1"]} <em>{copy["Accent 1"]}</em>
            </h1>
            <p>{copy["Paragraph 1"]} </p>
            <Link className="retailSpotlight" href="/work/retail-pos"><span>Retail POS Suite</span>Explore seven billing and inventory screens ↗</Link>
            <Cases />
            <ProjectPath stages={stepRows(copy)} />
            <FieldNote
              copy={copy}
              slot="Interface"
              title={copy["Example heading"]}
            >
              <p>{copy["Paragraph 2"]} </p>
              <p>{copy["Paragraph 3"]} </p>
            </FieldNote>
          </section>
          <section className="handover">
            <small>{copy["Label 2"]}</small>
            <h2>{copy["Heading 1"]}</h2>
            <p>{copy["Paragraph 4"]} </p>
            <a className="cta" href="/quote">
              {copy["Link 1"]}{" "}
            </a>
          </section>
        </>
      )}
      {page === "insights" && (
        <>
          <section className="reading">
            <small>{copy["Label 1"]}</small>
            <h1>
              {copy["Title 1"]} <em>{copy["Accent 1"]}</em>
            </h1>
            <PlannerList />
              <Answers items={rows(d.questions)} />
            <FieldNote copy={copy} slot="Notes" title={copy["Example heading"]}>
              <p>{copy["Paragraph 1"]} </p>
              <p>{copy["Paragraph 2"]} </p>
            </FieldNote>
          </section>
          <section className="notebook">
            <small>{copy["Label 2"]}</small>
            <h2>{copy["Heading 1"]}</h2>
            <div>
              {rows(d.examples).map(([title, text], i) => (
                <article key={title}>
                  <small>
                    {copy["Label 3"]}
                    {i + 1}
                  </small>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </section>
        </>
      )}

      {page === "reviews" && (
        <>
          <section className="references">
            <small>{copy["Label 1"]}</small>
            <h1>
              {copy["Title 1"]} <em>{copy["Accent 1"]}</em>
            </h1>
            {reviews}
          </section>
          <section className="referenceHelp">
            <h2>{copy["Heading 1"]}</h2>
            <ol>
              <li>{copy["Item 1"]}</li>
              <li>{copy["Item 2"]}</li>
              <li>{copy["Item 3"]}</li>
            </ol>
            <a href="/contact">{copy["Link 1"]}</a>
          </section>
        </>
      )}
      {page === "contact" && (
        <section className="talk">
          <div>
            <small>{copy["Label 1"]}</small>
            <h1>
              {copy["Title 1"]} <em>{copy["Accent 1"]}</em>
            </h1>
            <p>{copy["Paragraph 1"]} </p>
            <a className="contactLine" href={"tel:" + phone}>
              <Phone />
              {d.phone}
            </a>
            <a className="contactLine" href={"mailto:" + d.email}>
              <Mail />
              {d.email}
            </a>
            <a
              className="contactLine"
              href={whatsappLink([])}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle />
              {copy["Link 1"]}{" "}
            </a>
          </div>
          <aside>
            <Photo copy={copy} slot="Review" />
            <h2>{copy["Heading 1"]}</h2>
            <p>{copy["Paragraph 2"]} </p>
            <a className="cta" href="/quote">
              {copy["Link 2"]}{" "}
            </a>
          </aside>
        </section>
      )}
      {page === "quote" && (
        <section className="estimate">
          <div>
            <small>{copy["Label 1"]}</small>
            <h1>
              {copy["Title 1"]} <em>{copy["Accent 1"]}</em>
            </h1>
            <p>{copy["Paragraph 1"]} </p>
            <ol>
              <li>{copy["Item 1"]}</li>
              <li>{copy["Item 2"]}</li>
              <li>{copy["Item 3"]}</li>
            </ol>
            <Photo copy={copy} slot="Brief" />
            <a href="/contact">{copy["Link 1"]}</a>
          </div>
          <Brief email={d.email} scope={scope} />
        </section>
      )}
      {page === "privacy" && (
        <section className="privacySheet">
          <header>
            <small>{copy["Label 1"]}</small>
            <h1>{copy["Title 1"]}</h1>
            <a href={"mailto:" + d.email}>{d.email}</a>
          </header>
          <article>
            {d.privacy.split("\n").map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p>{copy["Paragraph 1"]} </p>
          </article>
        </section>
      )}
      {page === "terms" && (
        <section className="termsSheet">
          <small>{copy["Label 1"]}</small>
          <h1>{copy["Title 1"]}</h1>
          <h2>{copy["Heading 1"]}</h2>
          <p>{copy["Paragraph 1"]} </p>
          <h2>{copy["Heading 2"]}</h2>
          <p>{copy["Paragraph 2"]} </p>
          <a href="https://maps.google.com/help/terms_maps/">
            {copy["Link 1"]}{" "}
          </a>{" "}
          · <a href="https://policies.google.com/privacy">{copy["Link 2"]} </a>
        </section>
      )}
    </div>
  );
}

function CompanyRegistration({ gstin }: { gstin: string }) {
  return (
    <div className="companyRegistration">
      <strong>Levroun India Private Limited</strong>
      <span>CIN · U62099TZ2026PTC041097</span>
      {gstin && <span>GSTIN · {gstin}</span>}
    </div>
  );
}
