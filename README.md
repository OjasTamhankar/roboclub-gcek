# RoboClub GCEK website

Static React and Vite site. Project details and workspace resources are edited in `src/data/siteContent.js`; published images and the team intro video are in `public/assets/`.

## Local preview

```sh
npm ci
npm run dev
```

## GitHub Pages deployment

Create a **public** repository named `roboclub-gcek` under the connected GitHub account and push this project to its `main` branch. The workflow in `.github/workflows/deploy.yml` builds and deploys the site automatically to `https://ojastamhankar.github.io/roboclub-gcek/`.

GitHub Pages on GitHub Free requires public repositories, so the source code and included media will be publicly accessible in that repository.
