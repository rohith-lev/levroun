// Start the exact compiled app on loopback. No credentials or records are logged.
// The only writes are traceable, randomised QA records removed in finally.
import { createServer } from "node:http";
import { randomBytes } from "node:crypto";
import next from "next";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
require("@next/env").loadEnvConfig(process.cwd(),false);
const env=process.env;
function ensure(condition,name) { if (!condition) throw new Error(name); }
const id=()=>randomBytes(12).toString("hex");
const run=id();
const prefix="Release check "+run;
const email="levroun-qa-"+run+"@example.invalid";
const mark=(name)=>console.log("[release] "+name);
const ids={website:id(),pip:id()};
const jar=new Map();
let app,listener;
let stage="configuration";
let origin;
async function request(path, body, method, anonymous=false) {
  ensure(path.startsWith("/")&&!path.startsWith("//"),"path");
  const form=body instanceof URLSearchParams;
  const headers={};
  if(body)headers["content-type"]=form?"application/x-www-form-urlencoded":"application/json";
  if(!anonymous)headers.cookie=[...jar].map(([k,v])=>k+"="+v).join("; ");
  const res=await fetch(origin+path,{method:method || (body?"POST":"GET"),redirect:"manual",headers,body:body?(form?body:JSON.stringify(body)):undefined,signal:AbortSignal.timeout(35000)});
  if(!anonymous)for(const item of res.headers.getSetCookie()){
    const pair=item.split(";")[0], pos=pair.indexOf("=");
    if(pos>0)jar.set(pair.slice(0,pos),pair.slice(pos+1));
  }
  return res;
}
async function json(path,body,method,anonymous=false){
  const res=await request(path,body,method,anonymous);
  ensure(res.ok,"response");
  return res.json();
}
const lookup=async()=> (await json("/api/admin/contacts?search="+encodeURIComponent(email))).contacts;
let status=1;
try {
  for(const k of ["MONGODB_URI","NEXTAUTH_SECRET","ADMIN_EMAIL","ADMIN_PASSWORD","NEXTAUTH_URL"]){
    stage="checking "+k.toLowerCase().replaceAll("_"," ");
    ensure(env[k]?.trim(),"settings");
  }

  mark("Settings present");
  stage="starting compiled app";
  app=next({dev:false,hostname:"127.0.0.1",dir:process.cwd(),quiet:true});
  await app.prepare();
  listener=createServer(app.getRequestHandler());
  await new Promise((resolve,reject)=>listener.once("error",reject).listen(0,"127.0.0.1",resolve));
  origin="http://127.0.0.1:"+listener.address().port;
  stage="private routes";
  ensure((await request("/api/admin/contacts",null,null,true)).status===401,"private inbox");
  const guard=await request("/admin/dashboard",null,null,true);
  ensure([302,307,308].includes(guard.status)&&guard.headers.get("location")?.includes("/admin/login"),"private page");
  mark("Private routes reject guest access");
  if(env.VERCEL_ENV==="production") {
    stage="canonical callback";
    const providers=await json("/api/auth/providers");
    ensure(new URL(providers.credentials.callbackUrl).origin==="https://www.levroun.com","callback");
    mark("Canonical callback passed");
  }
  stage="admin login";
  const {csrfToken}=await json("/api/auth/csrf");
  const sign=await request("/api/auth/callback/credentials",new URLSearchParams({csrfToken,email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD,json:"true",callbackUrl:"/admin/dashboard"}));
  ensure(sign.status<400,"login");
  const session=await json("/api/auth/session");
  ensure(session.user?.email?.toLowerCase()===env.ADMIN_EMAIL.trim().toLowerCase(),"session");
  mark("Admin sign-in and session passed");
  stage="database and admin dashboard";
  const dash=await json("/api/admin/dashboard");
  ensure(Number.isInteger(dash.stats?.totalContacts),"contacts");
  const cms=await json("/api/admin/site");
  ensure(cms.content?.founder && cms.content?.phone && cms.content?.portrait,"content");
  const kb=await json("/api/admin/pip");
  ensure(kb.facts?.length>8 && Array.isArray(kb.entries),"knowledge");
  mark("Database, CMS, dashboard and Pip knowledge passed");
  stage="Pip answers";
  const answer=async(text)=>json("/api/pip",{turns:[{mine:true,text}]},null,true);
  ensure((await answer("I need a website")).contact?.phone===cms.content.phone,"website");
  ensure((await answer("Media services")).contact?.email===cms.content.email,"media");
  ensure((await answer("Who is the founder?")).text?.toLowerCase().includes(cms.content.founder.split(" ")[0].toLowerCase()),"founder");
  ensure((await answer("Can I see a Retail POS demo?")).text?.includes("Retail POS Suite"),"retail");
  mark("Pip answered service, retail and founder questions");
  stage="test enquiry write and readback";
  const common={email,name:prefix,phone:""};
  const web={...common,message:"Disposable website release check",id:ids.website};
  const pip={...common,brief:"Disposable Pip release check",id:ids.pip,service:"Website",confirm:true};
  ensure((await lookup()).length===0,"empty");
  try {
    for(let i=0;i<2;i++){
      ensure((await json("/api/contact",web,null,true)).data?.id===ids.website,"web");
      ensure((await json("/api/pip/enquiry",pip,null,true)).saved,"pip");
    }
    const hits=await lookup();
    ensure(hits.length===2&&hits.every(x=>x.email===email && x.name===prefix && x._id===ids[x.source]),"readback");
    const patch=await json("/api/admin/contacts/"+ids.pip,{status:"read"},"PATCH");
    ensure(patch.contact?.status==="read","status");
    mark("Website and Pip enquiries saved once each, retrieved and updated");
  } finally {
    const here=stage;
    stage="QA record cleanup";
    const own=(await lookup()).filter(x=>x.name===prefix && x.email===email && x._id===ids[x.source]);
    for (const row of own)ensure((await json("/api/admin/contacts/"+row._id,null,"DELETE")).ok,"remove");
    ensure(!(await lookup()).length,"clean");
    mark("Temporary records removed");
    stage=here;
  }
  stage="sitemap";
  const map=await (await request("/sitemap.xml")).text();
  const paths=[...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]));
  ensure(paths.length>=36 && paths.every(u=>u.origin==="https://www.levroun.com" && !/^\/(admin|api|products)/.test(u.pathname)), "urls");
  ensure(new Set(paths.map(u=>u.pathname)).size===paths.length,"duplicates");
  mark("Sitemap passed with "+paths.length+" unique pages");
  mark("Release checks passed");
  status=0;
} catch {
  console.error("[release] FAILED during "+stage+". Credentials and customer data withheld.");
} finally {
  listener?.closeAllConnections(); listener?.close();
  await app?.close().catch(()=>{});
  process.exit(status);
}
