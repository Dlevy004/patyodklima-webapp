import { describe, it, expect, beforeEach } from 'vitest';

import { normalizePath, isPrerenderedPath, prepareClientRender } from './prerender';

const createWindow = (pathname) => ({ location: { pathname }, document });

describe('prerender', () => {
    describe('normalizePath', () => {
        it('removes trailing slashes', () => {
            expect(normalizePath('/privacypolicy/')).toBe('/privacypolicy');
        });

        it('keeps the root path', () => {
            expect(normalizePath('/')).toBe('/');
            expect(normalizePath('//')).toBe('/');
        });
    });

    describe('isPrerenderedPath', () => {
        it('returns true for prerendered routes, with or without a trailing slash', () => {
            expect(isPrerenderedPath('/')).toBe(true);
            expect(isPrerenderedPath('/privacypolicy')).toBe(true);
            expect(isPrerenderedPath('/privacypolicy/')).toBe(true);
        });

        it('returns false for other routes', () => {
            expect(isPrerenderedPath('/admin')).toBe(false);
            expect(isPrerenderedPath('/admin/clients')).toBe(false);
            expect(isPrerenderedPath('/does-not-exist')).toBe(false);
        });
    });

    describe('prepareClientRender', () => {
        beforeEach(() => {
            document.body.innerHTML = '<div id="root" data-server-rendered="true"><p>home page html</p></div>';
        });

        it('sets an empty loader manifest, so no file is downloaded', () => {
            const win = createWindow('/');

            prepareClientRender(win);

            expect(win.__VITE_REACT_SSG_STATIC_LOADER_MANIFEST__).toEqual({});
        });

        it('keeps the prerendered HTML on a prerendered path', () => {
            prepareClientRender(createWindow('/privacypolicy'));

            const root = document.getElementById('root');
            expect(root.getAttribute('data-server-rendered')).toBe('true');
            expect(root.textContent).toBe('home page html');
        });

        it('clears the fallback HTML on a path without prerendered HTML', () => {
            prepareClientRender(createWindow('/admin/clients'));

            const root = document.getElementById('root');
            expect(root.hasAttribute('data-server-rendered')).toBe(false);
            expect(root.childNodes).toHaveLength(0);
        });

        it('does nothing when the root element is missing', () => {
            document.body.innerHTML = '';

            expect(() => prepareClientRender(createWindow('/admin'))).not.toThrow();
        });

        it('does nothing when there is no window', () => {
            expect(() => prepareClientRender(null)).not.toThrow();
        });
    });
});