import { NextRequest, NextResponse } from 'next/server';
import { dbConnect } from '@/lib/mongodb';
import Surprise from '@/models/Surprise';
import { SurpriseInputSchema } from '@/lib/validations';
import crypto from 'crypto';

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();

    // Validate body using Zod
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

    const { creator, recipient, note, rakhiTemplate, virtualGift, photos, status } = validation.data;

    // Generate a temporary draft slug to fulfill DB constraint
    const draftSlug = `draft-${crypto.randomBytes(8).toString('hex')}`;

    const newSurprise = new Surprise({
      slug: draftSlug,
      creator,
      recipient,
      note,
      rakhiTemplate,
      virtualGift,
      photos,
      status,
    });

    await newSurprise.save();

    return NextResponse.json({
      success: true,
      data: newSurprise,
    });
  } catch (error) {
    console.error('API create surprise error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred while creating the surprise.' },
      { status: 500 }
    );
  }
}
