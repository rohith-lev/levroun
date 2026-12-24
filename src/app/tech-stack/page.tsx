import Link from "next/link";
import { site } from "@/lib/site";
import { pageCopy } from "@/lib/pages";
export const dynamic = "force-dynamic";
import { meta } from "@/lib/discovery";
export const metadata = meta(
  "Website technology stack",
  "Learn how Levroun India uses Next.js, TypeScript and server-rendered pages for its website and editing workflow.",
  "/tech-stack",
);
export default async function Page() {
  const copy = pageCopy(await site(), "tech-stack");
  return (
    <div className="li">
      <section className="searchGuide">
        <small>{copy["Label 1"]}</small>
        <h1>{copy["Title 2"]}</h1>
        <p>{copy["Paragraph 3"]}</p>
        <h2>{copy["Question 4"]}</h2>
        <p>{copy["Paragraph 5"]}</p>
        <h2>{copy["Question 6"]}</h2>
        <p>{copy["Paragraph 7"]}</p>
        <Link prefetch={false} href="/services/web-development">{copy["Link 8"]}</Link>
      </section>
    </div>
  );
}
