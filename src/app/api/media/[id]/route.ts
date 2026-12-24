import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import MediaAsset from '@/lib/models/MediaAsset';
import mongoose from 'mongoose';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    // Check if valid ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return new NextResponse('Invalid ID', { status: 400 });
    }

    await connectDB();
    const asset = await MediaAsset.findById(id);

    if (!asset || !asset.data) {
      return new NextResponse('Not found', { status: 404 });
    }

    const bytes=new Uint8Array(asset.data),length=bytes.byteLength
    const headers=new Headers({'Content-Type':asset.mimeType,'Accept-Ranges':'bytes','X-Content-Type-Options':'nosniff','Cache-Control':'public,max-age=31536000,immutable'})
    const range=req.headers.get('range')
    if(range){
    const parts=/^bytes=(\d*)-(\d*)$/.exec(range)
    const start=parts?.[1]?Number(parts[1]):Math.max(0,length-Number(parts?.[2]||0))
    const end=parts?.[1]&&parts[2]?Math.min(length-1,Number(parts[2])):length-1
    if(!parts||start>end||start>=length)return new NextResponse(null,{status:416,headers:{'Content-Range':'bytes */'+length}})
    headers.set('Content-Range','bytes '+start+'-'+end+'/'+length)
    headers.set('Content-Length',String(end-start+1))
    return new NextResponse(bytes.slice(start,end+1),{status:206,headers})
    }
    headers.set('Content-Length',String(length))
    return new NextResponse(bytes,{headers})
  } catch (error) {
    console.error('[Media GET]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}
