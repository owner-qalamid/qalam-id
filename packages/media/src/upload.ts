import type { MediaUploadOptions, MediaResult } from './types';

export async function uploadToCloudinary(
  file: File | Buffer | string,
  options: MediaUploadOptions = {}
): Promise<MediaResult> {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME!;
  const apiKey = process.env.CLOUDINARY_API_KEY!;
  const apiSecret = process.env.CLOUDINARY_API_SECRET!;

  // TODO: Implement actual Cloudinary upload
  // This is a stub for FASE 0
  console.log('Upload to Cloudinary:', { cloudName, apiKey: apiKey.slice(0, 4) + '...', options });

  return {
    url: `https://res.cloudinary.com/${cloudName}/image/upload/placeholder`,
    publicId: 'placeholder',
    width: 0,
    height: 0,
    format: 'webp',
    bytes: 0,
    alt: options.alt,
    title: options.title,
  };
}
