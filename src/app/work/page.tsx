import PublicSite from "@/components/PublicSite";

export const dynamic = "force-dynamic";
export async function generateMetadata() {

  const title = "Our process";
  const url = "/work";
  const description = "Follow a software or film project from discovery to launch. See what you can review at each stage and explore example industry briefs.";
  return {
    title: title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: ["/brand.jpg"] },
    twitter: { title, description, images: ["/brand.jpg"] },
  };
}
export default function Page() {
  return <PublicSite page="work" />;
}
