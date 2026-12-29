/**
 * Cookie consent helpers and the Google Analytics loader.
 *
 * The visitor decision is saved in the "cookie_consent" cookie for 30 days.
 * Google Analytics is loaded only after the visitor accepted the cookies,
 * on every page view (not only on the click on the "accept" button).
 */

export const CONSENT_COOKIE_NAME = 'cookie_consent';
export const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;
export const GA_MEASUREMENT_ID = 'G-8ME9DQ3SZK';

const GA_SCRIPT_ID = 'gtag-script';

/**
 * Reads the saved consent decision.
 * Old cookies used the value "Patyod-Klima" for "accepted",
 * so every value except "rejected" is handled as "accepted".
 *
 * @param {string} [cookieString=document.cookie] - Raw cookie string to read from.
 * @returns {'accepted' | 'rejected' | null} The decision, or null if the visitor has not decided yet.
 */
export function readConsent(cookieString = document.cookie) {
    const entry = cookieString
        .split(';')
        .map((part) => part.trim())
        .find((part) => part.startsWith(`${CONSENT_COOKIE_NAME}=`));

    if (!entry) return null;

    const value = entry.slice(CONSENT_COOKIE_NAME.length + 1);
    return value === 'rejected' ? 'rejected' : 'accepted';
}

/**
 * Saves the visitor decision in a cookie for 30 days.
 *
 * @param {'accepted' | 'rejected'} decision - The decision to save.
 * @returns {void}
 */
export function saveConsent(decision) {
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${CONSENT_COOKIE_NAME}=${decision}; max-age=${CONSENT_MAX_AGE_SECONDS}; path=/; SameSite=Lax${secure}`;
}

/**
 * Loads Google Analytics. It is safe to call this function many times:
 * the script is added only once.
 *
 * @returns {void}
 */
export function loadAnalytics() {
    if (typeof document === 'undefined' || document.getElementById(GA_SCRIPT_ID)) return;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
        // Google Analytics needs the "arguments" object, not an array.
        window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID);

    const script = document.createElement('script');
    script.id = GA_SCRIPT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);
}