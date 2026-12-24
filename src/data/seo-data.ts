import {old} from "./legacy.json";
// Only paths from the former public sitemap. Current service copy lives in the CMS.
const names: Record<string,string>={"web-development":"Website development","erp-solutions":"Custom business software","app-development":"Mobile app development","ai-solutions":"AI and automation"};
export const SERVICES = old.map(slug=>({slug,name:names[slug]||"Service"}));
