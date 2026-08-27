import fs from 'fs/promises';
import path from 'path';

export interface UploadResult {
  url: string;
  publicId?: string;
}

export interface IUploadService {
  upload(file: File): Promise<UploadResult>;
}

class LocalUploadService implements IUploadService {
  async upload(file: File): Promise<UploadResult> {
    try {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      // Create public/uploads directory if it doesn't exist
      const uploadDir = path.join(process.cwd(), 'public', 'uploads');
      await fs.mkdir(uploadDir, { recursive: true });

      // Generate a clean safe filename
      const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
      const filename = `${Date.now()}_${safeName}`;
      const filepath = path.join(uploadDir, filename);

      await fs.writeFile(filepath, buffer);

      return {
        url: `/uploads/${filename}`,
        publicId: filename,
      };
    } catch (error) {
      console.error('Local upload error:', error);
      throw new Error('Failed to save file locally');
    }
  }
}

class CloudinaryUploadService implements IUploadService {
  async upload(file: File): Promise<UploadResult> {
    const apiKey = process.env.UPLOAD_API_KEY;
    const apiSecret = process.env.UPLOAD_API_SECRET;
    const cloudName = process.env.UPLOAD_PROVIDER_CLOUD_NAME || 'rakhi-surprise';

    if (!apiKey || !apiSecret) {
      console.warn('Cloudinary keys missing. Falling back to local storage.');
      const localService = new LocalUploadService();
      return localService.upload(file);
    }

    try {
      // Cloudinary upload requires uploading via signature or form data API.
      // We will perform a standard direct API request to Cloudinary endpoint.
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', 'ml_default'); // or custom preset
      formData.append('folder', 'rakhi');

      const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`Cloudinary upload failed: ${errText}`);
      }

      const data = await response.json();
      return {
        url: data.secure_url,
        publicId: data.public_id,
      };
    } catch (error) {
      console.error('Cloudinary upload error:', error);
      // Fallback to local storage for local development
      console.warn('Cloudinary upload failed. Falling back to local storage.');
      const localService = new LocalUploadService();
      return localService.upload(file);
    }
  }
}

export function getUploadService(): IUploadService {
  const provider = process.env.UPLOAD_PROVIDER;
  if (provider === 'cloudinary') {
    return new CloudinaryUploadService();
  }
  return new LocalUploadService();
}
