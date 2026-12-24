import "server-only";
import { getVercelOidcToken } from "@vercel/oidc";

// Use a fixed, zero-priced route. Never fall through to a paid model.
// Only prewritten topic labels can reach the gateway. No names, free-text
// chat, enquiry fields, private knowledge entries or conversation IDs leave.
const gateway="https://ai-gateway.vercel.sh/v1";
const model="nvidia/nemotron-3.5-lightning-free";
const topics: [RegExp,string][]=[
 [/\brebrand(ing)?\b|brand identity/i,"rebranding"],
 [/reels?|post shooting|short.form/i,"short social videos"],
 [/social media|instagram/i,"social media management"],
 [/\bpodcast(s|ing)?\b/i,"podcast hosting"],
 [/content creation|copywriting|content calendar/i,"content creation"],
 [/film|video|shooting/i,"corporate video production"],
 [/inventory|stock|dispatch|\berp\b|orders?/i,"order tracking and inventory software"],
 [/automati|artificial intelligence|\bai\b/i,"business process automation"],
 [/android|iphone|ios|\bapps?\b/i,"mobile app development"],
 [/e.?commerce|shop online|online store/i,"an online store"],
 [/\bweb|landing page/i,"a business website"],
];
const goals: [RegExp,string][]=[
 [/manufactur|factory|textile/i,"for a manufacturer"],
 [/retail|store|shop/i,"for a retailer"],
 [/education|school|college/i,"for an education team"],
 [/redesign|revamp|rebuild/i,"to improve an existing project"],
 [/bookings?|appointments?/i,"to take bookings"],
 [/lead|enquir|buyer|customer/i,"to attract customers"],
 [/employee|staff|internal/i,"for staff to use internally"],
];
let nextCheck=0,available=false;
export const onVercel=Boolean(process.env.VERCEL && !process.env.PIP_MODEL_URL && process.env.PIP_GATEWAY !== "off");
export async function freeModelAvailable(){
 if(!onVercel)return false;
 if(Date.now()<nextCheck)return available;
 try {
   const r=await fetch(gateway+"/models",{redirect:"error",cache:"no-store",signal:AbortSignal.timeout(2400)});
   const meta=r.ok?(await r.json()).data?.find((m:{id:string})=>m.id===model):null;
   available=meta?.pricing?.input==="0"&&meta?.pricing?.output==="0"&&meta.type==="language";
 } catch {available=false}
 nextCheck=Date.now()+(available?300000:45000);
 return available;
}
export async function planningQuestion(message:string, earlier:string) {
 if(!onVercel || /price|quote|cost|how much|contact|phone|email|founder|gstin|address|who are|where|when|office|deadline|budget/i.test(message))return;
 const topic=topics.find(([pattern])=>pattern.test(message))?.[1] || (goals.some(([p])=>p.test(message))?topics.find(([p])=>p.test(earlier))?.[1]:undefined);
 if(!topic||!(await freeModelAvailable()))return;
 const goal=goals.find(([pattern])=>pattern.test(message))?.[1]||"";
 try {
   const token=await getVercelOidcToken();
   if(!token)return;
   const r=await fetch(gateway+"/chat/completions",{
     method:"POST",redirect:"error",cache:"no-store",signal:AbortSignal.timeout(5200),
     headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},
     body:JSON.stringify({model,messages:[
      {role:"system",content:"As a helpful project planner, ask ONE short, specific English question to help define this brief. Give two relevant practical choices in the question. Ask about the work itself, never money, timing, contact details, names or account details. Keep it under 20 words. Return only a question, without a greeting, claims, formatting or explanation."},
      {role:"user",content:(topic+" "+goal).trim()}
     ],temperature:0.25,reasoning:{enabled:false},max_tokens:100,stream:false})
   });
   if(!r.ok){available=false;nextCheck=Date.now()+60000;return}
   const question=(await r.json()).choices?.[0]?.message?.content?.trim();
   if(typeof question==="string" && /^[A-Z][a-zA-Z’' (),\-–—]{12,155}\?$/.test(question)&& !/name|e.?mail|phone|address|contact|number|price|budget|money|company|credit|password|guarantee|location|account|date|deadline|personal|identifier|payment|cost|spend/i.test(question))return question;
 }catch{ return; }
}
