# Project Catalog

A catalog of web projects. Each project page has its own theme and its own transition.

Live: https://cycoconutz.github.io/portfolio-tabs/

Built with React, TypeScript, Vite and React Router (hash routing, for GitHub Pages).

## Commands

```bash
npm install
npm run dev      # local dev server
npm run build    # type check and production build
npm run lint
npm run preview  # serve the production build
```

Pushing to `main` deploys to GitHub Pages.

## Adding a project

1. Add a WebP screenshot to `src/assets/shots/`.
2. Add an entry to `src/data/projects.ts`, including the screenshot's `shotSize`.
3. Add its theme tokens to `src/theme/themes.css` and load any new fonts in `index.html`.
4. Pick a wipe. For a new one, add it to `src/transitions/wipes.ts` and `src/index.css`.

## Transition timing

Every wipe's cover animation, including stagger delays, must finish within `COVER_MS`,
and its reveal within `REVEAL_MS`. Both are in `src/transitions/TransitionProvider.tsx`.
