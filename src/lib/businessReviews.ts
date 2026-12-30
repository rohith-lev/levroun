import "server-only";
import { randomUUID } from "node:crypto";
import { after } from "next/server";
import connectDB from "./mongodb";
import { readReviewPages, type Snapshot } from "./reviewPages";

const fourHours=4*60*60*1000;
const week=7*24*60*60*1000;
const key="levroun-google-v1";
function endpoint(){
  const value=process.env.GBP_REVIEWS_FEED;
  if(!value)return null;
  if(/^https:\/\/hook\.eu1\.make\.com\/[A-Za-z0-9_-]{20,100}$/.test(value))return value;
  if(!process.env.VERCEL&&process.env.ALLOW_LOCAL_MONGO==="true"&&/^http:\/\/127\.0\.0\.1:\d+\/reviews$/.test(value))return value;
  return null;
}
export const feedConfigured=()=>!!endpoint();
type Entry={_id:string,snapshot?:Snapshot,nextAttempt:Date,expiresAt:Date,lease?:string,lastFailure?:Date};
async function storage(){
  const db=(await connectDB())?.connection.db;
  if(!db)throw Error("Database unavailable");
  const c=db.collection<Entry>("googleReviewsCache");
  return c;
}
async function refresh(force:boolean){
  const url=endpoint();
  if(!url)throw Error("Not configured");
  const c=await storage();
  const lease=randomUUID();
  const now=Date.now();
  await c.createIndex({expiresAt:1},{expireAfterSeconds:0});
  await c.updateOne({_id:key},{$setOnInsert:{nextAttempt:new Date(0),expiresAt:new Date(now+week)}},{upsert:true});
  const lock=await c.updateOne({_id:key,...(force?{$or:[{lease:{$exists:false}},{nextAttempt:{$lte:new Date(now)}}]}:{nextAttempt:{$lte:new Date(now)}})},
    {$set:{lease,nextAttempt:new Date(now+60000)}});
  if(!lock.modifiedCount)throw Error("Busy");
  try{
    const signal=AbortSignal.timeout(18000);
    const snapshot=await readReviewPages(async pageToken=>{
      const r=await fetch(url,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({pageToken}),redirect:"error",cache:"no-store",signal});
      if(!r.ok||Number(r.headers.get("content-length"))>2000000)throw Error("Upstream unavailable");
      return r.json();
    });
    const write=await c.updateOne({_id:key,lease},{$set:{snapshot,nextAttempt:new Date(now+fourHours),expiresAt:new Date(now+week)},$unset:{lease:1,lastFailure:1}});
    if(!write.modifiedCount)throw Error("Lease expired");
    return snapshot;
  }catch{
    await c.updateOne({_id:key,lease},{$set:{lastFailure:new Date(),nextAttempt:new Date(now+30*60000)},$unset:{lease:1}});
    throw Error("Could not load a complete review list");
  }
}
export async function businessReviews():Promise<Snapshot|null>{
  if(!endpoint())return null;
  try{
    const doc=await (await storage()).findOne({_id:key});
    const current=doc?.snapshot&&doc.expiresAt.getTime()>Date.now()?doc.snapshot:null;
    if(doc&&doc.nextAttempt.getTime()>Date.now())return current;
    if(!current)return await refresh(false);
    after(async()=>{try{await refresh(false)}catch{/* The dated snapshot remains visible until expiry. */}});
    return current;
  }catch{return null}
}
export async function syncNow(){return refresh(true)}
export async function syncStatus(){
  if(!endpoint())return "Business Profile not connected";
  const doc=await (await storage()).findOne({_id:key});
  if(!doc?.snapshot||doc.expiresAt.getTime()<=Date.now())return doc?.lastFailure?"Review sync failed. Check Google access in Make.":"Waiting for the first Google sync";
  return (doc.lastFailure?"Last refresh failed. ":"")+doc.snapshot.reviews.length+" Google reviews synced "+doc.snapshot.checkedAt.toISOString();
}
