import PublicSite from "@/components/PublicSite";

export const dynamic = "force-dynamic";
export async function generateMetadata() {

  const title = "Software and film project planning guide";
  const url = "/insights";
  const description = "Explore practical examples for textile, education and retail teams. Learn what to prepare for a software estimate, film shoot or combined launch.";
  return {
    title: title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: ["/brand.jpg"] },
    twitter: { title, description, images: ["/brand.jpg"] },
  };
}
export default function Page() {
  return <PublicSite page="insights" />;
}
