# Alejandro Paredes (Darku) — Portfolio

Personal portfolio built for **Erasmus+** internship applications as a **Web Application Development (DAW)** student. Designed as a compact, single-page showcase highlighting technical skills, personal projects, class work, and direct access to my CV.

## Features

- **Compact one-page layout:** Intro, skills grid, personal & class projects, education/experience summary, and contact section.
- **Dynamic ambient backdrop:** Hovering or focusing on any project band smoothly transitions the background using project-specific `.webp` assets ([js/main.js](js/main.js)).
- **Interactive UI assets:** Custom framed previews and two-state (`idle` / `pressed`) action buttons.
- **Responsive & accessible:** Fluid `rem`-based styling ([styles.css](styles.css)), keyboard focus indicators, and `prefers-reduced-motion` support.
- **Direct CV & links:** One-click access to my [PDF CV](assets/docs/alejandro_paredes_cv.pdf), GitHub profile, YouTube channel, and playable browser build of *I Wanna Be The Flixel*.

## Featured Projects

- **YouTube Creator (`@nosoydarku`):** 135,000+ subscribers and 100M+ views, produced end-to-end in English.
- **I Wanna Be The Flixel:** Independent 2D platformer built with Haxe & HaxeFlixel ([repository](https://github.com/AlexPA26/I-Wanna-be-The-Flixel/) · browser build in `assets/game/`).
- **Image & Video Editing:** Long- and short-form editing in VEGAS Pro / Premiere Pro and visual design in Photoshop.
- **Creature Nexus (Class Project):** Card game built with Java, Spring, and MySQL ([repository](https://github.com/AlexPA26/Project-Creature-Nexus)).

## Structure

```text
.
├── index.html          # Main single-page portfolio
├── styles.css          # Layout, responsive rules, and UI styling (rem-based)
├── favico.png          # Site favicon
├── js/
│   └── main.js         # Dynamic project backdrops and button press states
└── assets/
    ├── docs/           # CV PDF (alejandro_paredes_cv.pdf)
    ├── game/           # Browser build of I Wanna Be The Flixel
    ├── images/         # Project screenshots and background (.webp)
    └── ui/             # Custom button and frame assets
```

## Running Locally

This is a static HTML/CSS/JS site with no build step required. Open `index.html` through a local static server (for example, VS Code Live Server or Python):

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

