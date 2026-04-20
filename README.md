# Response Tool

## Local development

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

## Deploy to GitHub Pages

This project includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

1. Push the project to a GitHub repository.
2. In GitHub, open `Settings > Pages`.
3. Under `Build and deployment`, set `Source` to `GitHub Actions`.
4. Push to the `main` branch, or run the `Deploy to GitHub Pages` workflow manually.

The workflow builds the Vite app with the correct repository base path, then deploys the `dist` folder to Pages.
