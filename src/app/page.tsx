import PublicSite from "@/components/PublicSite";
import { site } from "@/lib/site";
export const dynamic = "force-dynamic";
export async function generateMetadata() {
  const d = await site();
  const title = d.seoTitle;
  const url = "/";
  const description = d.seoDescription;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: ["/brand.jpg"] },
    twitter: { title, description, images: ["/brand.jpg"] },
  };
}
export default function Page() {
  return <PublicSite page="home" />;
}
