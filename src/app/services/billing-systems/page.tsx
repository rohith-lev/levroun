import ServicePath,{serviceMetadata} from "@/components/ServicePath";
export const dynamic="force-dynamic";
export const generateMetadata=()=>serviceMetadata("billing-systems");
export default function Page(){return <ServicePath slug="billing-systems"/>}
