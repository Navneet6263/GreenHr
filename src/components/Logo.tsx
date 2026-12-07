import Image from 'next/image';

// Official GreenHR wordmark (public/brand/greenhr-logo.png, 1200 × 214, transparent background).
const RATIO = 1200 / 214;

/** The logo. On dark backgrounds it sits on a white pill so the teal stays readable. */
export function Logo({ height = 30, onDark = false, priority = false }: { height?: number; onDark?: boolean; priority?: boolean }) {
  const image = <Image src="/brand/greenhr-logo.png" alt="GreenHR" width={Math.round(height * RATIO)} height={height} priority={priority} className="h-auto w-auto" style={{ height }} />;
  return onDark ? <span className="inline-flex rounded-xl bg-white px-3 py-2 shadow-sm">{image}</span> : image;
}
