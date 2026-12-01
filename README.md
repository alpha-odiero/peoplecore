# PeopleCore — Employment Management System

PeopleCore is the React admin workspace for the employment/HR platform. It is integrated with the NestJS API in `../../../backend` and covers Core HR, onboarding, time and leave, payroll, performance, reporting, workforce operations, and administration.

## Screenshots

| Landing page | Sign in |
| :----------: | :-----: |
| ![PeopleCore landing page](apps/web/src/assets/landing.png) | ![PeopleCore sign-in page](apps/web/src/assets/login.png) |

| Create account | Dashboard |
| :------------: | :-------: |
| ![PeopleCore registration page](apps/web/src/assets/register.png) | ![PeopleCore dashboard](apps/web/src/assets/dashboard.png) |

| Employee records | Payroll |
| :--------------: | :-----: |
| ![PeopleCore employee records](apps/web/src/assets/employee.png) | ![PeopleCore payroll](apps/web/src/assets/payroll.png) |

## Current status

The frontend is API-backed. Authentication, employee data, dashboards, approvals, leave, attendance, payroll, recruiting, performance, reports, activity, tasks, calendar, onboarding, org chart, and notifications call `/api/v1` through the typed client in `src/lib/api.ts`.

Frontend verification: `npm run typecheck`, `npm run build`, and `npm run seo:check` pass. The production build emits only upstream Zod dependency-comment warnings. The public site has per-route static SEO shells, and the UI uses an orange brand palette with light/dark logo assets and a branded favicon.

## Tech stack

- React 19 + TypeScript
- Vite 7 (dev server and production bundling)
- Tailwind CSS 4 (via `@tailwindcss/vite`)
- React Router 7 (routing and route guards)
- TanStack React Query 5 (async state, configured globally in `src/main.tsx`)
- React Hook Form + Zod (form handling and validation)
- Sonner (toast notifications)
- Lucide-style inline SVG icons (no icon package required)

## Repository structure

```text
.
├── apps/
│   └── web/                  # React frontend and public marketing site
│       ├── vercel.json       # Static public routes and private route rewrites for Vercel
│       ├── docs/seo/         # SEO audit, keyword map, setup guide, final report
│       ├── scripts/          # SEO validation script
│       ├── public/           # Branded favicon, logo, and social image
│       └── src/
│           ├── app/          # Route definitions (App.tsx)
│           ├── assets/       # Light/dark logos and README screenshots
│           ├── components/
│           │   ├── auth/     # ProtectedRoute
│           │   ├── layout/   # AppLayout (sidebar, header, command palette, notification bell)
│           │   ├── seo/      # Runtime metadata and breadcrumbs
│           │   └── ui/       # Button, Input, Logo, Modal, PageHeader, StatCard
│           ├── config/       # SEO site config, page metadata, structured data
│           ├── features/     # Marketing pages plus one folder per product area
│           ├── lib/          # Auth context, API client, SEO helpers
│           ├── index.css     # Tailwind theme and global styles
│           └── main.tsx      # App bootstrap and providers
├── docs/                     # Project slides and documentation
└── README.md
```

## Getting started

### Prerequisites

- Node.js 20.19+ or 22.12+ (Vite 7 requirement)
- npm
- A running PEOPLECORE backend from `../../backend`

### Install and run

```bash
cd apps/web
npm install
npm run dev
```

Open <http://localhost:5173>. The dev server port is configured in `apps/web/vite.config.ts`.

If you are at this README's directory, use `cd apps/web` first — `package.json` lives in that directory, not at the repository root.

### Environment variables

Copy `.env.example` to `.env` in `apps/web` to point the API client at your backend:

```bash
cd apps/web
cp .env.example .env
```

| Variable                        | Default                                 | Description                                      |
| ------------------------------- | --------------------------------------- | ------------------------------------------------ |
| `VITE_API_BASE_URL`             | `http://localhost:3000/api/v1`          | Base URL used by `src/lib/api.ts`                |
| `VITE_API_TIMEOUT_MS`           | `90000`                                 | Request timeout used by `apiClient`              |
| `VITE_TENANT_SLUG`              | `demo`                                  | Workspace slug sent when none is stored          |
| `VITE_SITE_URL`                 | `https://peoplecore-theta.vercel.app`   | Public origin for canonicals, sitemap, and OG URLs |
| `VITE_GOOGLE_SITE_VERIFICATION` | unset                                   | Optional Google Search Console token             |
| `VITE_BING_SITE_VERIFICATION`   | unset                                   | Optional Bing Webmaster Tools token              |

Production builds without `VITE_API_BASE_URL` use `https://peoplecore-duam.onrender.com/api/v1`. Production SEO URLs never use localhost. Set these values at build time for Vercel deployments.

### Scripts

Run these from `apps/web`:

| Command             | Description                                                        |
| ------------------- | ------------------------------------------------------------------ |
| `npm run dev`       | Start the Vite development server                                  |
| `npm run build`     | Typecheck with `tsc -b` and create a production build in `dist/`   |
| `npm run typecheck` | Run the TypeScript project check only                              |
| `npm run preview`   | Serve the production build locally                                 |
| `npm run seo:check` | Validate generated SEO output in `dist/`; run after `npm run build` |

## Authentication and access control

- `/login` and `/register` are public; all other routes sit behind `ProtectedRoute` and redirect to `/login` when signed out.
- `src/lib/auth.tsx` calls `authApi.login()`, `authApi.register()`, `authApi.me()`, and `authApi.logout()`.
- The access token, tenant slug, and session user are cached in `localStorage` under `ems_access_token`, `ems_tenant_slug`, and `ems_auth_session`.
- The tenant slug survives logout so signing back in with the same credentials targets the original workspace instead of the default `demo` tenant.
- On app load, `authApi.me()` refreshes the current user and clears stale sessions on failure.
- `useAuth().hasPermission(...)` controls permission-gated navigation and actions. Frontend aliases map legacy permission names to backend names.

## Features and routes

Public marketing routes are `/`, `/features`, `/features/:slug`, `/about`, `/faqs`, `/docs`, `/privacy-policy`, and `/terms-of-service`. `/faq` redirects to `/faqs`. `/login` and `/register` are public but `noindex`. Unknown routes render a branded `noindex` 404 page.

The authenticated sidebar groups the following screens:

| Area           | Routes                                                                    |
| -------------- | ------------------------------------------------------------------------- |
| Overview       | `/dashboard` (Dashboard), `/activity`, `/reports`                         |
| Core HR        | `/employees`, `/employees/:id`, `/org/departments`, `/org/chart`          |
| Workflows      | `/approvals`, `/tasks`, `/calendar`, `/leave`, `/attendance`, `/payroll`  |
| Talent         | `/recruiting`, `/onboarding`, `/performance`                              |
| Administration | `/admin/users-roles`, `/admin/audit`, `/admin/import-export`, `/settings` |

The app shell also includes:

- Responsive sidebar with mobile drawer
- Light/dark theme toggle persisted in local storage
- Command palette (Ctrl/Cmd + K) for quick navigation
- API-backed notification popover with unread count and mark-all-read
- Sonner toast feedback

## Backend integration notes

`src/lib/api.ts` exposes a typed `apiClient` with `get`, `post`, `patch`, and `delete` helpers. Requests include a JSON content type, tenant header, and, when present, an `Authorization: Bearer` token from `ems_access_token`.

The client provides:

- 15-second request timeout with `AbortController`
- caller-signal propagation
- token refresh retry for expired access tokens
- typed `ApiError` with HTTP status and parsed response body
- domain clients for auth, employees, departments, dashboard, audit, approvals, notifications, leave, attendance, payroll, recruiting, performance, and onboarding

Known frontend gaps:

- Org chart uses the department API; a true hierarchy endpoint is not implemented yet.
- Reports derive values from existing APIs; a dedicated reporting aggregate endpoint is not implemented yet.

## Deployment

Deploy `apps/web` with the Vite framework preset, `npm run build` as the build command, and `dist` as the output directory. `apps/web/vercel.json` serves the generated static HTML for public routes and rewrites private route prefixes to `/private/index.html` so React Router resolves direct loads and reloads of routes such as `/dashboard`, `/employees`, and `/login`. Do not replace it with a catch-all rewrite to the root `index.html`, because that would bypass per-route SEO metadata.

The API base URL, tenant fallback, and public site URL are compiled into the bundle, so set `VITE_API_BASE_URL`, `VITE_TENANT_SLUG`, and `VITE_SITE_URL` in the hosting project before building. Add `VITE_GOOGLE_SITE_VERIFICATION` and `VITE_BING_SITE_VERIFICATION` only when real tokens are available.

## SEO

The frontend emits build-time HTML shells for all 15 indexable public pages, plus `robots.txt`, `sitemap.xml`, `private/index.html`, and `404.html`. Runtime metadata is updated by `src/components/seo/SeoHead.tsx` as users navigate. Auth and workspace routes are `noindex, nofollow` and are excluded from the sitemap.

Run `npm run seo:check` after `npm run build` to validate titles, descriptions, canonicals, robots, sitemap URLs, JSON-LD, social tags, private shells, and generated assets.

See `apps/web/docs/seo/` for the audit, keyword map, Search Console setup, and final report.

## Troubleshooting

- **`npm error enoent ... package.json`** — you are in the wrong folder; run commands from `apps/web`.
- **404 on reload or direct route access** — confirm `apps/web/vercel.json` is present, uses static public routes, includes private rewrites, and the deployment uses `apps/web` as its root directory.
- **Invalid email or password when signing back in** — check `VITE_TENANT_SLUG` matches the workspace when signing in from a browser with no cached tenant.
- **Port 5173 already in use** — stop the other process or change `server.port` in `apps/web/vite.config.ts`.
- **Styles look wrong** — ensure `npm install` completed and `src/index.css` is imported in `src/main.tsx`.
- **`401` after starting the backend** — rerun backend seed and confirm the app sends the tenant configured by the backend environment.
