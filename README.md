# Daniel Rojas — Portfolio

[![CI](https://github.com/darojasrm/daniel-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/darojasrm/daniel-portfolio/actions/workflows/ci.yml)

**Live:** [daniel-rojas-dev.vercel.app](https://daniel-rojas-dev.vercel.app/)

My personal site: who I am as a full-stack developer, what I've built, and how to reach me.

![Portfolio preview](public/og-image.png)

## Featured project

**[Loonly](https://every-penni.vercel.app/)**: personal finance for Canadian freelancers. It tracks
expenses and income, shows the GST/HST registration limit and builds a yearly T2125 summary.
React, Express, PostgreSQL. [Source code](https://github.com/darojasrm/Every-Penni)

## Tech stack

- **React 19** with **Vite 8**
- **Tailwind CSS 4** plus a small custom stylesheet (`src/styles/main.css`)
- **ESLint** for code quality
- **GitHub Actions** for CI and **Vercel** for hosting

## Project structure

```text
src/
├── components/   # One component per page section (Navbar, Hero, Experience, Projects, Skills, About, Contact)
├── data/         # Content kept apart from layout: experience.js, projects.js, skills.js
├── styles/       # Shared classes: panels, buttons, tags, project cards
└── main.jsx
public/           # Served as-is: logo, project screenshots, link-preview image
```

To add or update a project, edit `src/data/projects.js`. Its `status` field (`"live"` or
`"building"`) controls both the Projects section and the pipeline box in the hero.

## Running locally

Requires **Node.js 22**.

```bash
npm install
npm run dev       # http://localhost:5173
```

| Script            | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the dev server with hot reload |
| `npm run lint`    | Check the code with ESLint           |
| `npm run build`   | Build the production site to `dist/` |
| `npm run preview` | Serve the built site locally         |

## CI and deployment

- Every pull request and every push to `main` runs **install → lint → build** in GitHub Actions
  ([workflow](.github/workflows/ci.yml)). A broken build shows up on the PR before it is merged.
- Vercel deploys `main` to production automatically and gives each pull request its own preview URL.

## Contact

- [LinkedIn](https://www.linkedin.com/in/daniel-rojas-developer)
- [GitHub](https://github.com/darojasrm)
