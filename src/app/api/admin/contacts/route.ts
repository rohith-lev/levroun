import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import Contact from "@/lib/models/Contact";

export async function GET(req: Request) {
  if (!(await getServerSession(authOptions))) return Response.json({ error: "Unauthorized" }, { status: 401 });
  try {
    if (!(await connectDB())) throw Error("Unavailable");
    const q = new URL(req.url).searchParams;
    const search=(q.get("search")||"").trim().slice(0,150).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
    const status=q.get("status");
    const number=(key:string,max:number,fallback:number)=>Math.max(1,Math.min(max,parseInt(q.get(key)||"",10)||fallback));
    const page=number("page",100000,1),limit=number("limit",100,20);
    const query: Record<string,unknown>={};
    if (q.get("source")==="pip") query.source="pip";
    if(search)query.$or=["name","email","message"].map(key=>({[key]:{$regex:search,$options:"i"}}));
    if(status==="read" || status==="unread")query.status=status;
    const [contacts,total]=await Promise.all([
      Contact.find(query).sort({submittedAt:-1}).skip((page-1)*limit).limit(limit).lean(),
      Contact.countDocuments(query)
    ]);
    return Response.json({contacts,total,page,limit});
  }catch{return Response.json({error:"The enquiry inbox is unavailable."},{status:503});}
}
