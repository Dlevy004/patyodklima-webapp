/**
 * Kill switch for the old public service worker (scope "/").
 *
 * The old worker was registered on every page and cached prerendered HTML. After a deploy,
 * that stale HTML asked for files that no longer existed. Browsers that still have the old
 * worker download this file instead, so the worker removes its caches and itself,
 * and then reloads the open pages.
 *
 * The admin worker is a different file (admin-sw.js) and is not affected.
 * Keep this file for a few months, then it can be deleted.
 */

self.addEventListener('install', () => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(removeOldWorker());
});

/**
 * Deletes all caches, unregisters this worker and reloads every open tab.
 *
 * @returns {Promise<void>} Resolves when the cleanup is done.
 */
async function removeOldWorker() {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames.map((name) => caches.delete(name)));

    await self.registration.unregister();

    const windowClients = await self.clients.matchAll({ type: 'window' });
    windowClients.forEach((client) => client.navigate(client.url));
}