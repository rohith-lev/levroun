import Image from "next/image";
import media from "@/data/public-media.json";

const dimensions:Record<string,number[]> = media;
type Props = { src:string; alt:string; width?:number; loading?:"eager"|"lazy"; decoding?:"async"|"sync"|"auto" };
export default function SiteImage({src,alt,width,loading="lazy",decoding="async"}:Props) {
  const [w,h]=dimensions[src] || [800,800];
  // Respect signed CMS URLs and the existing locally compressed photo files.
  // Reserve intrinsic space while decoding so the flight's anchors stay put.
  return <Image unoptimized src={src} alt={alt} loading={loading} decoding={decoding} width={width??w} height={width?Math.round(h*width/w):h}/>;
}
