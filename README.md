# Somewhere In Between

A frontend-only, six-chapter letter from Arman. The story moves from a midnight landscape through appreciation and reflection to warmer, illustrated moments, a personal letter, and a sunrise.

## Run locally

Use Node.js 22.12 or later.

```sh
npm install
npm run dev
npm run build
npm run preview
```

Vite writes the production site to `dist/`. The preview command serves that build locally.

## Make it yours

- Edit [personalConfig.js](src/data/personalConfig.js) to set the recipient, nickname, sender, taglines, and optional features. The nickname takes precedence when supplied. With both names blank, the letter begins “Heyyy you.”
- Edit [story.js](src/data/story.js) for the opening lines, appreciation notes, reflection, growing feelings, finale, and surprise.
- Edit [personalLetter.js](src/data/personalLetter.js) for the handwritten letter and its downloadable PNG. Its greeting and signature come from the same recipient and sender configuration.

## Deploy to Vercel

Import the repository and select `somewhere-in-between` as the project root if the repository contains this directory. Choose the **Vite** framework preset, use `npm install` as the install command, `npm run build` as the build command, and `dist` as the output directory. Deploy and open the generated link on a phone before sharing it.

This single scrolling page uses no client-side router and needs no rewrite configuration. The site has no analytics, cookies, or visitor tracking. The `noindex` and `nofollow` directives discourage search indexing. Anyone with access to a public Vercel URL can still read the site, and the deployed files include the personalized text. Use deployment access controls if you need a private link.

Suggested domains, subject to availability, include `somewhere-in-between.vercel.app`, `an-unfinished-chapter.vercel.app`, and `slowly-but-surely.vercel.app`.

## Project layout

```text
somewhere-in-between/
├── static/
│   ├── favicon.svg
│   ├── film-grain.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── Illustrations.jsx
│   │   ├── Landscapes.jsx
│   │   └── Letter.jsx
│   ├── data/
│   │   ├── personalConfig.js
│   │   ├── personalLetter.js
│   │   └── story.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```
