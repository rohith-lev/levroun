import {feedConfigured,syncNow,syncStatus} from "@/lib/businessReviews";
import { updatedProduction } from "@/lib/content";
import { validEdits } from "@/lib/pages";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { collection, google } from "@/lib/site";
import { defaults, rows } from "@/lib/content";
export async function GET() {
  if (!(await getServerSession(authOptions)))
    return new Response(null, { status: 401 });
  const doc = await (await collection()).findOne({ key: "main" });
  const version = doc?.draft || doc?.live;
  if (version?.production)
    version.production = updatedProduction(version.production);
  return Response.json({
    content: Object.fromEntries(
      Object.entries(defaults).map(([k, v]) => [
        k,
        k === "gstin" ? version?.gstin || v : (version?.[k] ?? v),
      ]),
    ),
    configured: Boolean(process.env.GOOGLE_PLACES_KEY),
    feed: feedConfigured(),
    sync: await syncStatus().catch(()=>"Review sync unavailable"),
    draft: Boolean(doc?.draft),
  });
}
export async function POST(req: Request) {
  if (!(await getServerSession(authOptions)))
    return new Response(null, { status: 401 });
  if (!req.headers.get("content-type")?.startsWith("application/json"))
    return new Response(null, { status: 415 });
  const { content, mode } = await req.json();
  const bad = (error: string) => Response.json({ error }, { status: 400 });
  if(mode==="syncReviews"){
    if(!feedConfigured())return bad("Authorise Google Business Profile and configure the private review feed first.");
    try{const snapshot=await syncNow();return Response.json({message:snapshot.reviews.length+" Google reviews synced "+snapshot.checkedAt.toISOString()})}
    catch{return bad("Refresh unavailable. Check Google access and the Make scenario, or retry after a minute.")}
  }
  const data = Object.fromEntries(
    Object.keys(defaults).map((k) => [k, content?.[k]]),
  );
  for (const [key, v] of Object.entries(data))
    if (
      typeof v !== "string" ||
      (key === "pageEdits"
        ? v.length > 400000 || !validEdits(v)
        : v.length > 16000) ||
      (!v.trim() &&
        key !== "approvedCases" &&
        key !== "placeId" &&
        key !== "gstin")
    )
      return bad("Check " + key);
  if (
    data.approvedCases &&
    rows(data.approvedCases).some(
      (r) =>
        r.length !== 6 ||
        r.some((x) => !x) ||
        !["erode", "coimbatore", "salem"].includes(r[0].toLowerCase()) ||
        !/^https:\/\/[^ ]+$/.test(r[5]),
    )
  )
    return bad("Check case study city, six fields and HTTPS evidence link.");
  data.gstin = data.gstin.trim().toUpperCase();
  if (
    data.gstin &&
    !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][0-9A-Z]Z[0-9A-Z]$/.test(data.gstin)
  )
    return bad(
      "Enter the 15-character GSTIN from the registration certificate.",
    );
  if (mode === "test") {
    const p = await google(data.placeId);
    return p
      ? Response.json({
          message: p.displayName.text + " • " + p.userRatingCount + " ratings",
        })
      : bad("Check Place ID, API key, Places API (New) and billing.");
  }
  const media = (url: string) =>
    (/^\/(?:api\/media|image)\/[a-zA-Z0-9_./ -]+$/.test(url) &&
      !url.includes("..")) ||
    /^https:\/\/[a-z0-9.-]+\//i.test(url);
  if (!media(data.portrait) || rows(data.team).some((r) => !media(r[2])))
    return bad("Check team fields. Use media library paths or HTTPS URLs.");
  for (const k of ["technology", "production", "questions", "examples", "team"])
    if (rows(data[k]).some((r) => !r[0] || !r[1]))
      return bad("Check rows in " + k);
  if (!["draft", "publish", "restore"].includes(mode))
    return bad("Invalid action");
  const c = await collection();
  const old = await c.findOne({ key: "main" });
  if (mode === "restore" && !old?.previous) return bad("No previous release");
  await c.updateOne(
    { key: "main" },
    mode === "draft"
      ? { $set: { draft: data } }
      : {
          $set: {
            previous: old?.live || defaults,
            live: mode === "restore" ? old?.previous : data,
          },
          $unset: { draft: 1 },
        },
    { upsert: true },
  );
  return Response.json({
    message:
      mode === "draft"
        ? "Draft saved"
        : mode === "restore"
          ? "Previous release restored"
          : "Published",
  });
}
