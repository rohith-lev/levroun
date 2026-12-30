import {ServiceFinder} from "./ServicePath";
import { PlannerList } from "./PlannerList";
﻿import { creative } from "@/lib/creative";
import { areas } from "@/lib/discovery";
import { pageCopy } from "@/lib/pages";
import { site } from "@/lib/site";
import { rows } from "@/lib/content";
const list = [
  { slug: "web-development", name: "Website design and development" },
  { slug: "erp-solutions", name: "Custom software and ERP" },
  { slug: "app-development", name: "Mobile app development" },
  { slug: "ai-solutions", name: "AI and automation" },
  ...creative,
];
export async function Regional({
  city,
  service,
}: {
  city?: string;
  service?: string;
}) {
  const d = await site();
  return (
    <>
    <div className="regional">
      <small>Project planning · Tamil Nadu</small>
      <h2>
        {city
          ? "Which service fits your business?"
          : "How could this work for your business?"}
      </h2>
      <p>
        Our team is based in Erode. These examples illustrate possible project
        scopes. For an on-site shoot, confirm the location, dates and travel
        requirements with us.
      </p>
      {city && <ServiceFinder/>}
      <div className="briefGrid">
        {areas
          .filter((a) => !city || city === a.slug)
          .map((a) => {
            const c = pageCopy(d, a.slug);
            return list.map(({ name, slug }, i) =>
              service && service !== slug ? null : (
                <article key={a.slug + slug}>
                  <small>{i < 4 ? "IT services" : "Social media production"}</small>
                  <h3>
                    <a
                      href={
                        city
                          ? (i < 4 ? "/services/" : "/media-production/") + slug
                          : "/areas/" + a.slug
                      }
                    >
                      {city ? name : a.city} ↗
                    </a>
                  </h3>
                  <p>{c["brief " + slug]}</p>
                  <a href={"/quote?city=" + a.slug + "&scope=" + slug}>
                    Discuss this brief →
                  </a>
                </article>
              ),
            );
          })}
      </div>
      <a href={"tel:" + d.phone.replace(/[^+0-9]/g, "")}>
        Call Levroun · {d.phone}
      </a>
    </div>
    <PlannerList city={city} service={service}/></>
  );
}
export async function Cases({ city }: { city?: string }) {
  const d = await site();
  const items = rows(d.approvedCases || "").filter(
    (r) =>
      r.length === 6 &&
      (!city || r[0].toLowerCase() === city) &&
      /^https:\/\//.test(r[5]),
  );
  if (!items.length) return null;
  return (
    <div className="regional">
      <h2>Client projects</h2>
      {items.map(([place, name, problem, role, result, url], i) => (
        <article key={i}>
          <small>{place}</small>
          <h3>{name}</h3>
          <p>{problem}</p>
          <p>
            <b>Our role</b> · {role}
          </p>
          <p>
            <b>Outcome</b> · {result}
          </p>
          <a href={url}>View supporting evidence ↗</a>
        </article>
      ))}
    </div>
  );
}
