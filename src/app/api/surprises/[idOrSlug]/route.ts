import { NextRequest, NextResponse } from 'next/server';
import { dbConnect } from '@/lib/mongodb';
import Surprise from '@/models/Surprise';
import { SurpriseInputSchema } from '@/lib/validations';
import mongoose from 'mongoose';

interface RouteParams {
  params: Promise<{ idOrSlug: string }>;
}

export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    const { idOrSlug } = await params;
    await dbConnect();

    let surprise = null;

    if (mongoose.Types.ObjectId.isValid(idOrSlug)) {
      surprise = await Surprise.findById(idOrSlug);
    } else {
      // If it is a slug, we search by slug
      surprise = await Surprise.findOne({ slug: idOrSlug });
    }

    if (!surprise) {
      return NextResponse.json({ error: 'Surprise not found.' }, { status: 404 });
    }

    // If accessed as a slug (recipient experience), restrict view if not published, unless preview mode is active
    const isSlug = !mongoose.Types.ObjectId.isValid(idOrSlug);
    const searchParams = req.nextUrl.searchParams;
    const isPreview = searchParams.get('preview') === 'true';

    if (isSlug && surprise.status !== 'published' && !isPreview) {
      return NextResponse.json({ error: 'This surprise has not been published yet.' }, { status: 403 });
    }

    // Format safe response (exclude version key, internal fields)
    const safeData = {
      _id: surprise._id.toString(),
      slug: surprise.slug,
      creator: { name: surprise.creator.name },
      recipient: { name: surprise.recipient.name, type: surprise.recipient.type },
      note: surprise.note,
      rakhiTemplate: surprise.rakhiTemplate,
      virtualGift: surprise.virtualGift,
      photos: surprise.photos.map((p) => ({
        url: p.url,
        order: p.order,
        alt: p.alt || '',
      })),
      status: surprise.status,
      createdAt: surprise.createdAt,
    };

    return NextResponse.json({
      success: true,
      data: safeData,
    });
  } catch (error) {
    console.error('API get surprise error:', error);
    return NextResponse.json({ error: 'Server error retrieving surprise.' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: RouteParams) {
  try {
    const { idOrSlug } = await params;
    await dbConnect();

    if (!mongoose.Types.ObjectId.isValid(idOrSlug)) {
      return NextResponse.json({ error: 'Invalid ID format for updates.' }, { status: 400 });
    }

    const body = await req.json();

    const validation = SurpriseInputSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        {
          error: 'Validation failed',
          details: validation.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const updatedSurprise = await Surprise.findByIdAndUpdate(
      idOrSlug,
      { $set: validation.data },
      { new: true, runValidators: true }
    );

    if (!updatedSurprise) {
      return NextResponse.json({ error: 'Surprise not found or cannot be updated.' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: updatedSurprise,
    });
  } catch (error) {
    console.error('API update surprise error:', error);
    return NextResponse.json({ error: 'Server error updating surprise.' }, { status: 500 });
  }
}
