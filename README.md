# Takun Purba — Portfolio

Personal portfolio website for showcasing Takun Purba’s background, projects, work experience, and contact information.

**Live site:** [tpurba.github.io/portfolioWebsite](https://tpurba.github.io/portfolioWebsite/)

## Pages

- **Home** — introduction, professional highlights, and technology stack.
- **About** — education, communication skills, and location/availability.
- **Projects** — project summaries, technology tags, preview images, and links.
- **Experience** — work history and accomplishments.
- **Contact** — contact details and an inquiry form that opens the visitor’s default email app.

The site uses React Router’s `HashRouter` for page navigation.

## Built with

- React 19 and TypeScript
- Vite
- Tailwind CSS 4
- React Router
- Lucide icons

## Run locally

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Vite prints the local URL in the terminal.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Type-check and create the production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint. |
| `npm run deploy` | Build and publish `dist/` to the `gh-pages` branch. |

## Project structure

```text
src/
├── App.tsx                 # Hash-based page routes
├── components/
│   └── SiteHeader.tsx      # Shared navigation and social links
├── data/
│   └── projects.json       # Project descriptions and image keys
├── pages/
│   ├── About/
│   ├── Contact/
│   ├── Experiences/
│   ├── Home/
│   └── Projects/
└── assets/                 # Page and project images
```

Project card images are imported and mapped in `src/pages/Projects/Projects.tsx`; add an image key to the corresponding entry in `src/data/projects.json` when adding a project preview.

## Deployment

The production build is configured for GitHub Pages at `/portfolioWebsite/`. Run:

```bash
npm run deploy
```

The `deploy` script runs the production build first, then publishes the generated `dist/` directory using `gh-pages`.
