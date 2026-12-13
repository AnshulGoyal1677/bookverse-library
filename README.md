# BookVerse — Digital Library

React/Vite frontend for browsing books, keeping reading lists and wishlists, and managing user-added books. Chitkara University Front End Engineering-II PE-III.

## Run locally (Windows PowerShell)
Use Node.js 22.12+ or a supported newer LTS release. Open this folder (the one with package.json) in VS Code.

```powershell
npm install
npm audit --omit=dev
npm run lint
npm test
npm run test:coverage
npm run build
npm run dev
```

This archive is based on the supplied testing ZIP, not the later Windows working directory. Its original dependency lock predates your local audit fixes. `npm install` refreshes it; inspect `npm audit` and apply compatible updates before deployment. Avoid `--force`. Once updated, commit package.json and package-lock.json, and use `npm ci` for reproducible installs. Stop Vite before changing dependencies on Windows.

## Architecture
- App: React Router, protected routes, lazy route imports and Suspense.
- AuthProvider and useAuth: shared demo session, signup/login/logout. ReadingProvider: per-account reading progress.
- Redux Toolkit: per-account store and wishlist persistence, duplicate protection.
- Catalogue: local debounced filtering, sort, pagination and retry; Open Library search and work details. ISBN lookup can prefill Add Book.
- CRUD: users may add, edit and delete their own user-added records. Starter books remain available. All changes are browser-local.
- Reusable cards, controlled inputs, accessible native confirmation dialogs and toast notifications.

## Deployment
Vercel: import the GitHub repo, choose Vite, build `npm run build`, output `dist`. `vercel.json` supplies SPA rewrites. Netlify: use the same build/output; `public/_redirects` is copied by Vite. Test refreshes on `/catalogue` and `/books/1` and authentication flows. No API key is needed. Actual deployment and GitHub pushes are not included in this archive.

## Limitations
Educational client-side prototype only. LocalStorage holds demo credentials in plain text; use fictitious accounts and passwords, never real credentials. Client-side route/ownership checks are not server authorization. Data is not shared between devices. External books may display explicitly labeled sample prices; Open Library may be unavailable. Jest tests mock external requests; live API and browser testing remain necessary. No production security or full rubric score is guaranteed.

See FINAL_CHECKLIST.md for validation and team responsibilities. Older VIVA_GUIDE.md and TESTING_GUIDE.md were replaced with the current checklist to avoid stale file references.
