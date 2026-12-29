import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import CookiePanel from './CookiePanel';
import { CONSENT_COOKIE_NAME, readConsent, loadAnalytics } from '@/utils/cookieConsent';

// Keep the real cookie helpers, but do not add a real script to the page.
vi.mock('@/utils/cookieConsent', async (importOriginal) => ({
    ...(await importOriginal()),
    loadAnalytics: vi.fn(),
}));

const renderPanel = () => render(
    <MemoryRouter>
        <CookiePanel />
    </MemoryRouter>
);

describe('CookiePanel', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        document.cookie = `${CONSENT_COOKIE_NAME}=; max-age=0; path=/`;
    });

    it('shows the banner when the visitor has not decided yet', () => {
        const { container } = renderPanel();

        expect(container.querySelector('dialog').open).toBe(true);
        expect(loadAnalytics).not.toHaveBeenCalled();
    });

    it('saves the decision, hides the banner and loads analytics on accept', () => {
        const { container } = renderPanel();

        fireEvent.click(screen.getByRole('button', { name: 'Elfogad' }));

        expect(readConsent()).toBe('accepted');
        expect(container.querySelector('dialog').open).toBe(false);
        expect(loadAnalytics).toHaveBeenCalledTimes(1);
    });

    it('saves the decision and does not load analytics on reject', () => {
        const { container } = renderPanel();

        fireEvent.click(screen.getByRole('button', { name: 'Elutasít' }));

        expect(readConsent()).toBe('rejected');
        expect(container.querySelector('dialog').open).toBe(false);
        expect(loadAnalytics).not.toHaveBeenCalled();
    });

    it('loads analytics on a later visit when the cookies were accepted', () => {
        document.cookie = `${CONSENT_COOKIE_NAME}=accepted; path=/`;

        const { container } = renderPanel();

        expect(container.querySelector('dialog').open).toBe(false);
        expect(loadAnalytics).toHaveBeenCalledTimes(1);
    });

    it('treats the legacy cookie value as accepted', () => {
        document.cookie = `${CONSENT_COOKIE_NAME}=Patyod-Klima; path=/`;

        renderPanel();

        expect(loadAnalytics).toHaveBeenCalledTimes(1);
    });

    it('stays hidden and keeps analytics off on a later visit after a rejection', () => {
        document.cookie = `${CONSENT_COOKIE_NAME}=rejected; path=/`;

        const { container } = renderPanel();

        expect(container.querySelector('dialog').open).toBe(false);
        expect(loadAnalytics).not.toHaveBeenCalled();
    });
});