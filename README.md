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
