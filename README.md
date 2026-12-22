# Roshan Bajgain, portfolio

My portfolio as a full-stack developer working in React, Next.js, Python and FastAPI.

**[View the live site](https://calm-parfait-f508cb.netlify.app)** · [Resume (PDF)](https://calm-parfait-f508cb.netlify.app/Roshan-Bajgain-Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/roshan-bajgain/)

[![Home page of the portfolio in the dark theme](docs/screenshot.jpg)](https://calm-parfait-f508cb.netlify.app)

## Features

- Dark and light themes, with the visitor's choice remembered
- Project showcase with screenshots and links to the code
- Skills matched to the projects that use them
- Contact form with validation, which opens the visitor's email app until an email key is set
- Scroll animations that respect the reduced-motion setting
- Responsive layout, keyboard navigation, sitemap and link previews

## Built with

Next.js (App Router), React, TypeScript, Tailwind CSS and Motion. Hosted on Netlify.

## Run it locally

```bash
git clone https://github.com/roshan-bajgain/portfolio.git
cd portfolio
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the site while you edit it |
| `npm run build` | Builds the version you publish |
| `npm start` | Runs the built version |
| `npm run lint` | Checks code quality |
| `npm run typecheck` | Checks TypeScript |

## Change the content

Text, projects, skills and experience live in `src/data`, so most updates don't touch a component. Every push to `main` publishes the site.

[docs/GUIDE.md](docs/GUIDE.md) explains how the site was built, how each feature works, and how to change it.
