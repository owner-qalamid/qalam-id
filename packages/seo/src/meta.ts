import type { Metadata } from 'next';
import type { SEOConfig } from './types';
import { APP_URL } from '@qalam/utils';

export function buildMetadata(config: SEOConfig): Metadata {
  const {
    title,
    description,
    canonical,
    ogImage,
    ogType = 'website',
    noindex = false,
    keywords,
  } = config;

  const url = canonical || APP_URL;
  const imageUrl = ogImage || `${APP_URL}/og-default.png`;

  return {
    title,
    description,
    keywords,
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: ogType,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
      siteName: 'Qalam.id',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
}
