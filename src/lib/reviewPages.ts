// Google's reviews.list returns up to 50 reviews per page. Accept a complete
// snapshot only, so an upstream error cannot silently remove reviews.
export interface PublishedReview {
  name:string;
  stars:number;
  comment:string;
  date:string;
}
export interface Snapshot {
  reviews:PublishedReview[];
  average:number;
  checkedAt:Date;
}
const stars=["STAR_RATING_UNSPECIFIED","ONE","TWO","THREE","FOUR","FIVE"];
export async function readReviewPages(load:(pageToken:string)=>Promise<unknown>):Promise<Snapshot>{
  const ids=new Set<string>(),tokens=new Set<string>();
  const reviews:PublishedReview[]=[];
  let token="",total=-1,average=0;
  do {
    if(tokens.has(token)||tokens.size>=20) throw Error("Pagination failed");
    tokens.add(token);
    const page=await load(token) as {reviews?:{name?:string,reviewId:string,reviewer?:{isAnonymous?:boolean,displayName?:string},starRating:string,comment?:string,createTime:string}[],totalReviewCount:number,averageRating?:number,nextPageToken?:string};
    if(!page||!Number.isSafeInteger(page.totalReviewCount)||page.totalReviewCount<0)throw Error("Invalid total");
    if(total===-1){
      total=page.totalReviewCount;
      average=page.averageRating??0;
      if(!Number.isFinite(average)||average>5||average<(total?1:0))throw Error("Invalid rating");
    }
    if(total!==page.totalReviewCount||!(Array.isArray(page.reviews)||(!total&&page.reviews===undefined)))throw Error("Incomplete response");
    for(const item of page.reviews||[]){
      const score=stars.indexOf(item.starRating);
      if(!item.reviewId||typeof item.reviewId!=="string"||ids.has(item.reviewId)||score<1||
        typeof item.createTime!=="string"||!Number.isFinite(Date.parse(item.createTime))||
        (item.comment!==undefined&&typeof item.comment!=="string"))throw Error("Invalid review");
      ids.add(item.reviewId);
      const author=item.reviewer;
      const name=author?.isAnonymous||typeof author?.displayName!=="string"||!author.displayName.trim()?"Anonymous":author.displayName;
      reviews.push({name,stars:score,comment:item.comment??"",date:item.createTime});
    }
    token=page.nextPageToken??"";
    if(typeof token!=="string"||token.length>8192)throw Error("Invalid cursor");
  }while(token);
  if(reviews.length!==total)throw Error("Incomplete feed");
  reviews.sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
  return {reviews,average,checkedAt:new Date()};
}
