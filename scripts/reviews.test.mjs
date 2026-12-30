// node --experimental-strip-types --test scripts/reviews.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readReviewPages } from "../src/lib/reviewPages.ts";

const entry=(i)=>({
 reviewId:String(i),reviewer:{displayName:"Fixture "+i,isAnonymous:i===3},
 starRating:i===2?"ONE":"FIVE",createTime:"2026-01-01T00:00:00Z",
 comment:i%2?"Sample text":undefined
});
const data=Array.from({length:11},(_,i)=>entry(i));
const page={totalReviewCount:11,averageRating:4.6,reviews:data};
test("keep all ratings and redact anonymous names across pages",async()=>{
 const feed=await readReviewPages(async token=>token===""?
  {...page,reviews:data.slice(0,5),nextPageToken:"second"}:
  {...page,reviews:data.slice(5)});
 assert.equal(feed.reviews.length,11);
 assert.equal(feed.reviews[3].name,"Anonymous");
 assert.equal(feed.reviews[2].stars,1);
 assert.equal(feed.reviews[2].comment,"");
 assert.equal(feed.average,4.6);
});
test("do not publish partial or duplicate responses",async()=>{
 for(const response of [{},{...page,reviews:data.slice(1)},{...page,reviews:[...data.slice(0,10),data[0]]},{...page,nextPageToken:"repeat"},{...page,averageRating:6}])
  await assert.rejects(readReviewPages(async()=>response));
});
test("accept a confirmed empty listing",async()=>{
 assert.equal((await readReviewPages(async()=>({totalReviewCount:0}))).reviews.length,0);
});

test("show new reviews before older reviews even across pages",async()=>{
 const feed=await readReviewPages(async token=>token?
  {...page,reviews:[{...entry(10),createTime:"2026-04-01T13:00:00Z"}]}:
  {...page,reviews:data.slice(0,10),nextPageToken:"second"});
 assert.equal(feed.reviews[0].name,"Fixture 10");
});
