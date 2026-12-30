import { origin, areas, formats } from "@/lib/discovery";
export function Json({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export function SearchInfo({
  path,
  title,
  summary,
  questions = [],
  service = false,
  city,
}: {
  path: string;
  title: string;
  summary: string;
  questions?: string[][];
  service?: boolean;
  city?: string;
}) {
  const url = origin + path;
  const trail = [
    ["Home", "/"],
    ...(path.startsWith("/services/")
      ? [["Services", "/services"]]
      : path.startsWith("/media-production/")
        ? [["Social media production", "/media-production"]]
        : []),
    [title, path],
  ];
  return (
    <Json
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": url + "#page",
            url,
            name: title,
            description: summary,
            isPartOf: { "@id": origin + "/#site" },
            about: { "@id": service ? url + "#service" : origin + "/#company" },
          },
          ...(path === "/"
            ? []
            : [
                {
                  "@type": "BreadcrumbList",
                  itemListElement: trail.map(([name, slug], i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    name,
                    item: origin + slug,
                  })),
                },
              ]),
          ...(service
            ? [
                {
                  "@type": "Service",
                  "@id": url + "#service",
                  url,
                  name: title,
                  description: summary,
                  provider: { "@id": origin + "/#company" },
                  areaServed: (city ? [city] : areas.map((a) => a.city)).map(
                    (name) => ({ "@type": "City", name }),
                  ),
                },
              ]
            : []),
          ...(questions.length
            ? [
                {
                  "@type": "FAQPage",
                  "@id": url + "#questions",
                  mainEntity: questions.map(([name, text]) => ({
                    "@type": "Question",
                    name,
                    acceptedAnswer: { "@type": "Answer", text },
                  })),
                },
              ]
            : []),
        ],
      }}
    />
  );
}
export function Routes() {
  return (
    <nav aria-label="Regional guides" className="areaLinks">
      <b>Based in Erode · Serving Tamil Nadu</b>
      {areas.map((a) => (
        <a key={a.slug} href={"/areas/" + a.slug}>
          {a.city} services ↗
        </a>
      ))}
    </nav>
  );
}
export function FilmLinks() {
  return (
    <nav className="filmLinks" aria-label="Creative services and film guides">
      {formats.map((f) => (
        <a key={f.slug} href={"/media-production/" + f.slug}>
          {f.name} ↗
        </a>
      ))}
    </nav>
  );
}
