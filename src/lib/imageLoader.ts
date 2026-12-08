'use client';

// next/image loader (next.config.ts → images.loaderFile). Serves pre-made sizes from /public (npm run images)
// instead of resizing on the server, which stalled on some sizes.
const CITY_WIDTHS = [480, 800, 1200];

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }): string {
  const city = src.match(/^\/images\/cities\/([a-z0-9-]+)\.webp$/);
  if (city) {
    const size = CITY_WIDTHS.find((item) => item >= width);
    return size ? `/images/cities/sizes/${city[1]}-${size}.webp` : src; // wider than 1200: the 1600px original
  }
  if (src === '/brand/greenhr-logo.png') return width <= 320 ? '/brand/greenhr-logo-320.webp' : '/brand/greenhr-logo-640.webp';
  return src;
}
