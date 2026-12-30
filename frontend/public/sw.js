/**
 * Kill switch for the old public service worker (scope "/").
 *
 * The old worker was registered on every page and cached prerendered HTML. After a deploy,
 * that stale HTML asked for files that no longer existed. Browsers that still have the old
 * worker download this file instead, so the worker removes its own caches and itself,
 * and then reloads the open pages.
 *
 * The admin worker is a different file (admin-sw.js) with a different scope. It is not
 * affected, and its caches are kept on purpose: Cache Storage is shared by the whole origin,
 * so only the caches of the legacy worker may be deleted.
 *
 * Keep this file for a few months, then it can be deleted.
 */

self.addEventListener('install', () => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(removeOldWorker());
});

/**
 * Lists the caches that the legacy worker created. Workbox adds the registration scope
 * to every cache name, so the admin worker (scope "/admin/") has different cache names.
 *
 * @returns {string[]} Names of the legacy precache and runtime caches.
 */
function getLegacyCacheNames() {
    const { scope } = self.registration;
    return [`workbox-precache-v2-${scope}`, `workbox-runtime-${scope}`];
}

/**
 * Deletes the legacy caches, unregisters this worker and reloads every open tab.
 *
 * @returns {Promise<void>} Resolves when the cleanup is done.
 */
async function removeOldWorker() {
    const legacyCacheNames = getLegacyCacheNames();
    const cacheNames = await caches.keys();

    await Promise.all(
        cacheNames
            .filter((name) => legacyCacheNames.includes(name))
            .map((name) => caches.delete(name))
    );

    await self.registration.unregister();

    const windowClients = await self.clients.matchAll({ type: 'window' });
    windowClients.forEach((client) => client.navigate(client.url));
}