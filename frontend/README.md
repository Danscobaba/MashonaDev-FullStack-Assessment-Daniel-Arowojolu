# Mashona Logistics Frontend

This folder contains the React application for the Mashona Logistics assessment. It handles authentication, session restoration, protected routing, and the dashboard UI that consumes the backend APIs.

For full setup instructions, database bootstrapping, and demo credentials, use the root [README](../README.md).

## Scripts

- `npm run dev` starts the Vite development server
- `npm run build` creates the production bundle
- `npm run lint` runs ESLint checks
- `npm run preview` previews the production build locally

## Structure

```text
src/
  app/        # app bootstrapping, providers, router, global styles
  features/   # business modules such as auth and dashboard
  shared/     # reusable layouts, config, API helpers, pages, and UI primitives
  main.tsx    # root entry point
```

## Conventions

- Keep app-level setup in `src/app`
- Keep feature-specific screens and components inside `src/features/<feature-name>`
- Keep reusable building blocks in `src/shared`
- Use the `@/` path alias for imports from `src`
- Prefer adding new business areas as features instead of growing a flat `pages` folder
