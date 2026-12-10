# Project rules for coding agents

Short rules. Follow them on every change to this site.

## 1. Update the README in the same commit

Every site change updates `README.md` in the same commit. This covers changes to
text, layout, styles, scripts, images, links, config, or deploy files.

- Edit the note that the change affects (features, structure, image map, and so on).
- Add a changelog line near the top of the `Changelog` section, with the date.
- Keep the `_Last updated:_` line in `README.md` current.

## 2. Bump the service worker cache

`sw.js` refreshes cached files in the background, so a normal CSS or JavaScript
change reaches visitors on their next visit. You only need to bump `CACHE` in
`sw.js` when the `CORE` list changes, for example when you add or remove a file
from the offline set.

## 3. Check before you finish

- Open the page and look at the console for errors.
- Check the page on a narrow screen and a wide screen.
- Confirm the README and the changelog match the change.
- Do not commit unless the user asks.

## 4. Keep the site simple

- Plain HTML, CSS, and JavaScript. No framework, no build step, no new dependencies.
- Fonts are self-hosted in `assets/fonts/`. Do not add a link to Google Fonts.
- Edit files in place; do not rewrite the project for a small fix.
- Images go in `assets/img/` as WebP. Keep the hero PNG for social previews only.
