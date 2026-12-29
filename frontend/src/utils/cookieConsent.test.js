import { describe, it, expect, beforeEach, afterEach } from 'vitest';

import {
    CONSENT_COOKIE_NAME,
    GA_MEASUREMENT_ID,
    readConsent,
    saveConsent,
    loadAnalytics,
} from './cookieConsent';

const resetEnvironment = () => {
    document.cookie = `${CONSENT_COOKIE_NAME}=; max-age=0; path=/`;
    document.getElementById('gtag-script')?.remove();
    delete window.gtag;
    delete window.dataLayer;
};

describe('cookieConsent', () => {
    beforeEach(resetEnvironment);
    afterEach(resetEnvironment);

    describe('readConsent', () => {
        it('returns null when there is no consent cookie', () => {
            expect(readConsent('')).toBeNull();
            expect(readConsent('theme=dark')).toBeNull();
        });

        it('returns "accepted" for the accepted value', () => {
            expect(readConsent('cookie_consent=accepted')).toBe('accepted');
        });

        it('returns "accepted" for the legacy value from old cookies', () => {
            expect(readConsent('cookie_consent=Patyod-Klima')).toBe('accepted');
        });

        it('returns "rejected" for the rejected value', () => {
            expect(readConsent('cookie_consent=rejected')).toBe('rejected');
        });

        it('finds the cookie between other cookies', () => {
            expect(readConsent('a=1; cookie_consent=rejected; b=2')).toBe('rejected');
        });

        it('ignores cookies with a similar name', () => {
            expect(readConsent('cookie_consent_old=rejected')).toBeNull();
        });

        it('reads document.cookie by default', () => {
            saveConsent('rejected');

            expect(readConsent()).toBe('rejected');
        });
    });

    describe('saveConsent', () => {
        it('stores the decision in a cookie', () => {
            saveConsent('accepted');

            expect(document.cookie).toContain('cookie_consent=accepted');
        });
    });

    describe('loadAnalytics', () => {
        it('adds the Google Analytics script only once', () => {
            loadAnalytics();
            loadAnalytics();

            const scripts = document.querySelectorAll('script#gtag-script');
            expect(scripts).toHaveLength(1);
            expect(scripts[0].src).toContain(`id=${GA_MEASUREMENT_ID}`);
        });

        it('queues the "js" and "config" commands in the dataLayer', () => {
            loadAnalytics();

            expect(window.dataLayer).toHaveLength(2);
            expect(Array.from(window.dataLayer[0])).toEqual(['js', expect.any(Date)]);
            expect(Array.from(window.dataLayer[1])).toEqual(['config', GA_MEASUREMENT_ID]);
        });
    });
});