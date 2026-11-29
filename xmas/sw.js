'use strict';

const cacheName = 'xmas-studio-v3';
const appFiles = ['', 'index.html', 'studio.css', 'art.js', 'subjects.js', 'studio.js', 'crystal-reindeer.webp']
  .map(path => new URL(path || './', self.registration.scope).href);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName)
    .then(cache => cache.addAll(appFiles.map(url => new Request(url, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(names => Promise.all(names.filter(name => name.startsWith('xmas-studio-') && name !== cacheName).map(name => caches.delete(name))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  url.search = '';
  if (event.request.method !== 'GET' || !appFiles.includes(url.href)) return;
  event.respondWith(fetch(event.request).catch(async () => {
    const cache = await caches.open(cacheName);
    return await cache.match(url.href) || Response.error();
  }));
});
