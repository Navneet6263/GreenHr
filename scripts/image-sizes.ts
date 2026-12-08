// npm run images: makes the resized copies that src/lib/imageLoader.ts serves, so the server never resizes images
// at request time (Next's on-demand optimizer stalled on some sizes). Run again after adding or replacing a photo.
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const root = join(import.meta.dirname, '..', 'public');
export const CITY_WIDTHS = [480, 800, 1200];

const cities = join(root, 'images', 'cities');
for (const file of (await readdir(cities)).filter((name) => name.endsWith('.webp'))) {
  for (const width of CITY_WIDTHS) {
    await sharp(join(cities, file)).resize({ width }).webp({ quality: 72 }).toFile(join(cities, 'sizes', file.replace('.webp', `-${width}.webp`)));
  }
}
const logo = join(root, 'brand', 'greenhr-logo.png');
for (const width of [320, 640]) await sharp(logo).resize({ width }).webp({ quality: 90, alphaQuality: 100 }).toFile(join(root, 'brand', `greenhr-logo-${width}.webp`));
console.log('image sizes written');
