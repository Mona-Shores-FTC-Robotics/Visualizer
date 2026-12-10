# Auto Match Planning offline on the pit tablets

The pits often have no Wi-Fi. Auto Match Planning (`match.html`,
<https://mona-shores-ftc-robotics.github.io/Visualizer/match.html>) has our Autos built in, so once
a tablet has saved the page it needs no network at all.

## Loading a tablet (at home or school, on Wi-Fi)

1. Open <https://mona-shores-ftc-robotics.github.io/Visualizer/match.html> in Chrome. Bookmark it or
   add it to the home screen, and always open it from there.
2. Leave it open for about a minute. That first load saves the whole page in the background: its
   code, the field picture, the logo and the font. Nothing else needs opening, not even the main
   Visualizer.
3. Check it: turn Wi-Fi off (or airplane mode on), close the tab, open the bookmark again. The page
   should come up with both Autos on the field. If it does not, turn Wi-Fi back on, reload once,
   wait a minute and check again.

## Keeping it current

The page always asks the site first while there is a network, so a tablet on Wi-Fi gets the newest
deploy on its next load, and saves that one in place of the old. Before an event, open the page
once on Wi-Fi after the last change you want on the tablets, wait a minute, then check it offline
as above. A tablet that has not been online since keeps the version it last saved.

## How it works

- `public/sw.js` is the site's offline copy (a service worker). Both the main Visualizer and Auto
  Match Planning switch it on (`src/lib/offlineCopy.ts`), so either page alone is enough.
- The build writes `offline-match.json`: every file `match.html` needs (`offlinePage` in
  `vite.config.ts`, which follows the built files and any `public/` file the page's code names by
  its path). `sw.js` saves all of it as it installs, so the first load is enough, not only the
  files a visit happened to request.
- Each deploy names a new saved copy after its commit and that list, and the old one is dropped.
- A `public/` file that the page's code builds the path of at run time is not found by the build:
  add it to the `offlinePage(...)` list in `vite.config.ts`.
- `e2e/match.spec.ts` loads the page once, checks every listed file is saved, then reloads it with
  the network off.
