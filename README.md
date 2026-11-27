# Zeyad Hegazy — Terminal Portfolio

Plain HTML, CSS and JavaScript. No build step, no dependencies.
Open `index.html` in a browser, or serve the folder with any static host.

## Structure

```
index.html                 ← main file (all markup)
assets/
  css/
    variables.css          ← colors, fonts, sizes (change the look here)
    base.css               ← reset, body, scanlines, accessibility helpers
    layout.css             ← header, hero, ticker, sections, grids, footer
    components.css         ← terminal window, buttons, cards, timeline, chips
    responsive.css         ← all breakpoints (loaded last)
  js/
    boot.js                ← runs in <head>: js flag + saved language direction
    main.js                ← language switch, mobile menu, scroll-spy, typing, copy
    i18n/
      en.js                ← English strings
      ar.js                ← Arabic strings
  images/                  ← profile.webp, favicon.svg
  files/                   ← CV pdf
```

## How to edit

**Change text.** Every translatable element has a `data-i18n="some.key"` attribute.
Edit the value for that key in both `assets/js/i18n/en.js` and `ar.js`.

**Add a project.** Copy an existing `<article class="card">` in `index.html`,
give its text elements new `data-i18n` keys (e.g. `p.myapp.desc`), then add those
keys to `en.js` and `ar.js`.

**Add a work entry.** Copy an `<li class="entry">` inside `<ol class="timeline">`.

**Add a language.** Create `assets/js/i18n/xx.js` (same keys), load it in
`index.html`, and add the code to `SUPPORTED` in `main.js`.

**Change colors.** Edit the custom properties at the top of `variables.css`.

## Notes

- The page is dark-only by design.
- Layout uses CSS logical properties, so right-to-left (Arabic) mirrors automatically.
- Scripts are plain (non-module), so the site also works when opened straight from disk.
- Fonts load from Google Fonts. Without a connection the page falls back to the system monospace font.
