import PublicSite from "@/components/PublicSite";

export const dynamic = "force-dynamic";
export async function generateMetadata() {
  const title = "IT services in Erode | Billing, e-commerce & websites";
  const url = "/services";
  const description = "Explore POS billing software, hardware setup, e-commerce stores, business websites and custom software in Erode, Coimbatore and Salem.";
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
