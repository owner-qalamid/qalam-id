import type { MediaTransformOptions } from './types';

export function getOptimizedUrl(
  publicId: string,
  options: MediaTransformOptions = {}
): string {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME!;
  const {
    width = 'auto',
    height = 'auto',
    quality = 'auto',
    format = 'auto',
    crop = 'fill',
    gravity = 'auto',
  } = options as Record<string, string>;

  const transforms = [
    `c_${crop}`,
    width !== 'auto' ? `w_${width}` : null,
    height !== 'auto' ? `h_${height}` : null,
    `f_${format}`,
    `q_${quality}`,
    `g_${gravity}`,
  ]
    .filter(Boolean)
    .join(',');

  return `https://res.cloudinary.com/${cloudName}/image/upload/${transforms}/${publicId}`;
}

export function getBlurPlaceholder(publicId: string): string {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME!;
  return `https://res.cloudinary.com/${cloudName}/image/upload/e_blur:1000,q_1,f_auto/${publicId}`;
}
