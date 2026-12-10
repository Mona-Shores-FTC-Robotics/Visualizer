/**
 * Fork: switches on the site's offline copy (public/sw.js) for the page that calls it. The main
 * Visualizer and Auto Match Planning (match.html) each call it, so either page alone is enough to
 * set it up: the pit tablets may only ever open the planning page.
 *
 * Only in production builds; in development it would get in the way of hot reload. "none": always
 * check the server for a new sw.js, never a browser-cached one, so a deploy is picked up on the
 * next load while online.
 */
export function registerOfflineCopy(): void {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
  navigator.serviceWorker
    // Relative: both pages sit beside sw.js at the site root, which may be a sub-path.
    .register("sw.js", { updateViaCache: "none" })
    .catch((error) => {
      console.error(`Service worker registration failed: ${error}`);
    });
}
