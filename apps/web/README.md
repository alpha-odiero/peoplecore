# PeopleCore Web Admin

React + Vite + TypeScript frontend for the PeopleCore employment management system.

## Stack

- React 19 + TypeScript
- Vite 7 (dev server configured on port 5173)
- Tailwind CSS 4 via `@tailwindcss/vite`
- React Router 7
- TanStack React Query 5
- React Hook Form, Zod, and `@hookform/resolvers`
- Sonner for toasts

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:5173>.

Copy `.env.example` to `.env` to override the API base URL:

```bash
cp .env.example .env
```

| Variable                          | Default                                      | Description                                      |
| --------------------------------- | -------------------------------------------- | ------------------------------------------------ |
| `VITE_API_BASE_URL`               | `http://localhost:3000/api/v1`               | Base URL used by `src/lib/api.ts`                |
| `VITE_API_TIMEOUT_MS`             | `90000`                                      | Request timeout used by `apiClient`              |
| `VITE_SITE_URL`                   | `https://peoplecore-theta.vercel.app`        | Public URL for canonicals, sitemap, and social cards |
| `VITE_GOOGLE_SITE_VERIFICATION`   | unset                                        | Optional Google Search Console token             |
| `VITE_BING_SITE_VERIFICATION`     | unset                                        | Optional Bing Webmaster Tools token              |

Production builds without `VITE_API_BASE_URL` use `https://peoplecore-duam.onrender.com/api/v1`. Production builds never use localhost for SEO URLs; `VITE_SITE_URL` falls back to the public Vercel domain.

The backend lives at `../../../backend` and must be running for the app to load real data.

## Scripts

| Command             | Description                                        |
| ------------------- | -------------------------------------------------- |
| `npm run dev`       | Start the development server                       |
| `npm run build`     | Typecheck (`tsc -b`) and build to `dist/`          |
| `npm run typecheck` | Run the TypeScript project check                   |
| `npm run preview`   | Serve the production build                         |
| `npm run seo:check` | Validate generated SEO files and HTML in `dist/`   |

Run `npm run seo:check` after `npm run build`. `npm run typecheck` and `npm run build` pass; the build emits only upstream Zod dependency-comment warnings.

## Source layout

```text
src/
├── app/App.tsx               # Route table
├── assets/                   # Light and dark PeopleCore logo images
├── components/
│   ├── auth/ProtectedRoute.tsx
│   ├── layout/AppLayout.tsx  # Sidebar, header, command palette, notification bell
│   ├── seo/SeoHead.tsx       # Per-route title, meta, canonical, and JSON-LD
│   └── ui/                   # Reusable Button, Input, Logo, Modal, PageHeader, StatCard
├── config/
│   ├── seo.ts                # Central SEO source of truth
│   ├── site.ts               # Public site URL compatibility wrapper
│   ├── public-pages.ts       # Indexable route metadata and feature content
│   └── structured-data.ts    # Shared JSON-LD builders
├── features/
│   ├── auth/                 # Login and register screens
│   ├── marketing/            # Public homepage, feature, about, FAQ, and legal pages
│   └── ...                   # API-backed workspace screens
├── lib/
│   ├── api.ts                # Typed API client and domain clients
│   ├── auth.tsx              # API-backed auth context and permission helper
│   └── seo.ts                # Client-side SEO URL and metadata helpers
├── index.css                 # Tailwind theme tokens and global styles
└── main.tsx                  # Providers (QueryClient, AuthProvider, Router, Toaster)
```

The `@` alias points to `src/` (see `vite.config.ts` and `tsconfig.app.json`).

## Routes

Public and indexable: `/`, `/features`, `/features/:slug`, `/about`, `/faqs`, `/docs`, `/privacy-policy`, `/terms-of-service`.

Public but `noindex`: `/login`, `/register`.

Everything below requires authentication and renders inside `AppLayout` with `noindex`:

- Overview: `/dashboard`, `/activity`, `/reports`
- Core HR: `/employees`, `/employees/:id`, `/org/departments`, `/org/chart`
- Workflows: `/approvals`, `/tasks`, `/calendar`, `/leave`, `/attendance`, `/payroll`
- Talent: `/recruiting`, `/onboarding`, `/performance`
- Administration: `/admin/users-roles`, `/admin/audit`, `/admin/import-export`, `/settings`

Unknown routes render a branded 404 page and are `noindex`. Existing private URLs other than the dashboard remain unchanged; the workspace home is now `/dashboard`.

## Auth and data

Authentication is API-backed in `src/lib/auth.tsx` through `authApi.login()`, `authApi.register()`, `authApi.me()`, and `authApi.logout()`.

Cached local storage keys are `ems_access_token`, `ems_tenant_slug`, and `ems_auth_session`. Stale sessions are cleared when `authApi.me()` fails. `hasPermission()` gates navigation entries and actions.

`src/lib/api.ts` provides typed domain clients for all integrated features. Requests include bearer-token injection, tenant headers, 15-second timeout/cancellation, and refresh-token retry.

Known gaps: the org chart uses department data until a hierarchy API exists, and reports derive from existing APIs until a dedicated aggregate endpoint exists.

## UI notes

- Sidebar collapses to a drawer on small screens.
- Light/dark theme is persisted under `ems_theme`.
- Ctrl/Cmd + K opens the page search palette.
- Header notification bell reads from the notifications API.

## SEO

The app remains a client-rendered SPA, so SEO is handled in two layers:

- `vite.config.ts` emits static HTML shells for all 15 public routes plus `private/index.html`, `404.html`, `robots.txt`, and `sitemap.xml`. Public shells contain unique titles, descriptions, canonicals, Open Graph, Twitter, verification tokens, and JSON-LD.
- `src/components/seo/SeoHead.tsx` updates the same tags per route after navigation and marks auth/workspace routes as `noindex, nofollow`.

All canonical and social URLs come from `VITE_SITE_URL`. Set that variable in Vercel to the exact production domain before deploying. Verification tokens are optional and are only added when configured.

After deployment, verify:

```text
https://peoplecore-theta.vercel.app/robots.txt
https://peoplecore-theta.vercel.app/sitemap.xml
https://peoplecore-theta.vercel.app/og-image.png
```

Run `npm run seo:check` after every production build to validate the generated SEO output. Submit the sitemap in Google Search Console and Bing Webmaster Tools. Documentation:

- `docs/seo/SEO_AUDIT_AND_IMPLEMENTATION.md`
- `docs/seo/KEYWORD_MAPPING.md`
- `docs/seo/SEARCH_CONSOLE_SETUP.md`
- `docs/seo/SEO_FINAL_REPORT.md`

## Troubleshooting

- Run commands from this directory; there is no root `package.json`.
- If port 5173 is busy, change `server.port` in `vite.config.ts`.
- If API requests fail immediately, check `VITE_API_BASE_URL` and confirm the backend is running.
