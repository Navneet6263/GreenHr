import type { Metadata } from 'next';
import { BRAND } from './site';

/** Next.js replaces (not merges) a parent's openGraph, so every page that sets its own must repeat the shared fields. */
export const og = (title: string, description: string, url: string): Metadata['openGraph'] => ({
  title, description, url, siteName: BRAND.name, type: 'website', locale: 'en_IN',
  images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: title }],
});
