import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import PopupCampaign from '@/lib/models/PopupCampaign';

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PATCH(req: NextRequest, { params }: RouteParams) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  await connectDB();
  const body = await req.json();

  if (body.startDate === '') body.startDate = null;
  if (body.endDate === '') body.endDate = null;

  const popup = await PopupCampaign.findByIdAndUpdate((await params).id, body, { new: true });
  if (!popup) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  return NextResponse.json({ popup });
}

export async function DELETE(_req: NextRequest, { params }: RouteParams) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  await connectDB();
  await PopupCampaign.findByIdAndDelete((await params).id);
  return NextResponse.json({ ok: true });
}
