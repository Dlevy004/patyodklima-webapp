import { describe, it, expect } from 'vitest';
import { render, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';

import BusinessSchema from './BusinessSchema';

const findSchema = () => {
    const script = document.querySelector('script[type="application/ld+json"]');
    return script ? JSON.parse(script.textContent) : null;
};

describe('BusinessSchema', () => {
    it('adds valid business data with absolute image URLs', async () => {
        render(
            <HelmetProvider>
                <BusinessSchema />
            </HelmetProvider>
        );

        await waitFor(() => expect(findSchema()).not.toBeNull());

        const schema = findSchema();
        expect(schema['@type']).toBe('HVACBusiness');
        expect(schema.image).toBe('https://patyodklima.hu/images/og-image.jpg');
        expect(schema.logo).toMatch(/^https:\/\/patyodklima\.hu\//);
        expect(typeof schema.image).toBe('string');
    });
});