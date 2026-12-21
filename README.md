# gameplane-website

Public marketing + documentation website for [Gameplane](https://github.com/GameplanePanel/Gameplane) — a Kubernetes-native game server control panel.

Live site: **https://gameplane.net/**

Built with [Astro](https://astro.build), Tailwind CSS 4, and self-hosted JetBrains Mono / Geist fonts. Fully static — no client framework.

This repo is mounted as the `website/` git submodule of the main [Gameplane](https://github.com/GameplanePanel/Gameplane) repo. The visual source of truth is `website.fig` in this repo (edited through OpenPencil or Figma, exported to `website-export/`); design changes happen there first, then get translated to code here.

## Commands

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at `localhost:4321` |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build (served under the deploy base path) |
| `npm run check` | Type-check (`astro check`) |
| `npm run lint` | ESLint |

## Deployment

Pushes to `master` deploy to GitHub Pages via `.github/workflows/deploy.yaml`. Pull requests are gated by `.github/workflows/ci.yaml` (lint, type-check, build, plus the dashboard demo and dev container builds). The deploy also builds the dashboard demo into `/demo/` (see `demo/README.md`).

The site is served from the root of the custom domain `gameplane.net` (`CUSTOM_DOMAIN` in `src/config.ts`, `public/CNAME`). All internal links go through `withBase()` from `src/lib/url.ts` — never hardcode root-relative hrefs, so unsetting `CUSTOM_DOMAIN` (base path `/website`) keeps working.

### Custom domain

The domain is set by `CUSTOM_DOMAIN` in `src/config.ts` and `public/CNAME`. To move to another domain, change both, point its DNS at GitHub Pages and set the domain in the repository's Pages settings.

## License

AGPL-3.0-or-later, same as the main Gameplane repo.
