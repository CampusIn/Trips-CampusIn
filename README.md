# CampusIn Trips Website

Homepage implementation for CampusIn Trips, built with React, TypeScript, Vite, Tailwind v4, GSAP, and Framer Motion.

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- GSAP (hero and section entry animations)
- Framer Motion (GodUI-based interactive components)
- Oxlint (linting)

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Start development server

```bash
npm run dev
```

### 3) Build for production

```bash
npm run build
```

### 4) Run lint checks

```bash
npm run lint
```

### 5) Preview production build locally

```bash
npm run preview
```

## Project Structure

```text
src/
  components/
    godui/         # GodUI-inspired interactive components (accordion, parallax, stack, pixel grid)
    layout/        # Header + mobile menu
    sections/      # Page sections (hero, trips, why travel, stories, faq, footer)
    ui/            # Shared UI primitives
  data/            # Static content/data objects
  pages/           # Page containers (currently HomePage)
  App.tsx
  main.tsx

public/
  assets/
    images/
    videos/
```

## Current Homepage Sections

- Hero (video background rotation)
- Upcoming Trips (auto-playing/switchable card carousel)
- Why Travel With Us (scroll-stack reasons section)
- The Tribe in Action (parallax photo wall)
- FAQ (GodUI accordion)
- Footer (pixel grid background treatment)

## Assets and Media

- Hero videos are served from:
  - `public/assets/videos/hero-bg.mp4`
  - `public/assets/videos/hero-bg-2.mp4`
  - `public/assets/videos/hero-bg-3.mp4`
- Global favicon is:
  - `public/assets/images/favicon.svg`

## Internal Notes

- This is a private internal project (not open source).
- Keep section styles consistent with the current visual language (cream + black base, dot textures, premium motion).
- Prefer updating data in `src/data/home.ts` where possible instead of hardcoding repeated strings.
- Before shipping UI changes, run:
  - `npm run build`
  - `npm run lint`

## License

Private project. All rights reserved.
