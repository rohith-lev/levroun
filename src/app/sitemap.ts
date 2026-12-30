import { planners,plannerPath } from "@/lib/planners";
import { areas, formats, origin } from "@/lib/discovery";
import { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    ...areas.map((a) => "areas/" + a.slug),
    ...formats.map((f) => "media-production/" + f.slug),
    "services",
    "services/billing-systems",
    "services/ecommerce",
    "media-production/digital-marketing",
    "media-production",
    "work",
    "work/retail-pos",

    "about",
    "founder",
    "reviews",
    "insights",
    ...planners.map(p=>plannerPath(p.slug).slice(1)),
    "contact",
    "quote",
    "privacy",
    "terms",
    "tech-stack",
    "services/web-development",
    "services/erp-solutions",
    "services/app-development",
    "services/ai-solutions",
  ].map((path) => ({ url: origin + "/" + path }));
}
