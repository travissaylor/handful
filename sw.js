// Keeps the whole site on the device. Filled in by scripts/lib/service-worker-plugin.ts.
const VERSION = "3dcd5ac01674"
const FILES = ["assets/View-B9UNcuCM.css","assets/View-BuKee5PT.css","assets/View-C4kZmm7c.js","assets/View-ChEG-3Yj.css","assets/View-DYrb5e3D.css","assets/View-D_dJliXt.js","assets/View-DhywpJfI.css","assets/View-DjEAZSyQ.js","assets/View-DkHjxXRs.js","assets/View-q6aoPO4H.js","assets/bookends-iBYAbenu.js","assets/bricolage-grotesque-latin-wght-normal-CSj8YlpE.woff2","assets/counterweight-BMVnlDOz.js","assets/crease-DExMQ-sq.js","assets/daisy-gRK0Xn6d.js","assets/drag-b3TzNCCU.js","assets/index-Dnrl7z0n.js","assets/index-YVRJs8BW.css","assets/twofold-xd8JZVAy.js","icon-180.png","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"]
const CACHE = `handful-${VERSION}`

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (key.startsWith('handful-') && key !== CACHE) await caches.delete(key)
      await self.clients.claim()
    })(),
  )
})

self.addEventListener('message', (event) => {
  if (event.data === 'update') self.skipWaiting()
})

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)
  if (event.request.method !== 'GET' || url.origin !== location.origin) return
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE)
      // Some servers send "Vary: Origin", which would hide a saved file from the script tag that needs it.
      const target = event.request.mode === 'navigate' ? new URL('index.html', self.registration.scope) : event.request
      const hit = await cache.match(target, { ignoreSearch: true, ignoreVary: true })
      return hit ?? fetch(event.request)
    })(),
  )
})
