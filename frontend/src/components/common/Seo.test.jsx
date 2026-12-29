import { describe, it, expect, vi } from 'vitest';
import { render, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';

import Seo from './Seo';

vi.mock('vite-react-ssg', async () => {
    const { Helmet } = await import('react-helmet-async');
    return { Head: Helmet };
});

const renderSeo = (props = {}) => render(
    <HelmetProvider>
        <Seo title="Test title" description="Test description" url="/privacypolicy" {...props} />
    </HelmetProvider>
);

const getContent = (selector) => document.head.querySelector(selector)?.getAttribute('content');

describe('Seo', () => {
    it('uses the default share image with its size', async () => {
        renderSeo();

        await waitFor(() => {
            expect(getContent('meta[property="og:image"]')).toBe('https://patyodklima.hu/images/og-image.jpg');
        });
        expect(getContent('meta[property="og:image:width"]')).toBe('1200');
        expect(getContent('meta[property="og:image:height"]')).toBe('630');
        expect(getContent('meta[name="twitter:card"]')).toBe('summary_large_image');
    });

    it('uses a custom image without the default image size', async () => {
        renderSeo({ image: 'https://patyodklima.hu/custom.jpg' });

        await waitFor(() => {
            expect(getContent('meta[property="og:image"]')).toBe('https://patyodklima.hu/custom.jpg');
        });
        expect(document.head.querySelector('meta[property="og:image:width"]')).toBeNull();
    });

    it('builds the canonical URL from the page path', async () => {
        renderSeo();

        await waitFor(() => {
            expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href'))
                .toBe('https://patyodklima.hu/privacypolicy');
        });
    });

    it('asks search engines not to index the page when noindex is set', async () => {
        renderSeo({ noindex: true });

        await waitFor(() => {
            expect(getContent('meta[name="robots"]')).toBe('noindex, nofollow');
        });
    });
});