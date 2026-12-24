import { areas, formats, origin } from "@/lib/discovery";
import { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    ...areas.map((a) => "areas/" + a.slug),
    ...formats.map((f) => "media-production/" + f.slug),
    "services",
    "media-production",
    "work",

    "about",
    "founder",
    "reviews",
    "insights",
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
