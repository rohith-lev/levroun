import { limited } from "@/lib/pip";
import Contact from "@/lib/models/Contact";
import connectDB from "@/lib/mongodb";
export async function POST(req: Request) {
  const fail = (error: string, status = 400) =>
    Response.json({ error }, { status });
  if (limited(req, "pip-lead", 6))
    return fail("Please wait a minute and try again.", 429);
  if (
    !req.headers.get("content-type")?.includes("application/json") ||
    Number(req.headers.get("content-length")) > 12000
  )
    return fail("Invalid request.");
  try {
    const b = await req.json();
    const field = (k: string) => (typeof b[k] === "string" ? b[k].trim() : "");
    const name = field("name"),
      email = field("email"),
      phone = field("phone"),
      brief = field("brief"),
      budget = field("budget"),
      timeline = field("timeline"),
      service = field("service"),
      id = field("id");
    if (
      b.confirm !== true ||
      !/^\w{24}$/.test(id) ||
      !/^[a-f0-9]+$/.test(id) ||
      !name ||
      name.length > 100 ||
      email.length > 150 ||
      !/^\S+@[^@\s]+\.[^@\s]+$/.test(email) ||
      phone.length > 30 ||
      !brief ||
      brief.length > 1500 ||
      service.length > 70 ||
      !service ||
      budget.length > 80 ||
      timeline.length > 100
    )
      return fail("Check your name, email and project details.");
    if (!(await connectDB())) throw Error();
    const message = [
      "Pip enquiry · " + service,
      brief,
      budget && "Budget: " + budget,
      timeline && "Timeline: " + timeline,
    ]
      .filter(Boolean)
      .join("\n");
    const contact = await Contact.findOneAndUpdate(
      { _id: id, source: "pip", email, name, message, phone },
      { $setOnInsert: { name, email, phone, message, source: "pip" } },
      { upsert: true, returnDocument: "after", runValidators: true },
    );
    return Response.json({
      saved: true,
      reference: String(contact._id).slice(-8).toUpperCase(),
    });
  } catch {
    return fail(
      "I couldn’t save this enquiry. Your details are still here. Try again or use Contact.",
      503,
    );
  }
}
