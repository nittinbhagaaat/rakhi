import { NextRequest, NextResponse } from 'next/server';
import { dbConnect } from '@/lib/mongodb';
import Surprise from '@/models/Surprise';
import { generateSlug } from '@/lib/slug';
import mongoose from 'mongoose';

interface RouteParams {
  params: Promise<{ idOrSlug: string }>;
}

export async function POST(req: NextRequest, { params }: RouteParams) {
  try {
    const { idOrSlug } = await params;
    await dbConnect();

    if (!mongoose.Types.ObjectId.isValid(idOrSlug)) {
      return NextResponse.json({ error: 'Invalid surprise ID format.' }, { status: 400 });
    }

    const surprise = await Surprise.findById(idOrSlug);
    if (!surprise) {
      return NextResponse.json({ error: 'Surprise not found.' }, { status: 404 });
    }

    // Generate slug if it's currently a draft or placeholder
    let finalSlug = surprise.slug;
    if (surprise.status !== 'published' || surprise.slug.startsWith('draft-')) {
      let isUnique = false;
      let attempts = 0;

      while (!isUnique && attempts < 5) {
        finalSlug = generateSlug(surprise.creator.name, surprise.recipient.name);
        const existing = await Surprise.findOne({ slug: finalSlug });
        if (!existing) {
          isUnique = true;
        }
        attempts++;
      }

      if (!isUnique) {
        // Fallback with timestamp suffix to guarantee uniqueness
        finalSlug = `${finalSlug}-${Date.now()}`;
      }
    }

    surprise.slug = finalSlug;
    surprise.status = 'published';
    await surprise.save();

    return NextResponse.json({
      success: true,
      data: surprise,
    });
  } catch (error) {
    console.error('API publish surprise error:', error);
    return NextResponse.json({ error: 'Server error publishing surprise.' }, { status: 500 });
  }
}
