import PublicSite from "@/components/PublicSite";

export const dynamic = "force-dynamic";
export async function generateMetadata() {
  const title = "Media production & creative services in Erode";
  const url = "/media-production";
  const description =
    "Explore content creation, media production, social media handling, reels and post shooting, podcast hosting and rebranding with Levroun India in Erode.";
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
