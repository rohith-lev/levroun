export const planners = [
  {
    slug:"textile-order-tracking", city:"Erode", scope:"erp-solutions", category:"IT services",
    title:"Textile order tracking software for Erode mills",
    question:"Where does an order lose time?",
    answer:"Start with one order that missed dispatch. Trace its fabric, shade, lot, approved quantity and promised date across each handover. A custom order tracker should show who can unblock it today.",
    sample:"An order for 1,200 metres is split across two dye lots. One lot fails shade approval. Keep the accepted length available for dispatch while the balance goes back for review.",
    checklist:["Match each dye lot to the buyer’s approved shade","Record partial receipts and rejected lengths separately","Flag overdue approvals for the responsible supervisor","Export a dispatch note for the accepted quantity"],
    deliverable:"A working order register with role-based approvals and an exception report.",
    bring:"One anonymised order sheet, one return note and the names of the roles that approve a release.",
    measure:"Count the calls needed to confirm an order’s status, then compare the same workflow after a pilot.",
    faq:"Do we have to replace our billing software?", reply:"Start with a sample export. If both systems share an order number, the tracker can often exchange a file with billing. Confirm field formats and duplicate handling before building a live integration."
  },
  {
    slug:"reels-shoot-plan", city:"Erode", scope:"reels-and-post-shooting",category:"Social media",
    title:"Instagram reels shoot planning for Erode retailers",
    question:"What can we film in one store visit?",
    answer:"Plan each reel around one question a shopper asks at the counter. Group shots by location so your team can film several answers without closing the shop for repeated setups.",
    sample:"A fabric shop can record the same saree in daylight, a close view of the weave and a draping demonstration. Each edit answers a separate buying question and ends with the stock code.",
    checklist:["Capture a vertical opening shot of each item","Record the owner’s answers in Tamil or English","Film close-ups and an accurate colour reference","Prepare cover frames, captions and a WhatsApp prompt"],
    deliverable:"A shot list grouped by setup, followed by vertical edits with agreed caption languages and covers.",
    bring:"A shortlist of available stock, permission from anyone appearing on camera and your preferred enquiry number.",
    measure:"Use a different keyword for each reel and count the conversations that mention an item or request a visit.",
    faq:"Is posting included in a reels shoot?",reply:"Shooting and editing can be booked separately from publishing. For ongoing posting, specify who approves captions, schedules posts and replies to customers."
  },
  {
    slug:"industrial-video-brief", city:"Coimbatore",scope:"video-production",category:"Social media production",
    title:"Industrial video production in Coimbatore",
    question:"What should an industrial film prove?",
    answer:"Choose one technical claim your buyer needs to verify. Film the input, the operation and the finished result in sequence. Include the test conditions whenever you show a measurement.",
    sample:"For a pump demonstration, identify the model, show the test setup, hold the gauge reading long enough to read it and finish on the application. Have an engineer sign off on the labels.",
    checklist:["Prepare a sequence for the machine demonstration","Record an engineer explaining one specification","Capture approved test readings and subtitles","Cut a silent version for a trade-show screen"],
    deliverable:"A technical storyboard, a reviewed demonstration film and agreed cuts for sales, exhibitions or the web.",
    bring:"The approved technical sheet, equipment availability, filming restrictions and a site contact to supervise the shoot.",
    measure:"Give the sales team a tagged link and log how many viewers request a specification sheet or a demonstration.",
    faq:"Can we keep sensitive processes off camera?",reply:"Agree on restricted areas before filming. Frame around confidential screens, use an approved sample and arrange a technical review before any public release."
  },
  {
    slug:"b2b-quotation-website", city:"Coimbatore",scope:"web-development",category:"IT services",
    title:"B2B website development for Coimbatore manufacturers",
    question:"Can your website collect a quote-ready enquiry?",
    answer:"A manufacturer’s website should help a buyer select a model, compare the specifications that matter and send those selections to sales without retyping them.",
    sample:"A motor buyer selects power, mounting and supply type. The enquiry carries the model and chosen options to sales. An unsure buyer can describe the application and request a call instead.",
    checklist:["Build a filterable model catalogue","Compare models using consistent units","Pass selected specifications into the quote form","Route export and domestic enquiries to different teams"],
    deliverable:"A mobile catalogue prototype and a tested request-for-quotation flow for one model family.",
    bring:"Three representative model sheets, an anonymised enquiry and the rule your team uses to assign a lead.",
    measure:"Compare the share of enquiries that can be quoted without a second call for missing details.",
    faq:"Should we publish fixed prices?",reply:"Publish a price only when the configuration and terms are predictable. For made-to-order work, explain which choices affect the estimate and offer a short quote form."
  },
  {
    slug:"social-media-management-plan", city:"Salem",scope:"social-media-handling",category:"Social media",
    title:"Social media management for Salem businesses",
    question:"Who turns a comment into a store visit?",
    answer:"A monthly social media plan needs an approval calendar, a person responsible for replies and a way to pass stock or booking questions to the right branch.",
    sample:"A two-branch retailer shares a new collection on Instagram. Each post includes a branch keyword. Staff confirm availability privately and record whether the shopper requested directions or a reservation.",
    checklist:["Agree a monthly calendar and approval deadline","Plan weekly reels, photo posts and stories","Define reply templates and branch handovers","Review qualified messages and store visit requests"],
    deliverable:"A content calendar, a response guide and a monthly review of the enquiries generated by each format.",
    bring:"Your public profile links, branch contacts, promotional dates and topics that need owner approval. Keep passwords private.",
    measure:"Compare qualified conversations, appointment requests and visits by branch. Separate paid campaign results from organic posts.",
    faq:"What affects monthly social media management cost?",reply:"The quote depends on platforms, shoot days, editing volume, languages, approval rounds and reply coverage. Ask for advertising spend and production costs as separate items."
  },
  {
    slug:"brand-film-checklist",city:"Salem",scope:"video-production",category:"Social media production",
    title:"Brand film production for Salem businesses",
    question:"Whose story should a brand film follow?",
    answer:"Choose one person and one decision that matters to a customer. Build the film around that moment, then use a short interview to explain why the decision matters.",
    sample:"A Salem food brand could follow a batch from ingredient selection to the final quality check. A founder’s explanation gives context while the camera shows how the team makes the decision.",
    checklist:["Interview a founder or team member","Film the key decision and its visible outcome","Prepare Tamil and English subtitle versions","Deliver separate homepage and vertical social cuts"],
    deliverable:"An interview outline, scene plan and brand film with the versions agreed in the brief.",
    bring:"An approved spokesperson, a location shortlist, release permissions and the intended channels for the finished film.",
    measure:"Compare completed views with clicks to the relevant enquiry page using a separate link for each channel.",
    faq:"Can one shoot supply a homepage film and reels?",reply:"Yes, if both formats are planned before filming. Allow space for vertical framing, record short standalone answers and specify music and footage rights for each channel."
  }
];
export function plannerPath(slug:string){return "/insights/"+slug}
export function servicePath(scope:string){return (["web-development","erp-solutions"].includes(scope)?"/services/":"/media-production/")+scope}
