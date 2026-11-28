# Stillform — Product Landing Page

A polished, responsive React landing page for Stillform, a fictional independent design studio and its Halo ambient desk light. The visual direction pairs editorial typography, a warm neutral palette, vivid chartreuse accents, and a CSS-built product sculpture.

## Preview

Run the development server (see below) to preview the page locally. The page includes a hero, product story, feature overview, product spotlight, studio note, and an early access form.

## Technologies

- React 18
- Vite 6
- Lucide React icons
- CSS (responsive layout, custom product illustration, and motion)

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Vite prints the local URL in the terminal. Open it in a browser to view the page. The development server supports hot reload.

## Production build

```bash
npm run build
npm run preview
```

The optimized site is written to `dist/`. The preview command serves that production build locally.

## Project structure

```text
.
├── index.html
├── package-lock.json
├── package.json
├── vite.config.js
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── styles.css
│   └── components/
│       ├── Header.jsx
│       ├── Logo.jsx
│       ├── ProductSculpture.jsx
│       └── SectionLabel.jsx
└── .gitignore
```

## Customize the website

- Update the product name, story, calls to action, and feature content in `src/App.jsx`.
- Adjust the shared color palette, typography, responsive breakpoints, and motion in `src/styles.css`.
- The Halo product illustration is built from CSS shapes in `src/components/ProductSculpture.jsx`, so it can be styled without managing external image assets.
- Replace the Google Fonts in `index.html` if you want to use a different typeface. A network connection is needed to load those fonts; system fallbacks remain available.
- The signup form currently provides an on-page confirmation only. Connect it to an email platform or backend before collecting real subscriptions.
