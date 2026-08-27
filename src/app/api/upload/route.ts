import { NextRequest, NextResponse } from 'next/server';
import { getUploadService } from '@/lib/upload-service';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded.' }, { status: 400 });
    }

    // Validate type
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: `Invalid file type: ${file.type}. Only JPEG, PNG, WEBP, and GIF are allowed.` },
        { status: 400 }
      );
    }

    // Validate size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: `File size exceeds the 5MB limit. Your file is ${(file.size / (1024 * 1024)).toFixed(2)}MB.` },
        { status: 400 }
      );
    }

    const uploadService = getUploadService();
    const result = await uploadService.upload(file);

    return NextResponse.json({
      success: true,
      url: result.url,
      publicId: result.publicId || '',
    });
  } catch (error) {
    console.error('API upload error:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred during photo upload.';
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
