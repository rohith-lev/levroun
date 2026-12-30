export const defaults = {
 approvedCases:"",
  gstin: "33AAHCL1247J1ZL",
  pageEdits: "{}",
  headline: "IT services &",
  accent: "social media production.",
  intro:
    "From the first reel to the final receipt, we help you sell. Set up billing hardware, open an online store or turn a business website into a place customers ask for a quote.",

  company:
    "At Levroun India Private Limited in Erode, one team builds your billing system, store or business website. The other photographs your products, makes videos and runs campaigns that bring customers to it.",
  founder: "Rohith T",
  biography:
    "Rohith leads Levroun’s software team in Erode. He works with founders and operations teams to decide what to build first, how their systems should share data and where AI can save people time.",
  founderFocus:
    "Company direction | Decide which customer problem a release should solve first and how the team will recognise success.\nSoftware architecture | Plan how websites, mobile apps and business systems exchange data as a company grows.\nAI strategy | Identify repetitive work that can be automated and the decisions that need human review.",
  portrait: "/image/Team/rohith.jpeg",
  team: "Chitra Priya G | Co-Founder & COO | /image/Team/chitrapriya.jpeg | Chitra leads operations and client delivery. Her work connects project planning, quality checks and communication with clients. | Operations strategy, Client success, Delivery governance\nLogu Prasath P | Co-Founder & CFO | /image/Team/loguprasath.jpeg | Logu leads financial planning and investment decisions. His focus is how Levroun allocates capital and supports sustainable growth. | Financial strategy, Growth investments, Capital planning\nSarvesh M | Co-Founder & CMO | /image/Team/sarvesh.jpeg | Sarvesh leads brand strategy and client acquisition. He develops partnerships and explores opportunities in Indian and international markets. | Brand strategy, Market expansion, Client partnerships",
  technology:
    "Billing systems & hardware | Taking too long to bill a customer? Scan barcodes, take split payments and check stock from the counter. We help match scanners and receipt printers to your setup. | billing-systems\nE-commerce stores | Still taking orders one message at a time? Let customers choose a variant, check availability and pay from their phone. | ecommerce\nBusiness websites | Visitors keep asking the same questions? Show your work, explain what affects price and put a quote form beside each service. | web-development\nCustom software & ERP | Give sales and dispatch the same order record so staff can answer delivery questions without calling the warehouse. | erp-solutions\nMobile applications | Give field teams a way to record visits and update orders on Android or iOS. Plan for patchy connections before launch. | app-development\nAI & automation | Cut repetitive data entry. Start with one task, test real examples and let your team approve exceptions. | ai-solutions",
  production:
    "Content creation | Turn questions from customers into scripts, captions, carousels and posts they can use before buying.\nVideography | Show a product in use. We plan and film demonstrations, customer interviews and brand stories, then edit them for your channels.\nSocial media management | Keep your pages active with a posting calendar, approvals and reporting. Pair organic posts with digital marketing and paid ads.\nProduct shoots & photography | Show colour, texture and scale with catalogue photos, close-ups and vertical reels from one planned shoot.\nPodcast hosting | Bring your expertise into a conversation. We prepare questions, host the discussion and shape clips for social media.\nRebranding & design | Make your shop, website and social pages feel like one brand with logo design, posters, colour palettes, type and reusable templates.",
  email: "support@levroun.com",
  phone: "+91 89398 06110",
  placeId: "",
  examples:
    "Textiles and manufacturing | Follow a batch from receiving to dispatch in one dashboard. Pair it with a short factory film showing buyers how quality checks work.\nEducation | Combine a mobile admissions form with a captioned walkthrough for parents. Route questions to the right department and track follow-ups.\nRetail and ecommerce | Connect a storefront to inventory and order updates. Show customers how to choose the right option with short demonstration clips.\nProfessional services | Replace scattered email requests with a client portal. Use a short onboarding film to explain document uploads and next steps.",
  questions:
    "Can I use my existing scanner and printer? | Share the model numbers, connection types and number of counters. We check compatibility before recommending new hardware.\nCan I sell online and in my shop? | Yes. We can map product codes, variants, returns and stock updates between the store and billing system. We check your existing system’s integration options first.\nCan you shoot products and run ads too? | Yes. We can plan photos, reels, ad copy and a campaign around a purchase, enquiry or WhatsApp conversation. Tell us your target area and budget for ad spend.\nDo you design logos and posters? | Yes. We can refresh your logo and apply the new look to posters, social posts, catalogues and your website.\nHow do I get a software estimate? | Send your current workflow, user roles, integrations and target date. We scope the smallest useful release first, then estimate optional features separately.\nWhat affects a corporate film budget? | Shoot days, crew, locations, animation and the number of final edits drive cost. Include the intended platforms and language versions in your brief.\nCan we launch a website and film together? | Yes. Start with the page layout and storyboard together so the shoot covers wide desktop frames, portrait mobile cuts and stills for the launch.\nCan we work together from outside India? | Yes. Share your time zone, preferred meeting hours and who approves deliverables. We can plan remote reviews around those details. Any on-location shoot needs a separate logistics check.\nWhat do you need for a website redesign? | Send your domain, top customer journeys and the pages that bring in enquiries. We can review what to keep, what to rewrite and which links need redirects. Never send passwords in chat.\nHow should we plan a multilingual film? | Agree on the primary language, translation review, subtitles and voice-over versions before filming. That helps us leave space for text and time for each edit.\nHow do we start automating a manual task? | Choose one repetitive step. Share a blank form or anonymised example and explain what happens when something goes wrong. Define which decisions require human approval.\nCan you confirm a launch date immediately? | A team member needs to review scope, dependencies and availability before confirming a deadline. Include your preferred date in your brief.",
  privacy:
    "Pip processes your recent messages to answer questions using our company information. On Vercel, Pip can send a predefined service category and project goal to an AI provider to suggest a follow-up question. This feature keeps your original messages and enquiry details out of the model request. Avoid sharing private details in chat. Chat history is held in the open page and is not attached to enquiries. The position of the chat icon is stored in your browser. When you send an enquiry we receive your name, phone, email and project details. We store these in our contact database to respond and prepare proposals. Please avoid sending passwords or sensitive documents.\nOur website records visit information including IP address, browser, referring page and device for analytics and abuse prevention. Administrators use sign-in cookies. Hosting and database providers process data to run the site.\nWhen Google reviews are enabled, Google Maps supplies review content and may receive your browser information when author images load. External links follow the destination site’s policies.\nWe retain information for enquiry handling, business records and applicable obligations. Contact us to request access, correction or deletion.",
  seoTitle: "IT Services & Social Media Production in Erode | Levroun India",
  seoDescription:
    "Explore billing software and hardware, e-commerce, business websites, product photography, videos, paid ads and branding in Erode, Coimbatore and Salem.",
};
export type Content = typeof defaults;
export const rows = (s: string) =>
  s
    .split("\n")
    .filter((x) => x.trim())
    .map((x) => x.split("|").map((v) => v.trim()));

export const updatedProduction = (value: string) =>
  value ===
  "Corporate films | Plan interviews, location footage and a narrative that shows how your business works.\nDemonstration videos | Show a feature in action with close-ups, motion graphics and a clear demonstration.\nSocial edits | Adapt the master film to vertical formats with captions and shorter cuts."
    ? defaults.production
    : value;
