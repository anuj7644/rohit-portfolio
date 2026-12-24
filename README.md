# Rohit Dhungel — Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Framer Motion](https://img.shields.io/badge/Animation-Framer_Motion-0055ff)](https://motion.dev/)

A responsive personal portfolio for Rohit Dhungel, an IT student and technology enthusiast. The site presents a short introduction, areas of interest, selected projects, education, and contact options in a minimal interface with switchable light and dark themes.

## Features

- Responsive single-page layout with section navigation.
- Light and dark themes, with the selected theme saved in the browser.
- Reduced-motion support and keyboard-accessible navigation.
- Project and profile images can be supplied from `public/images/`.
- Contact form validates input and submits messages to Formspree for email delivery.
- Social and project links are configurable; unset links are not displayed.
- SEO metadata, Open Graph and Twitter cards, JSON-LD, sitemap, robots configuration, and a custom favicon.

## Technologies

- Next.js 16 and React 19
- TypeScript
- Framer Motion
- Lucide React
- CSS

## Screenshots

No screenshots are included yet. Add genuine captures of the site here when available. Project preview images can be added in `public/images/` and configured in `src/config.ts`.

## Project structure

```text
.
├── public/
│   ├── admin/          # Sveltia CMS UI and configuration
│   ├── favicon.svg
│   └── images/          # Add profile and project images here
├── content/
│   └── blog/            # Sveltia-managed Markdown posts
├── src/
│   ├── app/
│   │   ├── layout.tsx   # Metadata, analytics, and document layout
│   │   ├── page.tsx     # Portfolio page sections and interactions
│   │   └── blog/        # Runtime blog index and post pages
│   ├── lib/
│   │   └── blog.ts      # GitHub-backed published post loading and Markdown rendering
│   ├── config.ts        # Personal details, links, projects, and skills
│   └── styles.css       # Responsive styles and themes
├── next.config.ts       # Next.js configuration
├── package.json
└── package-lock.json
```

## Installation

Requirements: Node.js 20.9+ or a newer supported Node.js release, and npm.

```bash
npm install
```

## Local development

```bash
npm run dev
```

Next.js prints the local URL when the development server is ready.

## Production build

```bash
npm run build
npm start
```

The production build runs on the Next.js server runtime.

## Deployment

Deploy to Vercel using its detected Next.js framework settings. Do not configure a static output directory; the runtime blog reads published Markdown posts from the public GitHub repository and refreshes the cached content every 60 seconds.

CMS commits become available on the live site without triggering a deployment. Newly published posts may take up to 60 seconds to appear on the homepage, blog index, and sitemap.

The canonical production URL is `https://www.anujdhungel.com.np`.

## SEO and analytics settings

Copy `.env.example` to `.env.local` and set the following values:

- `NEXT_PUBLIC_SITE_URL=https://www.anujdhungel.com.np`
- `GOOGLE_SITE_VERIFICATION=` — the Google Search Console verification token, not the full `<meta>` tag
- `NEXT_PUBLIC_GTM_ID=` — your container ID in `GTM-...` format
- `NEXT_PUBLIC_GA4_ID=G-FJTPJZC274` — direct GA4 fallback; GTM suppresses direct GA4 loading

### Where to find the Google values

**Google Search Console verification**

1. Open Google Search Console.
2. Choose `URL prefix`.
3. Enter `https://www.anujdhungel.com.np/`.
4. Select `HTML tag`.
5. Copy only the `content` value from the `<meta name="google-site-verification" content="...">` tag.
6. Set `GOOGLE_SITE_VERIFICATION` to that value in Vercel and redeploy.

**Google Analytics Measurement ID**

1. Open Google Analytics.
2. Open `Admin` → `Data Streams`.
3. Select the web stream for `anujdhungel.com.np`.
4. Copy the Measurement ID beginning with `G-`.
5. Use `G-FJTPJZC274` for direct GA4 mode or place it inside the configured GTM container.

Do not use a GTM container ID (`GTM-...`) as `NEXT_PUBLIC_GA4_ID`.

**Google Tag Manager**

1. Open Google Tag Manager.
2. Create or select a web container.
3. Copy the container ID beginning with `GTM-`.
4. Set `NEXT_PUBLIC_GTM_ID` in Vercel.
5. In GTM, add a Google Analytics GA4 Configuration tag using `G-FJTPJZC274`.
6. Set the trigger to `All Pages`, publish the container, and redeploy.

## Publishing blog posts with Sveltia CMS

Open `/admin/` on the deployed site. The CMS stores Markdown posts in `content/blog/` and uploaded images in `public/images/blog/`. Only posts whose **Published** field is enabled appear on the blog, homepage article list, and sitemap.

For local editing, run `npm run dev`, open `http://localhost:5000/admin/` in a Chromium browser, choose **Work with Local Repository**, and select this repository folder. Sveltia saves changes locally for you to review and commit.

For production editing, use Sveltia’s **Sign In with Token** option and create a fine-grained GitHub token limited to `anuj7644/rohit-portfolio` with **Contents: Read and write** permission. Do not put that personal token in `.env` or commit it; Sveltia stores it in the browser. Saving a published post to `main` updates the live site automatically; cached content refreshes within 60 seconds without a deployment.

## Personalization

Edit `src/config.ts` to configure the email address, Formspree endpoint, social profile URLs, project links, preview image paths, and other portfolio content. Add your portrait as `public/images/profile.jpg`; optional project images are documented in `public/images/README.md`.

## Author

**Rohit Dhungel**
