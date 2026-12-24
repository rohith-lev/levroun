import { creative } from "./creative";
import { pages } from "./pages";
export const origin = "https://www.levroun.com";
export const areas = [
  {
    slug: "erode",
    city: "Erode",
    focus: "Textile orders and buyer enquiries",
    intro:
      "Levroun India is based in Erode, Tamil Nadu. We develop websites, mobile apps and business software and produce corporate films for teams that need to explain what they make.",
    question: "How can a textile supplier connect a buyer enquiry to an order?",
    answer:
      "Start with a fabric enquiry form that records construction, colour, quantity and delivery window. Give sales and dispatch a shared order number so the buyer does not have to repeat the specification.",
    film: "A buyer reviewing a sample may want to see how shade and finish are checked. Plan close-ups of the approved swatch and inspection steps, with a short explanation from the quality lead. Link the clip to the sample request form.",
    brief:
      "Bring a blank order sheet, the fields staff retype, and a list of processes that may be filmed. Remove customer names and commercial rates.",
    link: "erp-solutions",
    format: "corporate-films",
    metric:
      "Compare the number of clarification calls per sample request before and after launch.",
  },
  {
    slug: "coimbatore",
    city: "Coimbatore",
    focus: "Engineering sales and equipment demonstrations",
    intro:
      "For Coimbatore businesses, our Erode team scopes custom web development, dealer portals and demonstration films around the questions buyers ask before requesting a quote.",
    question: "What should an engineering company put on its quotation page?",
    answer:
      "Let buyers select a model, enter operating conditions and attach a specification. Route the brief to the right dealer or engineer. Keep optional details separate so someone on a phone can submit a useful request in one visit.",
    film: "Show one machine setup, the control that changes the output and the finished result. Match chapter titles to the specification table so a buyer can jump from a setting to the relevant demonstration.",
    brief:
      "Send a public specification sheet, typical pre-sales questions and the preferred filming location in Coimbatore. Confirm access, safety supervision and travel costs before scheduling.",
    link: "web-development",
    format: "demonstration-videos",
    metric:
      "Measure how many submissions contain enough information for the first quotation.",
  },
  {
    slug: "salem",
    city: "Salem",
    focus: "Retail stock and branch enquiries",
    intro:
      "Our Erode team helps Salem businesses plan custom software, mobile workflows and short brand videos. A useful starting point for a retailer is connecting campaign enquiries to stock checks.",
    question: "How can a retailer turn a video enquiry into a branch visit?",
    answer:
      "Link each campaign to a mobile page with a branch selector and an item reference. Have staff confirm availability before offering a visit. If stock updates are manual, show when the last check happened.",
    film: "Cut a short vertical sequence around one buying question, such as how two finishes look in daylight. End on the same item reference that the visitor sees on the enquiry page. Allow space for Tamil or English captions.",
    brief:
      "Share an anonymised stock sample, branch responsibilities, existing footage and the target channels. Agree on local filming dates and travel separately if new footage is needed.",
    link: "app-development",
    format: "social-edits",
    metric:
      "Track the share of campaign enquiries that receive a confirmed branch appointment.",
  },
];
export const formats = [
  ...creative.map(({ slug, name }) => {
    const { intro, question, answer, budget, brief } = pages[slug];
    return { slug, name, intro, question, answer, budget, brief };
  }),
  {
    slug: "corporate-films",
    name: "Corporate film production",
    intro:
      "A corporate film introduces your company through its people and work. Levroun India plans interviews, location footage and editing in Erode and scopes shoots in Coimbatore and Salem.",
    question: "How do we plan a company film without a finished script?",
    answer:
      "Choose one audience and one decision. For a buyer evaluating a supplier, interview the person responsible for quality and film the check they describe. Build a first cut around that evidence before adding a voice-over.",
    brief:
      "Send your audience, interviewees, locations and any restrictions on what may appear. Confirm music rights, subtitle languages and whether you need a short website version.",
    budget:
      "Shoot days, travel between sites, interview setups, language versions and review rounds affect the estimate.",
  },
  {
    slug: "demonstration-videos",
    name: "Demonstration video production",
    intro:
      "A demonstration video shows how a machine, app or service works. Our Erode team plans the sequence, captures the key steps and edits the result for sales, training or customer support.",
    question: "Should we use a screen recording or a live shoot?",
    answer:
      "Use a screen recording for a sequence of clicks. Film physical setup and movement from the operator’s viewpoint. Combine both when a digital action changes something the viewer can see on a machine.",
    brief:
      "Share one common customer task, a test account or safe demonstration setup, and the result the viewer should recognise. Use sample data and mark anything confidential.",
    budget:
      "The number of workflows, camera angles, annotations, screen replacements and voice tracks determines editing time.",
  },
  {
    slug: "social-edits",
    name: "Social video editing",
    intro:
      "Levroun India edits existing footage into short videos for mobile audiences. We plan each cut around a single question, a clear opening shot and a next step.",
    question: "Can one corporate film become several vertical videos?",
    answer:
      "Yes, when the original framing and permissions allow it. Choose a self-contained answer from each interview, check the crop on a phone and add captions that remain readable under interface controls.",
    brief:
      "Send the original files, usage permissions, brand assets, preferred languages and target platforms. Specify the number of cuts and whether each needs a different opening.",
    budget:
      "Source footage length, caption languages, aspect ratios and the number of alternative edits affect the quote.",
  },
];
export function meta(title: string, description: string, path: string) {
  const url = origin + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "Levroun India",
      title,
      description,
      url,
      images: ["/brand.jpg"],
    },
    twitter: {
      card: "summary" as const,
      title,
      description,
      images: ["/brand.jpg"],
    },
  };
}
