/** Widths (in pixels) of the generated hero image files. */
export const HERO_WIDTHS = [640, 960, 1280, 1920];

const HERO_DEFAULT_WIDTH = 1280;

/**
 * Builds the public URL path of a hero image file.
 *
 * @param {number} width - Image width in pixels. Must be one of HERO_WIDTHS.
 * @returns {string} URL path, for example "/images/hero/hero-640.avif".
 */
export function getHeroImagePath(width) {
    return `/images/hero/hero-${width}.avif`;
}

/** Fallback image for browsers that ignore srcset. */
export const HERO_DEFAULT_SRC = getHeroImagePath(HERO_DEFAULT_WIDTH);

/** Value of the srcset attribute, for example "/images/hero/hero-640.avif 640w, ...". */
export const HERO_SRC_SET = HERO_WIDTHS
    .map((width) => `${getHeroImagePath(width)} ${width}w`)
    .join(', ');