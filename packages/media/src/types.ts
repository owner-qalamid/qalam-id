export interface MediaUploadOptions {
  folder?: string;
  tags?: string[];
  transformation?: string[];
  alt?: string;
  title?: string;
  caption?: string;
}

export interface MediaResult {
  url: string;
  publicId: string;
  width: number;
  height: number;
  format: string;
  bytes: number;
  alt?: string;
  title?: string;
}

export interface MediaTransformOptions {
  width?: number;
  height?: number;
  quality?: number | 'auto';
  format?: 'auto' | 'webp' | 'avif' | 'png' | 'jpg';
  crop?: 'fill' | 'fit' | 'scale' | 'crop' | 'thumb';
  gravity?: 'auto' | 'face' | 'center';
}
