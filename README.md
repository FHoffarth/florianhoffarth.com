# florianhoffarth.com

Kommunalverwaltung · Führung · Digitalisierung · Kommunikation

This repository contains the personal professional website of Florian Hoffarth.
The site serves as a compact professional evidence layer and digital appendix to
the CV, covering projects, publications and professional background.

**Live site:** <https://florianhoffarth.com>

## About

The site presents a professional profile in German, structured around:

- work in public administration
- leadership and project coordination
- digital transformation
- selected digital projects
- research and publications
- verifiable references and contact details

## Technical setup

- static HTML and CSS
- no JavaScript
- no build step, no package manager, no dependencies
- system fonts
- local assets only
- no analytics, no tracking, no cookies, no external embeds
- served by Railway Websites at the apex, with a 308 redirect for `www`

The pages can be opened directly in a browser; no tooling is required.

## Deployment

The **Deploy personal website to Railway** workflow runs on pushes to `main`.
It builds the allowlisted public files with
`node scripts/build-railway-website.mjs <new-output-directory>`, uploads that
directory, and verifies the live static release. The GitHub Pages workflow
retains the previous site and its GitHub Pages privacy notice during the
rollback window.

The Railway token is named `florianhoffarth-website-github-actions` under
**florianhoffarth-website → Settings → Tokens**, scoped to `production`.
GitHub stores its value as `RAILWAY_TOKEN` under
**Settings → Secrets and variables → Actions → Repository secrets**. To rotate
it, create a replacement project token for the same environment, update the
secret, and run the Railway workflow from `main`. Check the static release and
live tests before revoking the old token.

## Project structure

```text
index.html                  Professional profile
impressum.html              Legal notice
datenschutz.html            Privacy notice
styles.css                  Shared layout and responsive rules
assets/portrait.png         Local portrait image
.github/workflows/railway-website.yml Railway deployment
.github/workflows/pages.yml GitHub Pages deployment
```

## Privacy

- no analytics
- no cookies
- no tracking
- no external embeds
- local assets only

Full details are published in the [privacy notice](https://florianhoffarth.com/datenschutz.html).
