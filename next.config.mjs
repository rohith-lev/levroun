import {readFileSync} from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
const {cities,old}=JSON.parse(readFileSync(new URL("./src/data/legacy.json",import.meta.url),"utf8"));
const oldDestinations = {
  "web-development":"/services/web-development", "uiux-design":"/services/web-development", "app-development":"/services/app-development", "ai-solutions":"/services/ai-solutions", "erp-solutions":"/services/erp-solutions","digital-branding":"/media-production/rebranding","saas-development":"/services/erp-solutions"
};
/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  turbopack: { root: dirname(fileURLToPath(import.meta.url)) },
  async redirects() {
    return [{ source: "/products/:path*", destination: "/services", permanent: true }, ...old.map(slug=>({source:"/services/"+slug+"/:area("+cities.join("|")+")",destination:oldDestinations[slug]||"/services",permanent:true}))];
  },
  async headers() {
    const privateHeaders = [
      { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
      { key: "Cache-Control", value: "private, no-store, max-age=0" }
    ];
    return [
      { source: "/:path*", headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'" }
      ] },
      { source: "/admin/:path*", headers: privateHeaders },
      { source: "/api/admin/:path*", headers: privateHeaders },
      { source: "/api/pip/:path*", headers: privateHeaders },
      { source: "/api/contact", headers: privateHeaders },
      { source: "/stories/:path*", headers: [{key:"Cache-Control",value:"public, max-age=86400, stale-while-revalidate=604800"}] }
    ];
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
