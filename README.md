# Baarath S — Résumé Website

A responsive, single-page developer portfolio built with Angular 20. Content lives in `src/app/app.ts`, so the profile, roles, projects, skills, AI-assisted engineering section, education, and certifications can be edited without touching the template.

Features: light/dark theme, sticky navigation with scroll spy and mobile menu, resume PDF download, copy-email button, section reveal animations, print / save-as-PDF stylesheet, responsive layouts, SEO/Open Graph metadata, and accessibility basics (skip link, focus states, reduced-motion support).

## Local development

```bash
npm install
npm start
```

Open `http://localhost:4200/`.

## Build

```bash
npm run build
```

Output: `dist/baarath-resume/browser`.

## Deploy for free

### GitHub Pages (recommended)

1. Create a GitHub repository and push this project to its `main` branch.
2. In the repository, go to **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. The workflow at `.github/workflows/deploy.yml` builds and publishes automatically on every push to `main`.
4. Your site will be live at `https://<owner>.github.io/<repo>/` (or `https://<owner>.github.io/` for a repository named `<owner>.github.io`).

### Netlify

1. Push the project to GitHub/GitLab/Bitbucket.
2. In Netlify, choose **Add new site → Import an existing project** and pick the repository.
3. Build settings are read from `netlify.toml` automatically; deploy as-is.

### Vercel

1. Import the repository in Vercel.
2. Set **Framework Preset** to Angular, **Build Command** to `npm run build`, and **Output Directory** to `dist/baarath-resume/browser`.

## Tests

```bash
npm test -- --browsers=ChromeHeadless
```

Set `CHROME_BIN` to your Chrome/Chromium executable path if it is not on `PATH`.
