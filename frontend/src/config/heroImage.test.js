import { describe, it, expect } from 'vitest';

import { HERO_WIDTHS, HERO_DEFAULT_SRC, HERO_SRC_SET, getHeroImagePath } from './heroImage';

describe('heroImage config', () => {
    it('builds the path of an image from its width', () => {
        expect(getHeroImagePath(640)).toBe('/images/hero/hero-640.avif');
    });

    it('lists every width in the srcset', () => {
        const entries = HERO_SRC_SET.split(', ');

        expect(entries).toHaveLength(HERO_WIDTHS.length);
        HERO_WIDTHS.forEach((width, index) => {
            expect(entries[index]).toBe(`${getHeroImagePath(width)} ${width}w`);
        });
    });

    it('uses one of the generated files as the default source', () => {
        expect(HERO_SRC_SET).toContain(HERO_DEFAULT_SRC);
    });
});