export const defaults = {
 approvedCases:"",
  gstin: "33AAHCL1247J1ZL",
  pageEdits: "{}",
  headline: "Software &",
  accent: "brand films.",
  intro:
    "What would you like your customers to do next? We build websites, apps and films that help people see how you work, ask for a quote or place an order.",

  company:
    "Levroun India Pvt Ltd brings software engineering and production together in Erode. We work with founders and operations teams to build digital services, create content, manage social channels and refresh brand identities.",
  founder: "Rohith T",
  biography:
    "Rohith leads Levroun’s software team in Erode. He works with founders and operations teams to decide what to build first, how their systems should share data and where AI can save people time.",
  founderFocus:
    "Company direction | Decide which customer problem a release should solve first and how the team will recognise success.\nSoftware architecture | Plan how websites, mobile apps and business systems exchange data as a company grows.\nAI strategy | Identify repetitive work that can be automated and the decisions that need human review.",
  portrait: "/image/Team/rohith.jpeg",
  team: "Chitra Priya G | Co-Founder & COO | /image/Team/chitrapriya.jpeg | Chitra leads operations and client delivery. Her work connects project planning, quality checks and communication with clients. | Operations strategy, Client success, Delivery governance\nLogu Prasath P | Co-Founder & CFO | /image/Team/loguprasath.jpeg | Logu leads financial planning and investment decisions. His focus is how Levroun allocates capital and supports sustainable growth. | Financial strategy, Growth investments, Capital planning\nSarvesh M | Co-Founder & CMO | /image/Team/sarvesh.jpeg | Sarvesh leads brand strategy and client acquisition. He develops partnerships and explores opportunities in Indian and international markets. | Brand strategy, Market expansion, Client partnerships",
  technology:
    "Web development | Ecommerce, business websites and customer portals with accessible mobile layouts. | web-development\nSoftware & ERP | Connect stock, orders and finance in a shared system with role-based workflows. | erp-solutions\nMobile applications | Prototype the core journey before building and testing on iOS and Android. | app-development\nAI & automation | Map recurring tasks, test automation against real examples and keep people in control of approvals. | ai-solutions",
  production:
    "Content creation | Turn customer questions into scripts, captions and posts with a clear purpose.\nMedia production | Plan, shoot and edit brand films, interviews and demonstrations from the first script to the final cut.\nSocial media handling | Manage your social channels with a content calendar, scheduled posts and performance reviews.\nReels and post shooting | Capture vertical video and still photos for reels, carousels and social posts in one planned shoot.\nPodcast hosting | Give guests a prepared host who introduces the topic, asks follow-up questions and keeps the conversation moving.\nRebranding | Refresh your brand identity, messaging and visual style across digital and social channels.",
  email: "support@levroun.com",
  phone: "+91 89398 06110",
  placeId: "",
  examples:
    "Textiles and manufacturing | Follow a batch from receiving to dispatch in one dashboard. Pair it with a short factory film showing buyers how quality checks work.\nEducation | Combine a mobile admissions form with a captioned walkthrough for parents. Route questions to the right department and track follow-ups.\nRetail and ecommerce | Connect a storefront to inventory and order updates. Show customers how to choose the right option with short demonstration clips.\nProfessional services | Replace scattered email requests with a client portal. Use a short onboarding film to explain document uploads and next steps.",
  questions:
    "How do I get a software estimate? | Send your current workflow, user roles, integrations and target date. We scope the smallest useful release first, then estimate optional features separately.\nWhat affects a corporate film budget? | Shoot days, crew, locations, animation and the number of final edits drive cost. Include the intended platforms and language versions in your brief.\nCan we launch a website and film together? | Yes. Start with the page layout and storyboard together so the shoot covers wide desktop frames, portrait mobile cuts and stills for the launch.\nCan we work together from outside India? | Yes. Share your time zone, preferred meeting hours and who approves deliverables. We can plan remote reviews around those details. Any on-location shoot needs a separate logistics check.\nWhat do you need for a website redesign? | Send your domain, top customer journeys and the pages that bring in enquiries. We can review what to keep, what to rewrite and which links need redirects. Never send passwords in chat.\nHow should we plan a multilingual film? | Agree on the primary language, translation review, subtitles and voice-over versions before filming. That helps us leave space for text and time for each edit.\nHow do we start automating a manual task? | Choose one repetitive step. Share a blank form or anonymised example and explain what happens when something goes wrong. Define which decisions require human approval.\nCan you confirm a launch date immediately? | A team member needs to review scope, dependencies and availability before confirming a deadline. Include your preferred date in your brief.",
  privacy:
    "Pip processes your recent messages to answer questions using our company information. On Vercel, Pip can send a predefined service category and project goal to an AI provider to suggest a follow-up question. This feature keeps your original messages and enquiry details out of the model request. Avoid sharing private details in chat. Chat history is held in the open page and is not attached to enquiries. The position of the chat icon is stored in your browser. When you send an enquiry we receive your name, phone, email and project details. We store these in our contact database to respond and prepare proposals. Please avoid sending passwords or sensitive documents.\nOur website records visit information including IP address, browser, referring page and device for analytics and abuse prevention. Administrators use sign-in cookies. Hosting and database providers process data to run the site.\nWhen Google reviews are enabled, Google Maps supplies review content and may receive your browser information when author images load. External links follow the destination site’s policies.\nWe retain information for enquiry handling, business records and applicable obligations. Contact us to request access, correction or deletion.",
  seoTitle: "Software development & media production in Erode | Levroun India",
  seoDescription:
    "Website design, ERP, apps and media production for manufacturers and retailers in Erode, Coimbatore and Salem. Ask Levroun India for a project estimate.",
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
