import { permanentRedirect } from "next/navigation";
export default async function Page({ params: requestParams }: { params: Promise<{ service: string }> }) {
  const params = await requestParams;
  permanentRedirect("/services/" + encodeURIComponent(params.service));
}
