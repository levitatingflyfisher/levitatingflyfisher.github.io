'use strict';
// Porch's web preview is paused. A browser that installed the old Porch web
// app checks this file for updates; this version takes over, removes itself
// and reloads its pages, so they show the paused page.
// It deletes no saved data and no cache: browser storage belongs to the
// whole site, and other apps on it keep their own caches.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await self.registration.unregister();
    const pages = await self.clients.matchAll({ type: 'window' });
    for (const page of pages) {
      page.navigate(page.url);
    }
  })());
});
