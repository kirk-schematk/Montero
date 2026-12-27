# Montero workshop companion

A mobile-first workshop manual for the 2003 Mitsubishi Montero (V77W, 3.8 L 6G75 V6, V5A51 automatic, ActiveTrac 4WD II). Independent and unofficial: not published or endorsed by Mitsubishi.

Plain static site, no build step. Open `index.html` or serve the folder.

## Layout

- `index.html` – page shell and script order
- `css/manual.css` – all styling, light and dark
- `js/app.js` – router, renderer, diagram callouts, search, cross-reference index
- `js/data/` – the content, one file per area
  - `00-core.js` groups, tools, schedule, about
  - `10-specs.js` specifications and torques
  - `20-parts.js` components
  - `30`–`32` diagrams (inline SVG with callout coordinates)
  - `40`–`44` procedure, reference and symptom pages
  - `50-dtcs.js` trouble codes

## Cross-references

Text links use `[[id]]` or `[[id|label]]`. Every id (page, diagram, part, spec, tool, code) must be unique.

Check everything resolves before publishing:

```
node tools/validate.js
```

## Sources

Values were checked against the 2003 factory service manual; entries marked `conf: 't'` are unverified and shown as such in the app. All text and drawings are original.
