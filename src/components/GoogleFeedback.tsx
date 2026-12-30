import type { Snapshot } from "@/lib/reviewPages";
import style from "./googleFeedback.module.css";
const listing="https://www.google.com/maps/place/Levroun+India+Pvt.+Ltd./@11.3722879,77.6453795,17z/data=!4m8!3m7!1s0x3ba96b48bd7c10a1:0xc82935488a93c65b!8m2!3d11.3722879!4d77.6453795!9m1!1b1!16s%2Fg%2F11zfj1j6w_";
// Editorial excerpts verified against the public listing. Keep the review
// attribution and observation date visible. Never use as aggregate schema.
const excerpts=[
 ["RITHISH V","Really good and well knowledgeable","https://maps.app.goo.gl/xWGddCjPLQuuuzjh8"],
 ["Chitra","The team is highly professional, responsive, and committed to delivering quality service.","https://maps.app.goo.gl/SqvnYFt4Qtkoqxr26"]
];
export default function GoogleFeedback({snapshot}:{snapshot?:Snapshot}){
if(snapshot)return <LiveReviews data={snapshot}/>;
return <div className={style.google}>
 <div className={style.score}>
 <div><strong>5.0 / 5</strong><span>11 reviews on Google Maps</span><time dateTime="2026-12-29">Checked 29 December 2026</time></div>
 <a href={listing} target="_blank" rel="noopener noreferrer">Read all reviews on Google Maps ↗</a>
 </div>
 <div className={style.cards}>
 {excerpts.map(([name,quote,url])=><figure key={name}>
 <span aria-label="5 out of 5 stars">★★★★★</span>
 <blockquote>“{quote}”</blockquote>
 <figcaption><a href={url} target="_blank" rel="noopener noreferrer">{name} · Google Maps ↗</a></figcaption>
 </figure>)}
 </div>
 <p>Selected excerpts from Levroun India Pvt. Ltd. on Google Maps. See the full listing for current ratings and new reviews.</p>
</div>
}

const dateFormat=new Intl.DateTimeFormat("en-IN",{day:"numeric",month:"short",year:"numeric",timeZone:"Asia/Kolkata"});
function LiveReviews({data}:{data:Snapshot}){
 return <section aria-label="Google Maps reviews" className={style.google}>
  <div className={style.score}>
   <div>{data.reviews.length>0&&<strong>{data.average.toFixed(1)} / 5</strong>}
   <span>{data.reviews.length} {data.reviews.length===1?"review":"reviews"} on Google Maps · Newest first</span>
   <time dateTime={data.checkedAt.toISOString()}>Updated {dateFormat.format(data.checkedAt)}</time></div>
   <a href={listing} target="_blank" rel="noopener noreferrer">Open Google Maps ↗</a>
  </div>
  <div className={style.cards}>
   {data.reviews.map(({name,stars,comment,date},i)=><figure key={i}>
    <span role="img" aria-label={stars+" out of 5 stars"}>{"★".repeat(stars)}{"☆".repeat(5-stars)}</span>
    {comment?<blockquote dir="auto">{comment}</blockquote>:<p>Star rating only</p>}
    <figcaption><bdi>{name}</bdi><time dateTime={date}>{dateFormat.format(new Date(date))}</time></figcaption>
   </figure>)}
  </div>
 </section>
}
