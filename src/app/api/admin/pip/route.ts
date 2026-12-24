import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { modelReady } from "@/lib/pip-model";
import { knowledge, source, Fact } from "@/lib/pip";
import { collection } from "@/lib/site";
export const dynamic = "force-dynamic";
export async function GET() {
  if (!(await getServerSession(authOptions)))
    return new Response(null, { status: 401 });
  const online = await modelReady();
  return Response.json({
    ...(await knowledge()),
    facts: await source(),
    online,
  });
}
export async function POST(req: Request) {
  if (!(await getServerSession(authOptions)))
    return new Response(null, { status: 401 });
  if (!req.headers.get("content-type")?.startsWith("application/json"))
    return new Response(null, { status: 415 });
  const body = await req.json();
  const { entries, revision, enabled } = body;
  if (
    !Number.isInteger(revision) ||
    revision < 0 ||
    typeof enabled !== "boolean" ||
    !Array.isArray(entries) ||
    entries.length > 100 ||
    entries.some(
      (f: Fact) =>
        typeof f?.question !== "string" ||
        !f.question.trim() ||
        f.question.length > 180 ||
        typeof f.answer !== "string" ||
        !f.answer.trim() ||
        f.answer.length > 700 ||
        typeof f.active !== "boolean",
    )
  )
    return Response.json(
      {
        error:
          "Complete each question and answer. Up to 100 entries are supported.",
      },
      { status: 400 },
    );
  const c = await collection();
  const clean = entries.map((f: Fact) => ({
    question: f.question.trim(),
    answer: f.answer.trim(),
    active: f.active,
  }));
  await c.updateOne(
    { key: "pip" },
    { $setOnInsert: { revision: 0 } },
    { upsert: true },
  );
  const r = await c.updateOne(
    { key: "pip", revision },
    {
      $set: { entries: clean, enabled, updatedAt: new Date() },
      $inc: { revision: 1 },
    },
  );
  if (!r.matchedCount)
    return Response.json(
      { error: "Another editor published changes. Reload before editing." },
      { status: 409 },
    );
  return Response.json({ revision: revision + 1 });
}
