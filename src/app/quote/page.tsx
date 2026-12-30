import { creative } from "@/lib/creative";
import PublicSite from "@/components/PublicSite";

export const dynamic = "force-dynamic";
export async function generateMetadata() {
  const title = "Request a project quote";
  const url = "/quote";
  const description =
    "Request a billing, hardware, e-commerce, website, social media or branding estimate from Levroun India. Share your scope, budget and preferred launch date.";
  return {
    title: title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: ["/brand.jpg"] },
    twitter: { title, description, images: ["/brand.jpg"] },
  };
}
export default async function Page({
  searchParams: requestParams,
}: {
  searchParams: Promise<{ scope?: string; city?: string }>;
}) {
  const searchParams = await requestParams;
  return (
    <PublicSite
      page="quote"
      scope={
        new Map([
          ["billing-systems", "Billing systems & hardware"],
          ["ecommerce", "E-commerce store"],
          ["digital-marketing", "Digital marketing & paid ads"],
          ["web-development", "Website"],
          ["erp-solutions", "Business software"],
          ["app-development", "App"],
          ["ai-solutions", "AI & automation"],
        ]).get(searchParams.scope || "") ??
        (searchParams.scope === "film"
          ? "Social media production"
          : creative.find((f) => f.slug === searchParams.scope)?.name)
      }
    />
  );
}
