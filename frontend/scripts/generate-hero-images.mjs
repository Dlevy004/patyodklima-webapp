/**
 * Generates the responsive hero images and the social share image from one source file.
 *
 * Usage (from the frontend folder): npm run images
 * Source: scripts/source/heroImg.avif
 * Output: public/images/hero/hero-<width>.avif and public/images/og-image.jpg
 */
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import sharp from 'sharp';

import { HERO_WIDTHS, getHeroImagePath } from '../src/config/heroImage.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '../public');
const SOURCE_FILE = path.resolve(__dirname, 'source/heroImg.avif');
const SHARE_IMAGE_FILE = path.join(PUBLIC_DIR, 'images/og-image.jpg');

/**
 * Creates one AVIF file for every width in HERO_WIDTHS.
 *
 * @returns {Promise<void>} Resolves when all files are written.
 */
async function generateHeroImages() {
    const { width: sourceWidth } = await sharp(SOURCE_FILE).metadata();

    for (const width of HERO_WIDTHS) {
        const outputFile = path.join(PUBLIC_DIR, getHeroImagePath(width));
        await mkdir(path.dirname(outputFile), { recursive: true });

        const info = await sharp(SOURCE_FILE)
            .resize({ width, withoutEnlargement: true })
            .avif({ quality: 50, effort: 6 })
            .toFile(outputFile);

        const warning = sourceWidth < width ? ` (source is only ${sourceWidth}px wide)` : '';
        console.log(`hero-${width}.avif: ${info.width}x${info.height}, ${Math.round(info.size / 1024)} KiB${warning}`);
    }
}

/**
 * Creates the 1200x630 JPEG used for og:image (social media does not support AVIF).
 *
 * @returns {Promise<void>} Resolves when the file is written.
 */
async function generateShareImage() {
    await mkdir(path.dirname(SHARE_IMAGE_FILE), { recursive: true });

    const info = await sharp(SOURCE_FILE)
        .resize(1200, 630, { fit: 'cover', position: 'center' })
        .jpeg({ quality: 82, mozjpeg: true })
        .toFile(SHARE_IMAGE_FILE);

    console.log(`og-image.jpg: ${info.width}x${info.height}, ${Math.round(info.size / 1024)} KiB`);
}

await generateHeroImages();
await generateShareImage();