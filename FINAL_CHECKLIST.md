# Evaluation checklist

## Team ownership (proposed; not historical contribution claims)
- Archit (Kamikaze-1945): Books, SearchBar, BookCard, useDebounce, onlineBooks, catalogue tests. Demonstrate search/filter/sort, 300ms delay, pagination, retry and dynamic navigation.
- Raghav Mehta (raghav-mehta06): AuthContext, AuthProvider, useAuth, Login, Signup, ProtectedRoute, Navbar, Profile, apiClient. Demonstrate validation, guest redirect, session refresh, logout and HTTP error handling.
- Anshul Goyal (AnshulGoyal1677): App lazy routes/Suspense, BookDetails, OnlineBookDetails, ReadingProvider, ReadingDashboard, reviews, deployment. Demonstrate progress/status, reviews, online details and build chunks.
- Jyot (jyotmehta): Redux store/slice, Wishlist, AddBook, bookManagement, bookLookup ISBN, confirmation dialogs. Demonstrate CRUD, lookup, wishlist persistence and account separation.

All members should genuinely review, test, understand and contribute improvements. Department notice prohibits submitting AI-generated work without significant personal contribution. This package is a reference implementation for your team to review and adapt, not evidence of individual work.

## Required local checks
- [ ] npm install and npm audit --omit=dev; inspect full npm audit too
- [ ] npm run lint, npm test, npm run test:coverage, npm run build
- [ ] Browser: guest redirect, signup invalid/duplicate email, login invalid/valid, refresh, logout
- [ ] Browser: add/edit/delete own book, check another account cannot edit via UI, check no unintended data loss
- [ ] Browser: wishlist account A/B and guest isolation, reload persistence
- [ ] Catalogue: debounce, sort/filter, load two pages, offline error/retry, end of results
- [ ] Online book details, ISBN lookup success/failure, manual entry fallback
- [ ] Reading status/progress, review, reading list isolation
- [ ] Keyboard modal Escape/Tab; mobile 375px and desktop 1440px, no overflow
- [ ] Commit genuine member changes and lockfile; merge via pull requests; deploy and verify deep links
- [ ] Rehearse demo and independent viva

## Coverage interpretation
Earlier 92% figures only covered imported files. New Jest configuration includes most source files, so the reported total may fall; it is more representative. Do not claim new tests pass until the local commands succeed. The previous baseline passed 22 tests on the user's PC; the consolidated version contains 37 tests across 13 suites but has not been executed here because npm registry DNS failed. ESLint ran successfully against the source with the original uploaded dependencies. JavaScript/JSX parsing passed. Vite build attempt was blocked by missing Linux Rolldown native binding.

## Rubric mapping
UI/JS (8): original responsive CSS, reusable components, modern JS, mobile refinements. React (10): JSX, hooks, Context/Redux, route params, controlled forms. API (5): fetch, pagination, loading/error/retry, details/ISBN. Testing/deployment (7): Jest/RTL, lint, lazy imports, configs; actual GitHub history/deployment must be demonstrated. Individual viva (5) and presentation (5): team must prepare independently.
