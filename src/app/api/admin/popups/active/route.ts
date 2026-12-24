import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import PopupCampaign from '@/lib/models/PopupCampaign';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

// Public endpoint - no auth needed
export async function GET() {
  if (!(await connectDB().catch(() => null))) return NextResponse.json({ popup: null });
  const now = new Date();
  // Start of current day for end-date comparisons (to ensure campaigns remain active through their end date)
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const popup = await PopupCampaign.findOne({
    isActive: true,
    $or: [
      { startDate: { $lte: now } },
      { startDate: null },
      { startDate: { $exists: false } },
    ],
    $and: [
      {
        $or: [
          { endDate: { $gte: startOfToday } },
          { endDate: null },
          { endDate: { $exists: false } },
        ],
      },
    ],
  })
    .sort({ updatedAt: -1, createdAt: -1 })
    .lean();

  return NextResponse.json({ popup: popup ?? null });
}

