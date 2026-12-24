import PublicSite from "@/components/PublicSite";

export const dynamic = "force-dynamic";
export async function generateMetadata() {

  const title = "Client reviews";
  const url = "/reviews";
  const description = "Read available feedback on Levroun India or ask the Erode team for a client reference relevant to your software or film project.";
  return {
    title: title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: ["/brand.jpg"] },
    twitter: { title, description, images: ["/brand.jpg"] },
  };
}
export default function Page() {
  return <PublicSite page="reviews" />;
}
