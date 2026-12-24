import PublicSite from "@/components/PublicSite";

export const dynamic = "force-dynamic";
export async function generateMetadata() {
  const title = "IT services and film production in Erode";
  const url = "/services";
  const description =
    "Compare web development, mobile apps, ERP, automation and video services from Levroun India in Erode. Explore project briefs and request an estimate.";
  return {
    title: title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: ["/brand.jpg"] },
    twitter: { title, description, images: ["/brand.jpg"] },
  };
}
export default function Page() {
  return <PublicSite page="services" />;
}
