# Owner9953 Portfolio

> A gamer and techie's corner of the web. Built by hand, shipped with care.

[![Live site](https://img.shields.io/badge/Live-owner9953.zone.id-8b5cf6?style=for-the-badge)](https://owner9953.zone.id/)
[![Built with](https://img.shields.io/badge/Built%20with-HTML%20%7C%20CSS%20%7C%20JS-22d3ee?style=for-the-badge)](#)
[![Hosted on](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-000?style=for-the-badge&logo=github)](#)

## What is this?

This is my personal portfolio site. It is a single page that shows who I am, what I do, and how to reach me. No frameworks. No build step. Just HTML, CSS, and JavaScript.

Live at: **https://owner9953.zone.id/**

## Highlights

- Six themes: Dark, Light, Midnight, Cyber, Forest, and Sunset. Your choice is saved.
- Clean URLs for each section, like `/work` and `/faq`.
- Smooth scrolling, scroll reveal, and animated counters.
- FAQ accordion that works with keyboard and screen readers.
- Privacy-friendly analytics with GoatCounter.
- Works offline thanks to a small service worker.
- Custom 404 and offline pages.

## Project structure

```text
index.html          Main page
assets/
  css/site.css      All styles and theme variables
  js/site.js        Navigation, themes, animations, clean URLs
  img/              Images and icons
privacy/index.html  Privacy page
terms/index.html    Terms page
404.html            Not found page
offline.html        Offline page
sw.js               Service worker
README.md           You are here
```

## Edit content

Open `index.html` and change the text directly. The page is meant to be edited by hand.

- Stats numbers live in `data-count-to` attributes.
- Images can be replaced while keeping the same file names.
- Theme colors live in `:root` inside `assets/css/site.css`.

## Run locally

Any static server works. For example:

```bash
python3 -m http.server 3000
```

Then open `http://localhost:3000`.

## Deploy

Push to the `main` branch. GitHub Pages deploys automatically.

## License

Personal project. Please do not copy it as your own site without permission.
