import ServicePath,{serviceMetadata} from "@/components/ServicePath";
export const dynamic="force-dynamic";
export const generateMetadata=()=>serviceMetadata("ecommerce");
export default function Page(){return <ServicePath slug="ecommerce"/>}
