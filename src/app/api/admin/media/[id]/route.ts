import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import MediaAsset from '@/lib/models/MediaAsset';
import {collection} from "@/lib/site";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function DELETE(_req: NextRequest, { params }: RouteParams) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  await connectDB();
  const doc=await (await collection()).findOne({key:"main"});if(JSON.stringify(doc).includes("/api/media/"+(await params).id))return NextResponse.json({error:"Used in a saved page or previous release"},{status:409});
  const asset = await MediaAsset.findByIdAndDelete((await params).id);
  if (!asset) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  return NextResponse.json({ ok: true });
}
