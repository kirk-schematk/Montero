# Montero workshop companion

A mobile-first workshop manual for the 2003 Mitsubishi Montero (V77W, 3.8 L 6G75 V6, V5A51 automatic, ActiveTrac 4WD II). Independent and unofficial: not published or endorsed by Mitsubishi.

Live at https://kirk-schematk.github.io/Montero/ (the capital M is part of the address).

Plain static site, no build step for the pages themselves. Open `index.html` or serve the folder.

## Layout

- `index.html` – page shell and script order
- `css/manual.css` – all styling, light and dark
- `css/fonts.css`, `fonts/` – bundled fonts (see `fonts/LICENSE.txt`)
- `js/app.js` – router, renderer, diagram callouts, search, cross-reference index
- `js/offline.js` – registers the service worker and reports its state
- `js/data/` – the content, one file per area
  - `00-core.js` groups, tools, schedule, about
  - `10-specs.js` specifications and torques
  - `20-parts.js` components
  - `30`–`32` diagrams (inline SVG with callout coordinates)
  - `40`–`44` procedure, reference and symptom pages
  - `50-dtcs.js` trouble codes
- `sw.js` – generated service worker; do not edit by hand
- `manifest.webmanifest`, `icons/` – home-screen install

## Cross-references

Text links use `[[id]]` or `[[id|label]]`. Every id (page, diagram, part, spec, tool, code) must be unique.

## Offline use

`sw.js` lists every file the site needs with its SHA-256. On a visit it downloads the whole set, checks each file against its hash, and only then switches to the new copy, so a phone never ends up with a mix of old and new files. Phones that already have a copy pick up a new one the next time they open the site with a connection.

Because the hashes are part of `sw.js`, it has to be regenerated after any change to the site.

## Publishing a change

```
node tools/build-sw.js      # regenerate sw.js
node tools/validate.js      # cross-references resolve, sw.js is current
git commit -am "..."
git push origin main main:gh-pages
```

GitHub Pages serves the `gh-pages` branch, which mirrors `main`.

## Sources

Values were checked against the 2003 factory service manual; entries marked `conf: 't'` are unverified and shown as such in the app. All text and drawings are original. Fonts are Barlow, Barlow Condensed and IBM Plex Mono under the SIL Open Font License 1.1.
