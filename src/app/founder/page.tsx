import PublicSite from "@/components/PublicSite";

export const dynamic = "force-dynamic";
export async function generateMetadata() {

  const title = "Founder and CEO";
  const url = "/founder";
  const description = "Meet the founder of Levroun India and explore the company’s approach to business software, AI strategy and social media production in Erode.";
  return {
    title: title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: ["/brand.jpg"] },
    twitter: { title, description, images: ["/brand.jpg"] },
  };
}
export default function Page() {
  return <PublicSite page="founder" />;
}
