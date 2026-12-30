import Link from "next/link";
import CreativePage from "@/components/CreativePage";
import {creative} from "@/lib/creative";
import { pageCopy } from "@/lib/pages";
import { site } from "@/lib/site";
export const dynamic = "force-dynamic";
import { GuideVisual } from "@/components/GuideVisual";
import { formats, meta } from "@/lib/discovery";
import { notFound } from "next/navigation";
import { Routes, SearchInfo, FilmLinks } from "@/components/SearchInfo";
type Props = { params: Promise<{ format: string }> };

async function details({ params: route }: Props) {
  const params = await route;
  const f = formats.find((a) => a.slug === params.format);
  if (!f) notFound();
  const copy = pageCopy(await site(), f.slug);
  return {
    ...f,
    ...copy,
    title: copy.title,
    copy,
    path: "/media-production/" + f.slug,
  };
}
export async function generateMetadata(p: Props) {
  const f = await details(p);
  return meta(f.title, f.intro, f.path);
}
export default async function Page(p: Props) {
  const f = await details(p);
  const questions = [
    [f.question, f.answer],
    [f.copy.heading1, f.budget],
    [f.copy.heading2, f.brief],
  ];
  if(creative.some(x=>x.slug===f.slug))return <CreativePage slug={f.slug} c={f.copy} questions={questions}/>;return (
    <div className="li">
      <section className={"searchGuide " + f.slug}>
        <SearchInfo
          path={f.path}
          title={f.title}
          summary={f.intro}
          questions={questions}
          service
        />
        <small>
          <Link prefetch={false} href="/media-production">Social media production</Link>　 /　 Creative guide
        </small>
        <h1>{f.title}</h1>
        <GuideVisual copy={f.copy} />
        <p>{f.intro}</p>
        {questions.map(([q, a]) => (
          <div key={q}>
            <h2>{q}</h2>
            <p>{a}</p>
          </div>
        ))}
        <a className="cta" href={"/quote?scope="+(creative.some(x=>x.slug===f.slug)?f.slug:"film")}>
          {f.copy.callToAction}
        </a>
        <FilmLinks />
        <Routes />
      </section>
    </div>
  );
}
