import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import Contact from '@/lib/models/Contact';

interface RouteParams {
  params: Promise<{ id: string }>;
}

// PATCH - update status
export async function PATCH(req: NextRequest, { params }: RouteParams) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  if(!/^[a-f0-9]{24}$/i.test((await params).id))return NextResponse.json({error:"Invalid ID"},{status:400});
  if(!(await connectDB().catch(()=>null)))return NextResponse.json({error:"Database unavailable"},{status:503});
  const body = await req.json().catch(()=>null);
  if (!["read","unread"].includes(body?.status))return NextResponse.json({error:"Invalid status"},{status:400});
  const contact = await Contact.findByIdAndUpdate((await params).id, { $set: {status:body.status} }, { returnDocument:"after",runValidators:true });
  if (!contact) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  return NextResponse.json({ contact });
}

// DELETE - remove contact
export async function DELETE(_req: NextRequest, { params }: RouteParams) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  if(!/^[a-f0-9]{24}$/i.test((await params).id))return NextResponse.json({error:"Invalid ID"},{status:400});
  if(!(await connectDB().catch(()=>null)))return NextResponse.json({error:"Database unavailable"},{status:503});
  const contact = await Contact.findByIdAndDelete((await params).id);
  if (!contact) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  return NextResponse.json({ ok: true });
}
