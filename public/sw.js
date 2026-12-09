// The offline copy of the site.
//
// The app's own code and pages (HTML, JS, CSS, samples) are fetched from the
// network first, so an ordinary reload always gets the version just deployed;
// the saved copy is only used offline, or when the network takes longer than
// NETWORK_TIMEOUT_MS (a slow venue Wi-Fi). Images and fonts are served from
// the saved copy and refreshed in the background.
//
// A new version of this file takes over at once (skipWaiting + claim) instead
// of waiting for every tab of the old one to close.
//
// VERSION names the cache. The GitHub Pages workflow replaces "dev" with the
// commit it builds, so each deploy starts a fresh cache and drops the old one.
const VERSION = "dev";
const CACHE_NAME = `auto-builder-${VERSION}`;
const NETWORK_TIMEOUT_MS = 4000;

const APP_STATIC_RESOURCES = [
  // Relative, so they resolve against this worker's own folder: the app may be
  // served from a sub-path (https://<org>.github.io/Visualizer/).
  "./",
  "./manifest.webmanifest",
  "./favicon.ico",
  "./fields/centerstage.webp",
  "./fields/intothedeep.webp",
  "./fields/decode.webp",
  "./fields/biobuzz-dark.webp",
  "./fields/biobuzz-light.webp",
  "./robot.png",
  "./logo-duck.svg",
  "./loading.svg",
];

// Lists of every file a page needs, written by the build (vite.config.ts offlinePage). All of a
// list is saved when this worker installs, so one load of the page on Wi-Fi is enough for it to
// work with none: Auto Match Planning on the pit tablets, which may never open the main app.
const PAGE_LISTS = ["./offline-match.json"];

/** The files on the page lists; a list that cannot be read is skipped. */
async function pageFiles() {
  const lists = await Promise.allSettled(
    PAGE_LISTS.map(async (url) => {
      const response = await fetch(url, { cache: "no-cache" });
      if (!response.ok) throw new Error(`${url}: ${response.status}`);
      return response.json();
    }),
  );
  return lists.flatMap((list) => (list.status === "fulfilled" && Array.isArray(list.value) ? list.value : []));
}

/** The app's own code and pages: these must never be served stale when online. */
function isAppCode(url) {
  // mirror/: the site's copy of biobuzz's Autos and plans (src/lib/team/mirror.ts), never stale online.
  return (
    /\.(js|css|html|webmanifest|pp)$/.test(url.pathname) ||
    url.pathname.endsWith("/") ||
    url.pathname.includes("/mirror/")
  );
}

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const files = [...APP_STATIC_RESOURCES, ...(await pageFiles())];
      // One missing file must not stop the rest from being saved.
      await Promise.allSettled(
        [...new Set(files)].map((url) => cache.add(new Request(url, { cache: "no-cache" }))),
      );
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name)));
      await self.clients.claim();
    })(),
  );
});

/** Fetch past the browser's HTTP cache (GitHub Pages allows 10 minutes), within a time limit. */
async function fromNetwork(url, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { cache: "no-cache", signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function networkFirst(event, cacheKey, fallbackKeys = []) {
  const cache = await caches.open(CACHE_NAME);
  const network = fromNetwork(event.request.url, NETWORK_TIMEOUT_MS).then((response) => {
    if (response.ok) cache.put(cacheKey, response.clone());
    return response;
  });
  try {
    return await network;
  } catch {
    for (const key of [cacheKey, ...fallbackKeys]) {
      const saved = await cache.match(key);
      if (saved) return saved;
    }
    return new Response("Offline", { status: 503, headers: { "Content-Type": "text/plain" } });
  }
}

async function savedFirst(event) {
  const cache = await caches.open(CACHE_NAME);
  const saved = await cache.match(event.request);
  const refresh = fetch(event.request)
    .then((response) => {
      if (response.ok) cache.put(event.request, response.clone());
      return response;
    })
    .catch(() => null);
  if (saved) {
    event.waitUntil(refresh);
    return saved;
  }
  return (await refresh) ?? new Response(null, { status: 404 });
}

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  // Only this site's own GET requests; anything else goes to the network untouched.
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  // Video is fetched in byte ranges, which the saved copy cannot answer (Safari then will not
  // play it): the Auto Strategy page's MP4s go to the network and the browser's own cache.
  if (/\.(mp4|webm)$/.test(url.pathname)) return;

  if (event.request.mode === "navigate") {
    // The app is a single page: its navigations (any query or hash) are index.html, saved as "./".
    // The site's other pages (partner.html, share.html, match.html, drill/) are saved under their
    // own path, so opening one never replaces the app's offline copy. GitHub Pages also serves
    // match.html as .../match, so a path with no extension falls back to the page saved with
    // ".html"; a page never saved falls back to the app's.
    const root = new URL("./", self.location).href;
    const own = new URL(url.pathname, url.origin).href;
    const asHtml = /\/[^/.]+$/.test(url.pathname) ? [`${own}.html`] : [];
    event.respondWith(networkFirst(event, own === root ? root : own, [...asHtml, root]));
  } else if (isAppCode(url)) {
    event.respondWith(networkFirst(event, event.request.url));
  } else {
    event.respondWith(savedFirst(event));
  }
});
