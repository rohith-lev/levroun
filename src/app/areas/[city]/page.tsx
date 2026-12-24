import Link from "next/link";
import {Regional,Cases} from "@/components/Regional";
import { pageCopy } from "@/lib/pages";
import { site } from "@/lib/site";
export const dynamic = "force-dynamic";
import { AreaCase } from "@/components/GuideVisual";
import { areas, formats, meta } from "@/lib/discovery";
import { notFound } from "next/navigation";
import { Routes, SearchInfo } from "@/components/SearchInfo";
import { SERVICES } from "@/data/seo-data";
type Props = { params: Promise<{ city: string }> };

async function details({ params: route }: Props) {
  const params = await route;
  const a = areas.find((c) => c.slug === params.city);
  if (!a) notFound();
  const copy = pageCopy(await site(), a.slug);
  return {
    ...a,
    ...copy,
    title: copy.title,
    copy,
    path: "/areas/" + a.slug,
  };
}
export async function generateMetadata(p: Props) {
  const a = await details(p);
  return meta(a.title, a.intro, a.path);
}
export default async function Page(p: Props) {
  const a = await details(p);
  return (
    <div className="li">
      <section className={"searchGuide " + a.slug}>
        <SearchInfo
          title={a.title}
          path={a.path}
          summary={a.intro}
          city={a.city}
          service
          questions={[[a.question,a.answer],[a.copy.heading1,a.film],[a.copy.heading2,a.metric],[a.copy.heading3,a.brief]]}
        />
        <small>
          <Link prefetch={false} href="/services">Services</Link>　 /　 Tamil Nadu
        </small>
        <h1>{a.title}</h1>
        <p>{a.intro}</p><p lang="ta">{a.copy.tamil}</p>
        <small>Illustrative project · {a.focus}</small>
        <AreaCase copy={a.copy} />
        <h2>{a.question}</h2>
        <p>{a.answer}</p>
        <a href={"/services/" + a.link}>
          {SERVICES.find((s) => s.slug === a.link)?.name} guide ↗
        </a>
        <h2>{a.copy.heading1}</h2>
        <p>{a.film}</p>
        <a href={"/media-production/" + a.format}>
          {formats.find((f) => f.slug === a.format)?.name} ↗
        </a>
        <h2>{a.copy.heading2}</h2>
        <p>{a.metric}</p>
        <h2>{a.copy.heading3}</h2>
        <p>{a.brief}</p>
        <a className="cta" href={"/quote?city="+a.slug}>
          {a.copy.callToAction}
        </a>
        <Cases city={a.slug}/><Regional city={a.slug}/><Routes />
      </section>
    </div>
  );
}
