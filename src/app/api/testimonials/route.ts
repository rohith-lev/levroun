import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Testimonial from '@/lib/models/Testimonial';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectDB();
    const testimonials = await Testimonial.find({ isVisible: true })
      .sort({ order: 1, createdAt: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      count: testimonials.length,
      testimonials,
    });
  } catch (error: unknown) {
    console.error('Error fetching public testimonials:', error);
    const message = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json(
      {
        success: false,
        count: 0,
        testimonials: [],
        error: message,
      },
      { status: 500 }
    );
  }
}
