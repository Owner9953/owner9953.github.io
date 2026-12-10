<div align="center">

# 🎮 Owner9953 Portfolio

**A gamer and techie's corner of the web. Built by hand, shipped with care.**

_Last updated: 10 December 2026_

[![Live site](https://img.shields.io/badge/🌐_Live-owner9953.zone.id-8b5cf6?style=for-the-badge)](https://owner9953.zone.id/)
[![Built with](https://img.shields.io/badge/🧱_Built_with-HTML_%7C_CSS_%7C_JS-22d3ee?style=for-the-badge)](#-tech-stack)
[![Hosted on](https://img.shields.io/badge/🚀_Hosted_on-GitHub_Pages-000?style=for-the-badge&logo=github)](https://pages.github.com/)
[![No build step](https://img.shields.io/badge/⚡_No_build_step-100%25_static-34d399?style=for-the-badge)](#-run-locally)

[Live site](https://owner9953.zone.id/) · [Gallery](https://owner9953.zone.id/gallery) · [Discord](https://discord.gg/9stMPnujZq) · [GitHub](https://github.com/Owner9953)

</div>

![Owner9953 hero render](assets/img/hero-victory.png)

> 📌 **README rule:** This file is updated in the same commit as every site change. If something changes, the notes below change too. See the [changelog](#-changelog) for the latest updates.
>
> 🤖 **Agent rule:** Coding agents follow [AGENTS.md](AGENTS.md). It says: update this README and the changelog with every change, and bump the cache in `sw.js` when core files change.

---

## 📖 What is this?

This is my personal portfolio. It is one page that shows who I am, what I do, the renders I make, and how to reach me.

The site is:

- 🪶 **Lightweight** — plain HTML, CSS, and JavaScript.
- 🧱 **Static** — no framework, no database, no build step.
- 📱 **Responsive** — built for phones, tablets, and desktop.
- ♿ **Accessible** — keyboard support, focus states, skip link, and reduced-motion support.
- 🌙 **Themeable** — six colour themes, saved in your browser.
- ⚡ **Fast** — compressed WebP images and lazy loading.
- 📴 **Offline-ready** — a small service worker keeps the core files available.
- 🔤 **Self-hosted fonts** — no request goes to Google Fonts.

**Live site:** [https://owner9953.zone.id/](https://owner9953.zone.id/)

---

## 🗺️ Quick tour

| Section | Clean URL | What it shows |
| --- | --- | --- |
| 🏠 Home | `/` | Hero intro, avatar render, call-to-action buttons |
| 🛠️ What I do | `/work` | Gaming, coding, content creation, exploration |
| 👤 About | `/about` | Short bio, facts, and the callout render |
| 📊 Stats | `/` (below About) | Animated counters for experience and servers |
| 🖼️ Gallery | `/gallery` | Four Minecraft renders in a bento grid |
| ❓ FAQ | `/faq` | Short answers in an accordion |
| 💬 Community | `/community` | Discord invite and social links |
| 🔒 Privacy | `/privacy/` | How the site handles information |
| 📜 Terms | `/terms/` | Rules for using the site |
| 🚫 404 | any unknown path | Friendly not-found page |
| 📴 Offline | `/offline.html` | Shown when the network is unavailable |

---

## ✨ Features

### 🎨 Six themes

| Theme | Mood |
| --- | --- |
| 🌑 Dark | Default. Deep black with mint and violet accents. |
| ☀️ Light | Bright paper with dark text. |
| 🌌 Midnight | Blue-black with cool highlights. |
| 🤖 Cyber | Neon cyan and electric violet. |
| 🌲 Forest | Deep green with warm highlights. |
| 🌅 Sunset | Warm orange and pink glow. |

- Pick a theme from the paint-drop button in the header.
- The choice is saved in `localStorage` under the key `theme`.
- The menu works with a mouse, touch, and keyboard.
- Arrow keys move through the list. `Enter` or `Space` selects. `Escape` closes.
- The inline script in `<head>` applies the saved theme before the page paints, so there is no flash.

### 🧭 Navigation

- Sticky header that changes style after you scroll.
- Active section is highlighted as you move down the page.
- Mobile menu opens with the hamburger button.
- The menu closes on a link click, `Escape`, or a click outside.
- Clean URLs like `/work` and `/gallery` work without page reloads.
- The browser back and forward buttons move between sections.

### 🖼️ Gallery and lightbox

- Bento-style grid: one wide feature card, one tall card, and two standard cards.
- Hover glow and a small image zoom.
- Click any image to open the full-size view.
- Previous and next buttons move through the four images.
- `ArrowLeft` and `ArrowRight` also move.
- `Escape` closes the viewer.
- Focus returns to the image button that opened it.
- Background scrolling is locked while the viewer is open.
- Built with the native `<dialog>` element. No library.

### ❓ FAQ accordion

- One answer open at a time.
- `aria-expanded` and `aria-controls` keep it screen-reader friendly.
- Panels resize correctly when the window changes size.
- The open panel is measured after it opens, so long answers are not cut off.

### 🔢 Counters and reveal animations

- Numbers count up when they scroll into view.
- Change a number with the `data-count-to` attribute.
- Sections fade and rise into view with the `.reveal` class.
- If the visitor prefers reduced motion, animations are skipped and final values show at once.

### 📴 Offline support

- `sw.js` caches the core page, CSS, JavaScript, fonts, logo, and offline page.
- Pages use the network first, then the cache, then `offline.html`.
- Files use the cache first, then refresh in the background. A new CSS or JavaScript file replaces the old copy on the next visit, without a manual cache bump.
- Only successful responses are cached. A 404 page never lands in the cache.
- A failed file request returns a small error response instead of the offline page.
- The cache name is `owner9953-v3`.
- **Important:** bump the cache name when you change the `CORE` list in `sw.js`. The rest of the files refresh on their own.

### 🔤 Fonts

- Inter (body) and Syne (headings) are stored in `assets/fonts/` as variable woff2 files.
- One file per family per script, instead of one file per weight.
- `@font-face` rules sit at the top of `assets/css/site.css`.
- Latin loads first. Latin-ext loads only when a character needs it.
- The page preloads the two latin files, so text paints sooner.
- No connection to `fonts.googleapis.com` or `fonts.gstatic.com`.

### 📈 Analytics

- GoatCounter counts page views without cookies.
- Site code: `owner`.
- The script loads from `https://owner.goatcounter.com/count`.
- Buttons also send named events, such as `join-discord-hero` and `view-work`.

### 🔎 SEO and social sharing

- Canonical URL, description, author, and theme colour.
- Open Graph and Twitter card tags.
- JSON-LD `Person` structured data.
- `sitemap.xml` and `robots.txt`.
- Social preview image: `assets/img/hero-victory.png`.
- The page itself uses `hero-victory.webp`. The PNG stays only because some social platforms still prefer PNG for previews.

### ♿ Accessibility

- Skip link to the main content.
- Visible focus rings.
- Semantic landmarks: header, nav, main, footer.
- Alt text on every content image.
- Decorative SVGs use `aria-hidden="true"`.
- Keyboard support for the theme menu, mobile menu, FAQ, and lightbox.
- `prefers-reduced-motion` support.
- Good colour contrast in all six themes.

---

## 🧱 Tech stack

| Layer | Choice | Why |
| --- | --- | --- |
| Markup | HTML5 | Simple, readable, editable by hand |
| Styles | CSS custom properties | One file, six themes, no preprocessor |
| Behaviour | Vanilla JavaScript | No dependencies, no build step |
| Images | WebP + one PNG | Small files, transparency, wide support |
| Fonts | Self-hosted Inter + Syne | Variable woff2 files, no third-party font request |
| Icons | Inline SVG | Sharp at any size, no icon font |
| Hosting | GitHub Pages | Free, fast, and tied to the repo |
| Analytics | GoatCounter | Privacy-friendly and cookie-free |
| Offline | Service worker | Core files work without a network |

---

## 📁 Project structure

```text
.
├── index.html                  # The whole portfolio page
├── 404.html                    # Not-found page + clean-URL redirect
├── offline.html                # Offline fallback page
├── privacy.html                # Redirect to /privacy/
├── terms.html                  # Redirect to /terms/
├── privacy/
│   └── index.html              # Privacy page
├── terms/
│   └── index.html              # Terms page
├── assets/
│   ├── css/
│   │   └── site.css            # All styles, themes, layout, animations
│   ├── fonts/
│   │   ├── inter-latin.woff2   # Body font, latin
│   │   ├── inter-latin-ext.woff2
│   │   ├── syne-latin.woff2    # Display font, latin
│   │   └── syne-latin-ext.woff2
│   ├── js/
│   │   └── site.js             # Menus, themes, URLs, FAQ, counters, lightbox
│   └── img/
│       ├── hero-victory.webp   # Hero render (page)
│       ├── hero-victory.png    # Hero render (social preview only)
│       ├── about-callout.webp  # About render
│       ├── community-licked.webp
│       ├── gallery-1.webp      # Armed
│       ├── gallery-2.webp      # Carry
│       ├── gallery-3.webp      # House
│       ├── gallery-4.webp      # Jump
│       ├── logo.webp           # Header and footer logo
│       ├── favicon.ico
│       ├── favicon-16x16.png
│       ├── favicon-32x32.png
│       ├── favicon.png
│       ├── apple-touch-icon.png
│       ├── android-chrome-192x192.png
│       └── android-chrome-512x512.png
├── .github/
│   └── workflows/
│       └── static.yml          # GitHub Pages deploy workflow
├── CNAME                       # owner9953.zone.id
├── robots.txt                  # Crawler rules + sitemap link
├── sitemap.xml                 # Main, privacy, and terms pages
├── site.webmanifest            # PWA name, colours, and icons
├── sw.js                       # Offline cache
├── AGENTS.md                   # Rules for coding agents
└── README.md                   # You are here
```

---

## ⚙️ How it works

### One page, many URLs

The site is a single HTML file, but the nav uses clean paths such as `/work` and `/gallery`.

1. A click on a clean link is caught by `site.js`.
2. `history.pushState()` changes the address bar without a reload.
3. The matching section scrolls into view.
4. The nav link gets `is-active` and `aria-current="true"`.

If someone opens `/gallery` directly, GitHub Pages serves `404.html`. That page checks the path, saves it in `sessionStorage`, and redirects to `/`. The inline script in `index.html` reads the saved path and restores it. Then `site.js` scrolls to the right section.

### Theme flow

1. The inline `<head>` script reads `localStorage.theme`.
2. If there is no saved theme, it checks `prefers-color-scheme`.
3. It sets `data-theme` on `<html>` before the page paints.
4. `site.js` syncs the menu label and selected state.
5. A new choice is saved and applied at once.

### Gallery lightbox flow

1. Each gallery card has a `.shot-open` button over its image.
2. A click reads the image source, title, and subtitle from the card.
3. The native `<dialog>` opens with `showModal()`.
4. The page adds a class to lock background scrolling.
5. Arrow buttons and arrow keys change the image.
6. `Escape` or the close button closes the dialog.
7. Focus returns to the button that opened it.

### FAQ flow

1. Each question is a `<button>` with `aria-expanded` and `aria-controls`.
2. A click closes every open panel, then opens the clicked one.
3. The panel gets a `max-height` based on its content.
4. A resize listener recalculates the height of the open panel.

### Counter flow

1. Each number has `data-count-to="18"`.
2. An `IntersectionObserver` waits until the number is visible.
3. `requestAnimationFrame` counts from 0 to the target with an ease-out curve.
4. Reduced-motion visitors see the final number immediately.

---

## ✏️ Edit the site

### Change text

Open `index.html` and edit the text directly. The page is meant to be edited by hand.

Common places:

| What | Where |
| --- | --- |
| Hero heading and intro | `index.html`, near the top of `<main>` |
| What I do cards | `index.html`, section `#work` |
| About text and facts | `index.html`, section `#about` |
| Stats numbers | `data-count-to` attributes in section `#stats` |
| Gallery titles and captions | `index.html`, section `#gallery` |
| FAQ questions and answers | `index.html`, section `#faq` |
| Community text | `index.html`, section `#community` |
| Footer text and links | `index.html`, near the bottom |
| Privacy text | `privacy/index.html` |
| Terms text | `terms/index.html` |

### Change the stats

Find a line like this:

```html
<span data-count-to="18">0</span><span class="suffix">+</span>
```

Change `18` to the new number. Change or remove the suffix if needed. Add or remove a whole `<div class="stat">` block to change the list.

### Change theme colours

Open `assets/css/site.css`. The theme variables live in `:root` and in blocks such as:

```css
[data-theme="light"] { ... }
[data-theme="midnight"] { ... }
[data-theme="cyber"] { ... }
[data-theme="forest"] { ... }
[data-theme="sunset"] { ... }
```

Change the colour values there. Keep the variable names the same.

### Change links

Search for these strings in `index.html`:

- `discord.gg/9stMPnujZq` — Discord invite
- `youtube.com/@Owner9953` — YouTube
- `github.com/Owner9953` — GitHub
- `eer.su/Owner` — profile page

Update the `href` and the visible label together.

### Change the fonts

The fonts are self-hosted. To use other ones:

1. Put the woff2 files in `assets/fonts/`.
2. Edit the `@font-face` rules at the top of `assets/css/site.css`.
3. Update `--font-body` and `--font-display` in `:root`.
4. Update the two `preload` links in the `<head>` of `index.html`.
5. Update `CORE` in `sw.js`, then bump its cache name.

### Replace an image

1. Put the new file in `assets/img/`.
2. Convert it to WebP (see below).
3. Update the `src` in `index.html`.
4. Update the `width` and `height` attributes to the real pixel size.
5. Update the alt text.
6. Update the image table in this README.
7. Bump the cache name in `sw.js` if the image is part of the core offline set.

### Convert a PNG to WebP

The site uses Python Pillow for image conversion. Run this from the project root:

```bash
python3 - <<'PY'
from PIL import Image
from pathlib import Path

for src in Path("assets/img").glob("*.png"):
    if src.name == "hero-victory.png":
        continue  # keep this one for social previews
    dst = src.with_suffix(".webp")
    Image.open(src).save(dst, "WEBP", quality=82, method=6)
    print(f"{src.name} -> {dst.name}")
PY
```

Quality `82` keeps the renders sharp and small. Method `6` spends a little more time to make a smaller file.

---

## 🖼️ Image map

| File | Used in | Size | Format | Notes |
| --- | --- | --- | --- | --- |
| `hero-victory.webp` | Hero | 560 × 841 | WebP | Arms raised, crown, red coat |
| `hero-victory.png` | Social preview | 560 × 841 | PNG | Not loaded by the page |
| `about-callout.webp` | About | 538 × 807 | WebP | Arms out in a callout pose |
| `community-licked.webp` | Community | 954 × 1431 | WebP | Sword and block, no border |
| `gallery-1.webp` | Gallery | 584 × 877 | WebP | Armed — golden gun |
| `gallery-2.webp` | Gallery | 615 × 923 | WebP | Carry — two boxes |
| `gallery-3.webp` | Gallery | 937 × 1406 | WebP | House — pushing a wooden house |
| `gallery-4.webp` | Gallery | 727 × 1091 | WebP | Jump — out of a composter |
| `logo.webp` | Header and footer | 38 × 38 display | WebP | Small round logo |
| `favicon.ico` | Browser tab | 16/32 | ICO | Classic favicon |
| `favicon-16x16.png` | Browser tab | 16 × 16 | PNG | Small favicon |
| `favicon-32x32.png` | Browser tab | 32 × 32 | PNG | Standard favicon |
| `apple-touch-icon.png` | iOS home screen | 180 × 180 | PNG | Apple touch icon |
| `android-chrome-192x192.png` | Android / PWA | 192 × 192 | PNG | Manifest icon |
| `android-chrome-512x512.png` | Android / PWA | 512 × 512 | PNG | Manifest icon |

### Image rules

- Keep the transparent background.
- Do not stretch the renders. Use `object-fit: contain` or `height: auto`.
- Keep the real `width` and `height` attributes. They stop layout shift.
- Use `loading="lazy"` for images below the first screen.
- Use `fetchpriority="high"` only for the hero image.
- Keep the hero PNG for social previews. Some platforms do not accept WebP.

---

## 🚀 Run locally

Any static server works. Python is the simplest:

```bash
python3 -m http.server 3000
```

Then open:

```text
http://localhost:3000
```

Why a server and not a double-click?

- Clean URLs like `/gallery` need a server that can serve `404.html`.
- The service worker needs `http://` or `https://`.
- The manifest and icons load correctly from the site root.

### Preview the site

If you use the Freebuff preview, start the server on `0.0.0.0`:

```bash
python3 -m http.server 3001 --bind 0.0.0.0
```

Then open the preview panel.

---

## 📦 Deploy

The site deploys with GitHub Actions.

1. Commit your changes.
2. Push to `main`.
3. The workflow in `.github/workflows/static.yml` runs.
4. GitHub Pages publishes the site.
5. The custom domain comes from `CNAME`: `owner9953.zone.id`.

### Deploy checklist

- [ ] The page opens without console errors.
- [ ] The hero, about, community, and gallery images load.
- [ ] The mobile menu opens and closes.
- [ ] The theme menu works with the keyboard.
- [ ] The FAQ opens and closes.
- [ ] The gallery lightbox opens, changes image, and closes.
- [ ] The footer links work.
- [ ] `sw.js` cache name is bumped if CSS or JavaScript changed.
- [ ] This README is updated.

### If the deploy fails

- Open the Actions tab and read the failed step.
- If the error says `No artifacts named github-pages`, push an empty commit to retry.
- If the push is rejected, pull first. Do not force push.

---

## ⚡ Performance notes

- The page uses compressed WebP images.
- The hero image loads first with `fetchpriority="high"`.
- All other images use `loading="lazy"`.
- Width and height attributes reserve space and stop layout shift.
- Fonts use `display=swap`.
- Fonts are self-hosted as two latin variable files. The page preloads them.
- No third-party font request, no extra DNS lookup, no extra connection.
- CSS and JavaScript are single small files.
- No framework, no bundle, no runtime dependencies.
- The service worker serves cached core files on repeat visits.

### Current image savings

| Image | PNG | WebP | Saved |
| --- | ---: | ---: | ---: |
| Hero | 49 KB | 16 KB | ~67% |
| About | 37 KB | 14 KB | ~62% |
| Community | 141 KB | 42 KB | ~70% |
| Gallery 1 | 73 KB | 24 KB | ~68% |
| Gallery 2 | 53 KB | 16 KB | ~70% |
| Gallery 3 | 149 KB | 36 KB | ~76% |
| Gallery 4 | 92 KB | 31 KB | ~67% |

### Icon sizes

| Icon | Before | After |
| --- | ---: | ---: |
| `favicon.png` | 93 KB | 21 KB |
| `android-chrome-192x192.png` | 59 KB | 13 KB |
| `android-chrome-512x512.png` | 295 KB | 59 KB |
| `apple-touch-icon.png` | 53 KB | 12 KB |

The icons keep the same pixels and colours. They are saved with a 256-colour palette, which suits flat icon art.

### Font sizes

| File | Size |
| --- | ---: |
| `inter-latin.woff2` | 48 KB |
| `inter-latin-ext.woff2` | 85 KB |
| `syne-latin.woff2` | 34 KB |
| `syne-latin-ext.woff2` | 14 KB |

A first visit loads the two latin files (82 KB) in two requests. The old setup made up to seven requests for the same faces. The latin-ext files load only when a character needs them.

---

## ♿ Accessibility notes

- The skip link is the first focusable element.
- Every interactive control has a visible focus style.
- The theme menu uses `role="listbox"` and `role="option"`.
- The FAQ uses `aria-expanded` and `aria-controls`.
- The lightbox uses a native dialog and returns focus.
- A nav click moves focus to the target section heading and announces the section through a polite live region (`#sr-status`).
- Images have alt text. Decorative images and icons are hidden from screen readers.
- Motion is reduced when the visitor asks for it.
- Colour is never the only way to show state.

---

## 🌐 Browser support

The site targets current versions of:

- Chrome
- Edge
- Firefox
- Safari
- Mobile Chrome
- Mobile Safari

It uses modern features such as CSS custom properties, `IntersectionObserver`, `dialog`, and WebP. Very old browsers may show a simpler page.

---

## 🧰 Troubleshooting

| Problem | Likely cause | Fix |
| --- | --- | --- |
| Clean URL shows 404 | The server does not use `404.html` | Use GitHub Pages or a server with a custom 404 |
| Theme does not save | `localStorage` is blocked | Check browser privacy settings |
| Images do not load | Wrong path or missing file | Check `assets/img/` and the `src` value |
| Old CSS still shows | Service worker cache | Reload once. The new file replaces the old copy in the background. Bump `CACHE` in `sw.js` only when the `CORE` list changes |
| Fonts do not load | Wrong path in `@font-face` | Check `assets/fonts/` and the `url()` values in `site.css` |
| Lightbox does not open | JavaScript error | Open DevTools and check the console |
| Mobile menu stays open | Click target outside `.nav-bar` | Check the menu script and `is-open` class |
| Fonts look different | A font file is missing or blocked | Check `assets/fonts/` and the `@font-face` URLs; the fallback font shows until it loads |
| Analytics shows nothing | Ad blocker or GoatCounter blocked | Test in a clean browser profile |

---

## 🗓️ Changelog

### 10 December 2026 — Update-safe cache, own fonts, lighter icons

- 🔁 Rewrote the service worker. Pages are network first. Files are cache first, then refresh in the background.
- 🚫 Only successful responses are cached, so a 404 page cannot be stored under a clean URL.
- 🛟 A failed file request now returns an error response instead of the offline page.
- 🔤 Moved Inter and Syne to `assets/fonts/` as variable woff2 files. No Google Fonts request remains.
- ⚡ A first visit now needs two font requests instead of up to seven.
- ⬇️ Added `preload` for the two latin font files.
- 🪶 Shrunk four icon files to a 256-colour palette: favicon 93 → 21 KB, 192 icon 59 → 13 KB, 512 icon 295 → 59 KB, Apple touch icon 53 → 12 KB.
- ♿ A nav click now moves focus to the section heading and announces the section in a live region.
- 🧹 Added `.visually-hidden` helper styles and removed the outline on focused headings.

### 10 December 2026 — Rules for coding agents

- 🤖 Added `AGENTS.md` with short project rules for future coding agents.
- 📌 The rules require an update to this README and the changelog with every change.
- 🔁 The rules also cover the service worker cache bump and the final checks.
- 🔗 Linked the rules file from this README and the project structure.

### 10 December 2026 — README and cache refresh

- 📝 Rewrote this README with a full guide, image map, checklists, and troubleshooting.
- 🧹 Bumped the service worker cache from `owner9953-v1` to `owner9953-v2`.
- 📌 Added the rule that this README changes with every site change.

### 10 December 2026 — WebP and community image cleanup

- 🖼️ Converted the hero, about, community, and gallery renders to WebP.
- 🔗 Updated all page image links to WebP.
- 🗑️ Removed the old PNG renders, except the hero PNG used for social previews.
- 🚫 Removed the border, padding, and shadow from the community image.
- 📏 Reduced the community image to 200 px wide.
- ⚡ Cut image weight by about 62–76%.

### 10 December 2026 — Image placement and sizing

- 🎯 Gave the hero render more padding inside its frame.
- 🏷️ Moved the hero labels to the frame edges so they do not cover the face.
- 📐 Reduced the hero visual width for a better balance.
- 🔍 Enlarged the community render for better visibility.

### Earlier — New renders and gallery lightbox

- 🆕 Added the victory, callout, and community renders.
- 🖼️ Added four new gallery renders.
- 🗑️ Removed the old image files.
- 🔍 Added the native dialog lightbox with keyboard support.
- 🎨 Modernised the gallery with a bento layout.
- 🌈 Added six themes and the theme menu.
- 🧭 Added clean URLs, active nav highlighting, and the mobile menu.
- ❓ Added the FAQ accordion and animated counters.
- 📴 Added the offline page and service worker.
- 🔒 Added the privacy and terms pages.
- 🚫 Added the custom 404 page.
- 🔎 Added SEO, social preview, sitemap, and structured data.

---

## 📜 License and credits

This is a personal project. The text, images, and design belong to Owner9953 unless stated otherwise. Please do not copy the site as your own without permission.

- Fonts: [Inter](https://fonts.google.com/specimen/Inter) and [Syne](https://fonts.google.com/specimen/Syne), self-hosted from Google Fonts files. Both are licensed under the SIL Open Font License.
- Icons: inline SVG, drawn for this site.
- Analytics: [GoatCounter](https://www.goatcounter.com/).
- Hosting: [GitHub Pages](https://pages.github.com/).

---

## ✅ Maintenance checklist

Use this list for every change:

- [ ] Edit the HTML, CSS, or JavaScript.
- [ ] Check the page on desktop and mobile.
- [ ] Check the browser console for errors.
- [ ] Follow [AGENTS.md](AGENTS.md).
- [ ] Bump `CACHE` in `sw.js` if the `CORE` list changed.
- [ ] Update the image map, font notes, or feature notes in this README.
- [ ] Add a line to the changelog with the date.
- [ ] Commit with a clear message.
- [ ] Push to `main`.
- [ ] Confirm the GitHub Actions deploy passed.
- [ ] Open the live site and check the change.

---

<div align="center">

**Made with ☕, 🎮, and a lot of testing.**

[⬆ Back to top](#-owner9953-portfolio)

</div>
