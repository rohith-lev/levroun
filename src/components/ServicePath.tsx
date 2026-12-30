import { site } from "@/lib/site";
import { pageCopy } from "@/lib/pages";
import { SearchInfo } from "./SearchInfo";
import { whatsappLink } from "@/lib/whatsapp";
import css from "./servicePath.module.css";

const paths = {
  "billing-systems": "/services/billing-systems",
  ecommerce: "/services/ecommerce",
  "digital-marketing": "/media-production/digital-marketing",
};
type Slug = keyof typeof paths;
export async function serviceMetadata(slug: Slug) {
  const { title, intro: description } = pageCopy(await site(), slug);
  const url = paths[slug];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url },
  };
}
const links = {
  counter: ["See all seven billing screens", "/work/retail-pos"],
  hardware: ["Plan billing software and hardware", paths["billing-systems"]],
  store: ["Build an online store", paths.ecommerce],
  website: ["Improve a business website", "/services/web-development"],
  ads: ["Plan a paid campaign", paths["digital-marketing"]],
  shoot: ["Plan a product shoot", "/media-production/reels-and-post-shooting"],
  brand: ["Design logos and posters", "/media-production/rebranding"],
  content: [
    "Create content for your channels",
    "/media-production/content-creation",
  ],
  social: ["Manage social pages", "/media-production/social-media-handling"],
  film: ["Show how it works on video", "/media-production/video-production"],
};
const next: Record<string, [string, keyof typeof links, keyof typeof links]> = {
  "billing-systems": ["Selling in more than one place?", "counter", "store"],
  ecommerce: ["What will shoppers see first?", "shoot", "ads"],
  "digital-marketing": ["Where should the ad take people?", "store", "website"],
  "web-development": ["Need visitors to do more than read?", "store", "ads"],
  "erp-solutions": ["Where does each order begin?", "hardware", "store"],
  rebranding: ["Ready to put your new identity to work?", "website", "content"],
  "reels-and-post-shooting": [
    "Put those product photos to work",
    "store",
    "ads",
  ],
  "social-media-handling": ["Give your next campaign a focus", "ads", "shoot"],
  "content-creation": [
    "How will customers find your content?",
    "social",
    "ads",
  ],
  "video-production": ["What else do you need for launch?", "shoot", "brand"],
  "podcast-hosting": ["Keep the conversation going", "content", "social"],
};
export function NextStep({ slug }: { slug: string }) {
  const [prompt, ...options] = next[slug] ?? [
    "What would you like to improve next?",
    "hardware",
    "ads",
  ];
  return (
    <aside className={css.next}>
      <strong>{prompt}</strong>
      {options.map((k) => (
        <a href={links[k][1]} key={k}>
          {links[k][0]} ↗
        </a>
      ))}
    </aside>
  );
}
export function ServiceFinder() {
  const options = [
    [
      "Queues at checkout?",
      "Compare billing software and hardware",
      "hardware",
    ],
    ["Orders buried in messages?", "Move sales to an online store", "store"],
    [
      "Visitors leave without calling?",
      "Improve your business website",
      "website",
    ],
    ["Customers want a closer look?", "Plan product photos and video", "shoot"],
    [
      "Getting likes but few leads?",
      "Review your digital marketing and ads",
      "ads",
    ],
    ["Outgrown your current look?", "Refresh your logo and posters", "brand"],
  ] as const;
  return (
    <nav className={css.finder} aria-label="Find a service by business need">
      {options.map(([q, a, k]) => (
        <a key={k} href={links[k][1]}>
          <strong>{q}</strong>
          <span>{a} ↗</span>
        </a>
      ))}
    </nav>
  );
}
export default async function ServicePath({ slug }: { slug: Slug }) {
  const c = pageCopy(await site(), slug),
    social = slug === "digital-marketing";
  const quote = "/quote?scope=" + slug;
  return (
    <div className={css.page}>
      <SearchInfo
        path={paths[slug]}
        title={c.title}
        summary={c.intro}
        questions={[[c.question, c.answer]]}
        service
      />
      <header>
        <a href={social ? "/media-production" : "/services"}>
          ← {social ? "Social media production" : "IT services"}
        </a>
        <h1>
          {c.heading} <em>{c.accent}</em>
        </h1>
        <p>{c.intro}</p>
        <div className={css.actions}>
          <a href={quote}>{c.cta} ↗</a>
          {slug === "billing-systems" ? (
            <a href="/work/retail-pos">Explore all seven screens →</a>
          ) : (
            <a href="#steps">See how it works ↓</a>
          )}
        </div>
      </header>
      <div id="steps" className={css.steps}>
        {[1, 2, 3].map((i) => (
          <details key={i} open={i === 1}>
            <summary>
              <span>0{i}</span>
              {c["step" + i]}
            </summary>
            <p>{c["detail" + i]}</p>
          </details>
        ))}
      </div>
      <section>
        <h2>{c.question}</h2>
        <p>{c.answer}</p>
        <NextStep slug={slug} />
      </section>
      <section>
        <h2>Tell us about your project</h2>
        <p>{c.brief}</p>
        <div className={css.actions}>
          <a href={quote}>Get a quote ↗</a>
          <a href={whatsappLink([slug.replaceAll("-", " ")])}>
            Chat on WhatsApp ↗
          </a>
        </div>
      </section>
    </div>
  );
}
