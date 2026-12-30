import { site } from "@/lib/site";
import { limited, respond, Turn } from "@/lib/pip";
export const dynamic = "force-dynamic";
export async function POST(req: Request) {
  if (limited(req, "chat", 24))
    return Response.json(
      { error: "Please wait a minute before sending another question." },
      { status: 429 },
    );
  if (
    !req.headers.get("content-type")?.includes("application/json") ||
    Number(req.headers.get("content-length")) > 24000
  )
    return new Response(null, { status: 400 });
  try {
    const body = await req.json();
    if (
      !Array.isArray(body.turns) ||
      body.turns.length > 7 ||
      !body.turns.length
    )
      return new Response(null, { status: 400 });
    const turns: Turn[] = body.turns.map((m: Turn) => ({
      mine: m.mine === true,
      text: typeof m.text === "string" ? m.text.trim().slice(0, 600) : "",
    }));
    if (!turns.at(-1)?.mine || turns.some((t) => !t.text))
      return new Response(null, { status: 400 });
    const message = turns.at(-1)!.text;
    const web =
      /\b(web\s*sites?|web development|web design|online store|e-?commerce)\b/i.test(
        message,
      );
    const direct =
      /\b(contact|phone number|call|email|e-mail|reach you|talk to|speak to|whatsapp|mobile number)\b/i.test(
        message,
      );
    const enquiry =
      /\b(pricing|prices?|costs?|budget|estimate|quote|proposal|hire|deadline|timeline|how much|how long)\b/i.test(
        message,
      );
    const pos =
      /\b(pos|point of sale|billing|barcode scanner|receipt printer)\b/i.test(
        message,
      );
    const service =
      pos ||
      web ||
      /\b(e-?commerce|ads|digital marketing|logos?|posters?|photography|videography)\b/i.test(
        message,
      ) ||
      /\b(web design|new site|hire|start a project|services?|films?|videos?|media production|media services|social media|podcasts?|podcasting|rebranding|rebrand|content creation|post shooting|shoot|reels?|editing|apps?|applications?|software|automation|erp|ai|crm|inventory|android|ios|tutorial|online shop|customer portal|redesign)\b/i.test(
        message,
      );
    const websiteChoice =
      web &&
      !direct &&
      !enquiry &&
      /\b(need[s]?|want|build|make|create|looking for|interested in)\b/i.test(
        message,
      ) &&
      !/\b(existing|redesign|already|new|update|revamp|rebuild|migrate)\b/i.test(
        message,
      );
    const city = /\b(coimbatore|salem|erode)\b/i
      .exec(message)?.[1]
      ?.toLowerCase();
    const quick = /^it services[.!]?$/i.test(message)
      ? "We can set up your billing counter, build an e-commerce store or create a business website. Are you trying to speed up sales, take orders online or get more enquiries?"
      : pos
        ? "We offer billing software and counter hardware, including barcode scanners and receipt printers. Open the Retail POS Suite walkthrough under Work to see seven screens, from checkout to GST reports. How many counters would you like to run?"
        : /\b(e-?commerce|online store|online shop)\b/i.test(message)
          ? "We build online stores with product variants, checkout and order tracking. Do you also sell at a physical counter?"
          : /\b(ads|paid ads?|digital marketing)\b/i.test(message)
            ? "We plan and run paid social campaigns, from creative to tracking. Are you looking for online sales, WhatsApp conversations or quote requests?"
            : /\b(logos?|posters?|branding)\b/i.test(message)
              ? "We design logos, posters and matching templates for print and social pages. Are you updating an existing identity or starting fresh?"
              : /\b(product shoots?|photography|videography)\b/i.test(message)
                ? "We shoot product photos, demonstrations and reels for stores and social channels. What do you sell and how many items need filming or photography?"
                : city &&
                    /\b(where|based|office|located|location|branch|serve|available|visit|area|service|work)\b/i.test(
                      message,
                    ) &&
                    !enquiry &&
                    !direct &&
                    !websiteChoice
                  ? "We’re based in Erode and serve clients in Coimbatore and Salem. We can review software projects remotely and plan a location shoot around your brief. Which service do you need?"
                  : /^(?:media services|social media production)[.!]?$/i.test(
                        message,
                      )
                    ? "Our social media production team handles product shoots, content, page management, paid ads, podcasts and branding. What do you want your audience to do?"
                    : /whatsapp/i.test(message) && !enquiry
                      ? "Tap WhatsApp below to open a draft with our team. You can edit it before sending."
                      : websiteChoice
                        ? "We can help with that. Are you starting a new website or updating one you already have?"
                        : /^(?:i (?:want|need|needs) (?:a )?)?new website[.!]?$/i.test(
                              message,
                            )
                          ? "What should visitors be able to do first — send an enquiry, book a visit or buy online?"
                          : /^redesign my website[.!]?$/i.test(message)
                            ? "What would you most like to improve on your current site — the design, speed or the number of enquiries?"
                            : direct && !enquiry && !service
                              ? "You can call or email our team in Erode directly. If you prefer, leave a project brief here."
                              : null;
    const result = quick
      ? { text: quick, mode: "guide", intent: true }
      : await respond(turns);
    if (!(
      direct ||
      service ||
      enquiry ||
      turns.some(
        (t) =>
          t.mine &&
          /services?|website|films?|apps?\b|software|automation|video|media production|media services|social media|podcasts?|podcasting|rebranding|rebrand|content creation|post shooting|project brief/i.test(
            t.text,
          ),
      )
    ))
      return Response.json(result);
    const d = await site();
    return Response.json({
      ...result,
      websiteChoice,
      contact: { phone: d.phone, email: d.email },
    });
  } catch {
    return Response.json(
      {
        error:
          "I can’t reach the knowledge base right now. You can still start an enquiry.",
      },
      { status: 503 },
    );
  }
}
