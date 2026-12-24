import PublicSite from "@/components/PublicSite";

export const dynamic = "force-dynamic";
export async function generateMetadata() {

  const title = "Privacy policy";
  const url = "/privacy";
  const description = "Read how Levroun India handles information submitted through its website, project forms and chat, and how to contact the team about privacy.";
  return {
    title: title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: ["/brand.jpg"] },
    twitter: { title, description, images: ["/brand.jpg"] },
  };
}
export default function Page() {
  return <PublicSite page="privacy" />;
}
