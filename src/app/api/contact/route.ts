import connectDB from "@/lib/mongodb";
import { limited } from "@/lib/pip";
import Contact from "@/lib/models/Contact";

const bad = (error: string,status = 400) => Response.json({error},{status});
export async function POST(req: Request) {
  if (!req.headers.get("content-type")?.startsWith("application/json")) return bad("Expected JSON",415);
  if (Number(req.headers.get("content-length")) > 18000) return bad("Please shorten your brief.",413);
  if (limited(req,"website-lead",8)) return bad("Please wait a minute before trying again.",429);
  const data = await req.json().catch(()=>null);
  const field = (key:string) => typeof data?.[key] === "string" ? data[key].trim() as string : "";
  const name = field("name"), email = field("email").toLowerCase(), phone=field("phone"), message=field("message"),id=field("id");
  if (!name || name.length > 100 || email.length > 254 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ||
      phone.length>30 || !message || message.length>2000 || (id && !/^[a-f0-9]{24}$/.test(id))) return bad("Check your name, email and project brief.");
  try {
    if (!(await connectDB())) throw Error("Unavailable");
    const lead={name,email,phone,message,source:"website" as const};
    const contact=id ? await Contact.findOneAndUpdate(
      {_id:id,...lead},{$setOnInsert:lead},{upsert:true,returnDocument:"after",runValidators:true}
    ) : await Contact.create(lead);
    return Response.json({success:true,data:{id:contact._id},reference:String(contact._id).slice(-8).toUpperCase()},{status:201});
  } catch {return bad("We couldn’t save your enquiry. Please retry or contact the team directly.",503);}
}
