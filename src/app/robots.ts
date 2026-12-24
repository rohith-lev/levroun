import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/","/api/media/"],
        disallow: ["/api/", "/admin/"],
      },
    ],
    sitemap: "https://www.levroun.com/sitemap.xml",
  };
}
