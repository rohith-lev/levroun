import ServicePath,{serviceMetadata} from "@/components/ServicePath";
export const dynamic="force-dynamic";
export const generateMetadata=()=>serviceMetadata("digital-marketing");
export default function Page(){return <ServicePath slug="digital-marketing"/>}
