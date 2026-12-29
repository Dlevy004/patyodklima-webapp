import { PRERENDERED_ROUTES } from '@/config/prerenderedRoutes';

/**
 * Removes trailing slashes from a path. The root path stays "/".
 *
 * @param {string} pathname - URL path, for example "/privacypolicy/".
 * @returns {string} The path without trailing slashes.
 */
export function normalizePath(pathname) {
    const trimmed = pathname.replace(/\/+$/, '');
    return trimmed === '' ? '/' : trimmed;
}

/**
 * Checks if static HTML exists for the given path.
 *
 * @param {string} pathname - URL path.
 * @returns {boolean} True if the path is prerendered at build time.
 */
export function isPrerenderedPath(pathname) {
    return PRERENDERED_ROUTES.includes(normalizePath(pathname));
}

/**
 * Prepares the browser before vite-react-ssg starts the app.
 *
 * 1. vite-react-ssg adds a loader to every route of a prerendered page. The loader downloads
 *    "static-loader-data-manifest-<build hash>.json" before hydration. This app has no route loaders,
 *    so an empty manifest is set and the download is skipped. If the HTML on the screen is older
 *    than the files on the server, that download returns the SPA fallback HTML and
 *    `response.json()` throws "Unexpected token '<'".
 * 2. For URLs without prerendered HTML (for example /admin), the SPA fallback serves the home page
 *    HTML. It is removed here, so React renders from scratch and does not hydrate wrong HTML.
 *
 * Nothing happens outside the browser (for example during the static build).
 *
 * @param {Window} [win=globalThis.window] - The browser window.
 * @returns {void}
 */
export function prepareClientRender(win = globalThis.window) {
    if (!win) return;

    win.__VITE_REACT_SSG_STATIC_LOADER_MANIFEST__ = {};

    if (isPrerenderedPath(win.location.pathname)) return;

    const root = win.document.getElementById('root');
    if (!root) return;

    root.removeAttribute('data-server-rendered');
    root.replaceChildren();
}