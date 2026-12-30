import PublicSite from "@/components/PublicSite";

export const dynamic = "force-dynamic";
export async function generateMetadata() {
  const title = "Social media production & digital marketing in Erode";
  const url = "/media-production";
  const description = "Plan product photography, videography, reels, content creation, paid ads and social media management. Explore logo design, posters and rebranding.";
  return {
    title: title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: ["/brand.jpg"] },
    twitter: { title, description, images: ["/brand.jpg"] },
  };
}
export default function Page() {
  return <PublicSite page="media-production" />;
}
