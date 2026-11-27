<div align="center">

<img src="assets/readme/banner.svg" alt="zeyad@portfolio: ~ — Zeyad Hegazy, Software Engineer" width="100%">

<br>

**A terminal / hacker-style developer portfolio.**
Plain HTML, CSS and JavaScript. No build step. No dependencies.

<br>

![HTML5](https://img.shields.io/badge/HTML5-0b110e?style=flat-square&logo=html5&logoColor=4dff9b)
![CSS3](https://img.shields.io/badge/CSS3-0b110e?style=flat-square&logo=css3&logoColor=4dff9b)
![JavaScript](https://img.shields.io/badge/JavaScript-0b110e?style=flat-square&logo=javascript&logoColor=4dff9b)
![i18n](https://img.shields.io/badge/i18n-EN%20%7C%20AR-0b110e?style=flat-square&labelColor=0b110e&color=ffb454)
![RTL](https://img.shields.io/badge/RTL-ready-0b110e?style=flat-square&color=62d6ff)
![Responsive](https://img.shields.io/badge/responsive-320px%20→%204K-0b110e?style=flat-square&color=4dff9b)
![Dependencies](https://img.shields.io/badge/dependencies-0-0b110e?style=flat-square&color=4dff9b)

[Overview](#overview) ·
[Quick start](#quick-start) ·
[Structure](#structure) ·
[How it works](#how-it-works) ·
[Design](#design) ·
[Responsive](#responsive) ·
[Customize](#customize) ·
[Deploy](#deploy) ·
[Contact](#contact)

[**العربية ↗**](README.ar.md)

</div>

---

## Overview

`$ whoami`

A single-page portfolio for **Zeyad Ayman Hegazy**, a software engineer working with Laravel and Node.js.
It rebuilds the layout of a classic developer portfolio (hero, about, work, projects, skills, contact) as a terminal session.

| | |
| --- | --- |
| **Theme** | Phosphor green on black, CRT scanlines, dashed terminal rules |
| **Languages** | English (LTR) and Arabic (RTL), switchable at any time |
| **Typography** | IBM Plex Mono for Latin, IBM Plex Sans Arabic for Arabic |
| **Content** | 3 jobs, 10 projects, 5 skill groups, contact block, downloadable CV |
| **Stack** | HTML5 · CSS3 · vanilla JavaScript (ES2017, no modules) |
| **Weight** | About 70 KB of code (HTML, CSS, JS and both languages), plus the photo and fonts |

### Page map

```mermaid
flowchart LR
  H["Header<br/>nav · EN/AR · menu"] --> HERO["Hero<br/>typed terminal + portrait"]
  HERO --> T["Tech ticker"]
  T --> A["About<br/>bio + stats"]
  A --> W["Work<br/>git-log timeline"]
  W --> P["Projects<br/>10 terminal cards"]
  P --> S["Skills<br/>5 groups"]
  S --> C["Contact<br/>contact.sh + copy"]
  C --> F["Footer"]
```

### Career timeline

```mermaid
gantt
  title Jobs and recent projects
  dateFormat YYYY-MM
  axisFormat %Y
  section Jobs
  Pixbyte - Full Stack     :2024-04, 2024-11
  Dotbytes - Laravel       :2024-06, 2025-03
  Barmagli - Backend       :2025-03, 2026-03
  section Projects
  JPRR Journal Platform    :2026-03, 2026-10
  ScopeLock                :2026-05, 2026-11
```

### Projects by main stack

```mermaid
pie showData
  title 10 projects
  "Laravel / PHP" : 5
  "React" : 2
  "Node / Express" : 1
  "Electron" : 1
  "Website" : 1
```

---

## Quick start

`$ ./run.sh`

```bash
# Option 1: open the file
open index.html            # macOS
xdg-open index.html        # Linux
start index.html           # Windows

# Option 2: local server
python3 -m http.server 8000     # http://localhost:8000

# Option 3: Node
npx serve .
```

> [!TIP]
> There are no ES modules, so the site also works when opened straight from disk (`file://`).

---

## Structure

`$ tree .`

```text
portfolio/
├── index.html                  main file, all markup
├── README.md / README.ar.md
└── assets/
    ├── css/
    │   ├── variables.css       colors, fonts, sizes
    │   ├── base.css            reset, body, scanlines, a11y helpers
    │   ├── layout.css          header, hero, ticker, sections, grids
    │   ├── components.css      terminal window, buttons, cards, timeline
    │   └── responsive.css      every breakpoint (loaded last)
    ├── js/
    │   ├── boot.js             runs in <head>: js flag + saved language
    │   ├── main.js             language switch, menu, scroll-spy, typing
    │   └── i18n/
    │       ├── en.js           English strings
    │       └── ar.js           Arabic strings
    ├── images/                 profile.webp, favicon.svg
    ├── files/                  CV (PDF)
    └── readme/                 images used by this README
```

### Load order

```mermaid
flowchart LR
  idx(["index.html"])
  subgraph CSS["styles, in this order"]
    direction LR
    v["variables"] --> b["base"] --> l["layout"] --> c["components"] --> r["responsive"]
  end
  subgraph JS["scripts"]
    direction LR
    boot["boot.js<br/>in head"] --> en["en.js"] --> ar["ar.js"] --> main["main.js<br/>defer"]
  end
  idx --> CSS
  idx --> JS
```

`responsive.css` loads last on purpose, so its media queries can override everything before it.

---

## How it works

### Language switch (EN / AR)

Every translatable element has a `data-i18n="key"` attribute. The text lives in `en.js` and `ar.js`, and `main.js` swaps it in.

```mermaid
flowchart TD
  A(["Page load"]) --> B["boot.js reads localStorage<br/>sets html lang + dir"]
  B --> C["main.js: applyLanguage(lang)"]
  K(["Click EN / AR button"]) --> C
  C --> D["html lang and dir<br/>ltr or rtl"]
  C --> E["data-i18n<br/>replaces textContent"]
  C --> F["data-i18n-attr<br/>aria-label, alt"]
  C --> G["title + meta description"]
  C --> H["save choice<br/>to localStorage"]
```

The layout uses CSS logical properties (`margin-inline-start`, `inset-inline-end`, and so on), so switching to RTL mirrors the whole page without a second stylesheet. Commands, file names and tags stay LTR on purpose.

### Hero typing

```mermaid
stateDiagram-v2
  [*] --> Typing: page load
  Typing --> Reveal: command finished
  Reveal --> Typing: next command
  Reveal --> Idle: last command
  Idle --> [*]
  note right of Typing
    click or key press skips the animation
    prefers-reduced-motion skips it too
  end note
```

The three commands (`whoami`, `cat role.txt`, `cat intro.txt`) are language-neutral, so the animation never replays when you switch language. The real content is already in the HTML, so search engines and screen readers see it immediately.

---

## Design

### Palette

<img src="assets/readme/palette.svg" alt="Color palette: background, raised, border, dim text, text, accent green, amber, cyan" width="100%">

Change any of these in `assets/css/variables.css`.

### Typography

| Role | Font | Notes |
| --- | --- | --- |
| Everything (Latin) | IBM Plex Mono | 400 / 500 / 600 / 700 |
| Arabic glyphs | IBM Plex Sans Arabic | picked up per glyph through the font stack |
| Fallback | `ui-monospace`, Menlo, Consolas | used if Google Fonts is blocked |

### Effects

| Effect | Where | Respects reduced motion |
| --- | --- | --- |
| Scanlines + vignette | whole page, `body::after` | not animated |
| Typed commands | hero | yes, shows final state at once |
| Blinking cursor, pulsing status dot | hero, portrait bar | yes |
| Scrolling tech ticker | under the hero | yes, becomes a wrapped list |
| Portrait tint | hero photo | not animated, fades on hover |

---

## Responsive

<img src="assets/readme/breakpoints.svg" alt="Layouts at 1600px and up, 901 to 1599px, 900px and below, and phone widths" width="100%">

| Width | What changes |
| --- | --- |
| `≥ 1600px` | wider container, larger base font |
| `≤ 900px` | hero and about stack, nav becomes a dropdown, square portrait |
| `≤ 680px` | timeline dates move above the content, contact rows stack |
| `≤ 400px` | full-width buttons, single-column stats, tighter header |
| landscape, `< 480px` high | tighter vertical spacing |
| `hover: none` | portrait tint stays on, since touch screens cannot hover |

Also handled: notches and home indicators through `env(safe-area-inset-*)`, long emails and URLs through `overflow-wrap`, and the project grid through `minmax(min(100%, 26rem), 1fr)`, which never overflows a narrow screen.

---

## Customize

`$ vim`

<details>
<summary><b>Change text</b></summary>

<br>

```html
<p data-i18n="about.p1">…</p>
```

Edit the same key in **both** `assets/js/i18n/en.js` and `assets/js/i18n/ar.js`.

</details>

<details>
<summary><b>Add a project</b></summary>

<br>

1. Copy an `<article class="card">` block in `index.html`.
2. Give its text new keys, for example `p.myapp.desc` and `p.myapp.b1`.
3. Add those keys to `en.js` and `ar.js`.

</details>

<details>
<summary><b>Add a work entry</b></summary>

<br>

Copy an `<li class="entry">` inside `<ol class="timeline">` and add its keys to both language files.

</details>

<details>
<summary><b>Change the colors</b></summary>

<br>

```css
:root {
  --bg:     #060908;   /* background        */
  --text:   #cfe8d9;   /* body text         */
  --accent: #4dff9b;   /* phosphor green    */
  --amber:  #ffb454;   /* language toggle   */
  --cyan:   #62d6ff;   /* links, file names */
}
```

</details>

<details>
<summary><b>Add another language</b></summary>

<br>

1. Create `assets/js/i18n/xx.js` with the same keys.
2. Load it in `index.html` before `main.js`.
3. Add the code to `SUPPORTED` in `assets/js/main.js`, and handle the direction if it is RTL.

</details>

<details>
<summary><b>Update the CV or photo</b></summary>

<br>

Replace `assets/files/Zeyad-Hegazy-CV.pdf` and `assets/images/profile.webp`, keeping the same file names. If the new photo has a different crop, adjust `object-position` in `.portrait-frame img` (`components.css`).

</details>

---

## Quality checklist

| | |
| --- | --- |
| ✅ **Accessibility** | skip link, visible keyboard focus, `aria-current` in the nav, `aria-expanded` on the menu, alt text in both languages |
| ✅ **Motion** | all animation stops under `prefers-reduced-motion` |
| ✅ **SEO** | real content in the HTML, a `lang` attribute that follows the switch, translated title and description |
| ✅ **Performance** | no framework, no build, one image above the fold with `fetchpriority="high"` and explicit dimensions |
| ✅ **Resilience** | works without JS (content stays visible), without Google Fonts, and with `localStorage` blocked |

---

## Deploy

It is a static site, so any static host works.

| Host | How |
| --- | --- |
| **GitHub Pages** | Push, then *Settings → Pages → Deploy from a branch → `main` / `(root)`* |
| **Netlify** | Drag the folder onto [app.netlify.com/drop](https://app.netlify.com/drop) |
| **Vercel** | `vercel --prod` from the project folder |

---

## Contact

`$ ./contact.sh`

[![Email](https://img.shields.io/badge/Email-zhegazy409%40gmail.com-0b110e?style=for-the-badge&logo=gmail&logoColor=4dff9b)](mailto:zhegazy409@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-zeyad--hegazy-0b110e?style=for-the-badge&logo=linkedin&logoColor=62d6ff)](https://www.linkedin.com/in/zeyad-hegazy/)
[![GitHub](https://img.shields.io/badge/GitHub-zeyad--heegazy-0b110e?style=for-the-badge&logo=github&logoColor=cfe8d9)](https://github.com/zeyad-heegazy)

<div align="center">

<br>

`exit 0`

</div>
