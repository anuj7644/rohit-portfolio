# ROHIT.DEV — Personal Portfolio

[![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)](https://vite.dev/)
[![Framer Motion](https://img.shields.io/badge/Animation-Framer_Motion-0055ff)](https://motion.dev/)

A responsive personal portfolio for Rohit Dhungel, an IT student and technology enthusiast. The site presents a short introduction, areas of interest, selected projects, education, and contact options in a minimal interface with switchable light and dark themes.

## Features

- Responsive single-page layout with section navigation.
- Light and dark themes, with the selected theme saved in the browser.
- Reduced-motion support and keyboard-accessible navigation.
- Project and profile images can be supplied from `public/images/`.
- Contact form validates input and opens a prefilled email draft when an address is configured. It does not send or store messages on a server.
- Social and project links are configurable; unset links are not displayed.
- SEO metadata, Open Graph tags, and a custom favicon.

## Technologies

- React 19 and TypeScript
- Vite
- Framer Motion
- Lucide React
- CSS

## Screenshots

No screenshots are included yet. Add genuine captures of the site here when available. Project preview images can be added in `public/images/` and configured in `src/config.ts`.

## Project structure

```text
.
├── public/
│   ├── favicon.svg
│   └── images/          # Add profile and project images here
├── src/
│   ├── App.tsx          # Page sections and interactions
│   ├── config.ts        # Personal details, links, projects, and skills
│   ├── main.tsx         # React entry point
│   └── styles.css       # Responsive styles and themes
├── index.html           # Document metadata
├── package.json
└── vite.config.ts
```

## Installation

Requirements: Node.js 20.19+ or 22.12+, and npm.

```bash
npm install
```

## Local development

```bash
npm run dev
```

Vite prints the local URL when the development server is ready.

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Deployment

The site can be deployed to any static hosting provider. For Vercel or Netlify, import the repository and use:

- Build command: `npm run build`
- Publish directory: `dist`

No live deployment URL is configured.

## Personalization

Edit `src/config.ts` to configure the email address, social profile URLs, project links, preview image paths, and other portfolio content. Add your portrait as `public/images/profile.jpg`; optional project images are documented in `public/images/README.md`.

## Author

**Rohit Dhungel**
