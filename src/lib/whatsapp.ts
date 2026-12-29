const topics: [RegExp, string][] = [
  [/\b(?:redesign|revamp|rebuild|update my site)\b/i, "a website redesign"],
  [/\b(?:e-?commerce|online (?:shop|store))\b/i, "an ecommerce website"],
  [/\b(?:web apps?|customer portal)\b/i, "a web application"],
  [
    /\b(?:web\s*sites?|web design|web development|new site)\b/i,
    "a new website",
  ],
  [/\b(?:erp|crm|inventory|stock management)\b/i, "custom ERP software"],
  [
    /\b(?:android|ios|mobile apps?|apps?|applications?)\b/i,
    "mobile app development",
  ],
  [/\b(?:ai|automation|automate|chatbot)\b/i, "AI and automation"],
  [/\b(?:software|it services|programming)\b/i, "software development"],
  [/\b(?:podcasts?|podcasting)\b/i, "podcast hosting"],
  [/\b(?:rebrand\w*|brand identity)\b/i, "rebranding"],
  [/\b(?:reels?|post shoot\w*)\b/i, "reels and post shooting"],
  [/\bsocial media\b/i, "social media handling"],
  [/\bcontent (?:creation|creator|writing)\b/i, "content creation"],
  [/\bmedia production\b/i, "media production"],
  [/\b(?:demo(?:nstration)? videos?|tutorial)\b/i, "a demonstration video"],
  [/\b(?:social edits?|reels?|shorts?|editing)\b/i, "social video editing"],
  [
    /\b(?:corporate|brand|company|industrial) (?:films?|videos?)\b/i,
    "a corporate film",
  ],
  [/\b(?:films?|videos?|media production|shoot|filming)\b/i, "film production"],
];
export function whatsappLink(messages: string[], path = "") {
  let topic = "";
  for (const msg of [...messages]
    .reverse()
    .concat(path.split("/").pop()?.replaceAll("-", " ") || "")) {
    if (/\b(pos|point of sale|retail billing|barcode billing)\b/i.test(msg)) {topic = "a Retail POS demo";break;}
    const hits = topics.filter(([pattern]) => pattern.test(msg));
    if (!hits.length) continue;
    topic = hits[0][1];
    if (
      topics.slice(0, 8).some(([p]) => p.test(msg)) &&
      topics.slice(8).some(([p]) => p.test(msg))
    )
      topic = "a combined software and film project";
    break;
  }
  const message =
    "Hi Levroun India! I’d like to discuss " +
    (topic || "a project") +
    " with your team. Could you help me with the next steps and an estimate?";
  return "https://wa.me/918939806110?text=" + encodeURIComponent(message);
}
