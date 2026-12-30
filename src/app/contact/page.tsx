import PublicSite from "@/components/PublicSite";

export const dynamic = "force-dynamic";
export async function generateMetadata() {

  const title = "Contact our Erode team";
  const url = "/contact";
  const description = "Contact Levroun India in Erode, Tamil Nadu, by email, phone or project brief to discuss custom software, websites or social media production.";
  return {
    title: title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: ["/brand.jpg"] },
    twitter: { title, description, images: ["/brand.jpg"] },
  };
}
export default function Page() {
  return <PublicSite page="contact" />;
}
