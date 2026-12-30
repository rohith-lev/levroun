import {NextStep} from "@/components/ServicePath";
import Link from "next/link";
import {Regional} from "@/components/Regional";
import { pageCopy } from "@/lib/pages";
import { GuideVisual } from "@/components/GuideVisual";
import { notFound, permanentRedirect } from "next/navigation";
import { site } from "@/lib/site";
import { rows } from "@/lib/content";
import { SERVICES } from "@/data/seo-data";
import { guides } from "@/lib/guides";
import { meta } from "@/lib/discovery";
import { Routes, SearchInfo } from "@/components/SearchInfo";
export const dynamic = "force-dynamic";
type Props = { params: Promise<{ service: string }> };
const topics: Record<string, string[]> = {
  "web-development": [
    "Website development",
    "We build business websites, online stores and customer portals in Erode. Plan a redesign around the actions visitors need to complete on a phone.",
    "List your forms, payment steps, content that needs rewriting and integrations with stock or booking tools. Test a complete enquiry before migrating your domain.",
  ],
  "erp-solutions": [
    "Custom ERP software development",
    "Levroun India builds custom business software in Erode for order tracking, inventory and approvals. Start with a single workflow before migrating historical records.",
    "The main variables are the number of user roles, data quality and connections to existing systems. Reconcile totals against a sample month before switching.",
  ],
  "app-development": [
    "Mobile app development",
    "We plan and build mobile apps for Android and iOS from Erode. Test one complete task, such as a field visit or branch stock check, before expanding the app.",
    "Account for offline use, sign-in, notifications and device testing. A prototype can reveal whether a mobile website would cover the same task.",
  ],
  "ai-solutions": [
    "AI automation services",
    "We help Erode businesses evaluate and build automation for recurring tasks, with staff reviewing exceptions and approving sensitive actions.",
    "Separate predictable rules from decisions that require judgment. Budget for representative test cases, exception handling and monitoring after deployment.",
  ],
};
async function details({ params: route }: Props) {
  const params = await route;
  const g = guides.find((g) => g.slug === params.service);
  if (!g) {
    if (SERVICES.some((s) => s.slug === params.service))
      permanentRedirect("/services");
    notFound();
  }
  const copy = pageCopy(await site(), g.slug);
  return {
    ...g,

    ...copy,
    intro: copy.intro,
    scope: copy.scope,
    title: copy.title,
    copy,
    path: "/services/" + g.slug,
  };
}
export async function generateMetadata(p: Props) {
  const g = await details(p);
  return meta(g.title, g.intro, g.path);
}
export default async function Page(p: Props) {
  const g = await details(p),
    d = await site(),
    item = rows(d.technology).find((r) => r[2] === g.slug);
  const questions = [
    [g.question, g.answer],
    [g.copy.heading1, g.scope],
    [g.copy.heading2, g.brief],
  ];
  return (
    <div className="li">
      <section className={"searchGuide " + g.slug}>
        <SearchInfo
          path={g.path}
          title={g.title}
          summary={g.intro}
          service
          questions={questions}
        />
        <small>
          <Link prefetch={false} href="/services">IT services</Link>　 /　 Planning guide
        </small>
        <h1>{g.title}</h1>
        <GuideVisual copy={g.copy} />
        <p>{g.intro}</p>
        {item?.[1] && <p>{item[1]}</p>}
        {questions.map(([q, a]) => (
          <div key={q}>
            <h2>{q}</h2>
            <p>{a}</p>
          </div>
        ))}
        <a className="cta" href={"/quote?scope="+g.slug}>
          {g.copy.callToAction}
        </a>
        <nav className="filmLinks" aria-label="Related services">
          {guides
            .filter((x) => x.slug !== g.slug)
            .map((x) => (
              <a key={x.slug} href={"/services/" + x.slug}>
                {topics[x.slug][0]} ↗
              </a>
            ))}
        </nav>
        <NextStep slug={g.slug}/>
        <Regional service={g.slug}/><Routes />
      </section>
    </div>
  );
}
