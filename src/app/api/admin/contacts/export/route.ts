import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import Contact from "@/lib/models/Contact";
function cell(value:string="") {
  const text=/^\s*[=+@-]|^[\r\n\t]/.test(value)?"'"+value:value;
  return '"'+text.replaceAll('"','""')+'"';
}
export async function GET() {
  if (!(await getServerSession(authOptions))) return Response.json({error:"Unauthorized"},{status:401});
  try {
    if(!(await connectDB()))throw Error("Unavailable");
    const contacts=await Contact.find().sort({submittedAt:-1}).lean();
    const csv=["Name,Email,Phone,Message,Source,Status,Submitted At",
      ...contacts.map(c=>[c.name,c.email,c.phone,c.message,c.source||"website",c.status,new Date(c.submittedAt).toISOString()].map(cell).join(","))
    ].join("\r\n");
    return new Response("\uFEFF"+csv,{headers:{"Content-Type":"text/csv; charset=utf-8","Content-Disposition":"attachment; filename=levroun-enquiries.csv","Cache-Control":"private, no-store"}});
  }catch{return Response.json({error:"Enquiry export unavailable"},{status:503});}
}
