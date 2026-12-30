import { describe, it, expect, vi, beforeEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cwd } from 'node:process';
import vm from 'node:vm';

const KILL_SWITCH_SOURCE = readFileSync(resolve(cwd(), 'public/sw.js'), 'utf-8');

const SCOPE = 'https://patyodklima.hu/';
const LEGACY_PRECACHE = `workbox-precache-v2-${SCOPE}`;
const LEGACY_RUNTIME = `workbox-runtime-${SCOPE}`;
const ADMIN_PRECACHE = `workbox-precache-v2-${SCOPE}admin/`;

/**
 * Runs the kill switch file in an isolated context with a fake service worker environment.
 *
 * @param {string[]} cacheNames - Caches that exist in the fake Cache Storage.
 * @returns {{ listeners: object, storage: Set<string>, self: object, windowClient: object }} The fake environment.
 */
function runKillSwitch(cacheNames) {
    const listeners = {};
    const storage = new Set(cacheNames);
    const windowClient = { url: `${SCOPE}admin/`, navigate: vi.fn() };

    const fakeSelf = {
        registration: { scope: SCOPE, unregister: vi.fn().mockResolvedValue(true) },
        skipWaiting: vi.fn(),
        clients: { matchAll: vi.fn().mockResolvedValue([windowClient]) },
        addEventListener: (type, handler) => {
            listeners[type] = handler;
        },
    };
    const fakeCaches = {
        keys: vi.fn(async () => [...storage]),
        delete: vi.fn(async (name) => storage.delete(name)),
    };

    vm.runInNewContext(KILL_SWITCH_SOURCE, { self: fakeSelf, caches: fakeCaches });

    return { listeners, storage, self: fakeSelf, windowClient };
}

/**
 * Fires the activate event and waits for the work that was passed to event.waitUntil.
 *
 * @param {object} listeners - Event listeners registered by the kill switch.
 * @returns {Promise<void>} Resolves when the activation work is done.
 */
async function activate(listeners) {
    let pending;
    listeners.activate({ waitUntil: (promise) => { pending = promise; } });
    await pending;
}

describe('service worker kill switch', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('takes over immediately on install', () => {
        const { listeners, self } = runKillSwitch([]);

        listeners.install();

        expect(self.skipWaiting).toHaveBeenCalledTimes(1);
    });

    it('deletes only the caches of the legacy worker', async () => {
        const { listeners, storage } = runKillSwitch([
            LEGACY_PRECACHE,
            LEGACY_RUNTIME,
            ADMIN_PRECACHE,
            'unrelated-cache',
        ]);

        await activate(listeners);

        expect([...storage]).toEqual([ADMIN_PRECACHE, 'unrelated-cache']);
    });

    it('keeps every cache when no legacy cache exists', async () => {
        const { listeners, storage } = runKillSwitch([ADMIN_PRECACHE]);

        await activate(listeners);

        expect([...storage]).toEqual([ADMIN_PRECACHE]);
    });

    it('unregisters itself and reloads the open pages', async () => {
        const { listeners, self, windowClient } = runKillSwitch([LEGACY_PRECACHE]);

        await activate(listeners);

        expect(self.registration.unregister).toHaveBeenCalledTimes(1);
        expect(self.clients.matchAll).toHaveBeenCalledWith({ type: 'window' });
        expect(windowClient.navigate).toHaveBeenCalledWith(windowClient.url);
    });
});