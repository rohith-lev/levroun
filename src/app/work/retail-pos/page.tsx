import Link from "next/link";
import Tour from "./Tour";
import css from "./pos.module.css";
const title="Retail POS software for billing, inventory and GST reports";
const description="Explore Levroun India’s retail POS through seven screens, from barcode billing and stock control to cash reconciliation and GST exports for apparel stores.";
const url="/work/retail-pos";
export const metadata={title,description,alternates:{canonical:url},openGraph:{title,description,url,images:["/showcase/02-billing-counter.webp"]}};
export default function Retail(){
return <article className={css.page}>
<header><Link href="/work">← Selected work</Link>
<h1>Retail POS <em>Suite</em></h1>
<p>Follow a sale from the first barcode scan to the final cash count. Explore the billing and inventory software we built for apparel and multi-variant retail.</p></header>
<Tour/>
<section className={css.copy}>
<h2>One sale, three views</h2>
<div className={css.grid}>
{[["At the till","Scan the exact size and colour, park an unfinished bill and print an 80 mm thermal receipt. A manager can approve a restricted change."],["On the shop floor","Check rack locations, compare stock by variant and print replacement barcode labels. Track returns against the original sale."],["At closing time","Record paid-outs, compare expected cash with the drawer count and flag any difference for owner review."]].map(([h,p])=><div key={h}><h3>{h}</h3><p>{p}</p></div>)}
</div>
<h2>Before you set up a counter</h2>
{[["Which devices can we use?","Choose a responsive web app, an installable app or an Electron desktop counter. Bring your printer and scanner model numbers to the demo so we can check compatibility."],["Can we use existing barcode scanners?","USB and Bluetooth scanners that behave like keyboards can enter item codes directly. Serial scanners require a compatible setup."],["What can our accountant export?","Choose a date range and export the six-sheet Excel report. Bills show HSN, GST slab and the CGST and SGST breakdown."],["Can we use our store branding?","Store details, GSTIN, receipt footer, counters, sections and staff roles are configurable."],["How does the cash drawer balance?","The cashier starts with an opening float, records payments and paid-outs, then enters the closing count. Any difference is flagged for review."]].map(([h,p])=><details key={h}><summary>{h}</summary><p>{p}</p></details>)}
<p>Also selling online? <Link href="/services/ecommerce"><u>See how your store can share stock with checkout.</u></Link></p>
<h2>See your checkout workflow</h2>
<p>Tell our Erode team how many tills you run and what slows down a sale. We’ll plan a walkthrough around your store.</p>
<div className={css.links}><Link className="cta" href="/quote?scope=billing-systems">Request a demo ↗</Link><a href="https://wa.me/918939806110?text=Hello%20Levroun%2C%20I%27d%20like%20a%20Retail%20POS%20demo.">Ask on WhatsApp ↗</a><Link href="/services/billing-systems">Plan hardware →</Link></div>
</section>
</article>
}
