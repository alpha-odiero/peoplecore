# PeopleCore SEO Audit and Implementation

## Scope

This document records the SEO audit and implementation for `apps/web`, the React/Vite frontend for PeopleCore.

Audit scope:

- Crawlability and indexability
- Metadata, canonicals, social cards, and structured data
- Site architecture and internal linking
- Public page content and heading structure
- Performance-related frontend configuration
- Vercel routing and direct-load behavior
- Privacy of authenticated workspace data

The NestJS backend, authentication behavior, tenant isolation, and API contracts were deliberately left unchanged.

## Baseline findings

| Area | Baseline condition | Resolution |
| --- | --- | --- |
| Rendering | Client-rendered SPA; only one physical HTML file with homepage metadata reused globally. | The Vite build now emits per-route HTML files for every indexable page while React continues to update metadata after client-side navigation. |
| Metadata | `src/components/seo/SeoHead.tsx` and config files existed but were not centralized, and private routes could inherit public metadata. | Centralized config in `src/config/seo.ts` plus explicit public/private SEO presets in `SeoHead.tsx`. |
| Robots | `robots.txt` blocked `/*?`, which can suppress legitimate parameterized URLs. | Query blocking removed; private prefixes and auth routes are disallowed; sitemap declared. |
| Sitemap | Existing generated sitemap contained the public route set but was tied to legacy config. | Regenerated from `INDEXABLE_PAGES` with explicit priorities and change frequencies. |
| Structured data | Partial JSON-LD existed but was incomplete and not consistently tied to page content. | Shared `Organization`, `WebSite`, `SoftwareApplication`, `BreadcrumbList`, and `FAQPage` graph. No fake ratings or reviews. |
| Private routes | Auth/workspace routes relied on client guards; SEO protection was not explicit enough. | Private prefixes are disallowed in `robots.txt`, routed to `private/index.html` on Vercel, and marked `noindex, nofollow` in runtime metadata and static shell HTML. |
| On-page content | Some claims were broader than implemented functionality, such as import/export and org chart language. | Copy was corrected to CSV import, department org views, and follow-up queues. |
| Heading structure | The private app shell used `h1`, competing with public page headings. | App shell heading changed to `p`; auth pages have one visible `h1`; sections use `h2`. |
| Internal linking | Footer groups were visually grouped but not semantic nav landmarks. | Footer groups now use `nav` elements with accessible labels. |
| Accessibility | No skip link in the authenticated app shell. | Added a skip link to `#app-main-content`. |
| Performance | A single large application chunk was emitted. | Vendor chunks were split for React, router, query, forms, and UI libraries to improve caching. Total transferred code was not increased. |

## Implemented architecture

The SEO implementation uses two complementary layers:

1. **Build-time static shells**
   - `vite.config.ts` generates `index.html` files for all 15 indexable routes.
   - It also generates `private/index.html`, `404.html`, `robots.txt`, and `sitemap.xml`.
   - This ensures crawlers and social scrapers receive useful HTML without executing JavaScript.

2. **Runtime metadata updates**
   - `src/components/seo/SeoHead.tsx` updates title, description, canonical, robots, Open Graph, Twitter, and JSON-LD after React Router navigation.
   - Private pages explicitly receive `noindex, nofollow`.

## Indexable routes

- `/`
- `/features`
- `/features/employee-management`
- `/features/attendance-management`
- `/features/leave-management`
- `/features/payroll-management`
- `/features/performance-management`
- `/features/recruitment`
- `/features/approvals-and-workflows`
- `/features/reports-and-analytics`
- `/about`
- `/faqs`
- `/docs`
- `/privacy-policy`
- `/terms-of-service`

No new unsupported routes such as `/pricing`, `/blog`, `/solutions`, `/contact`, or country-specific landing pages were created.

## Metadata rules

- Titles follow `Primary keyword / page topic | PeopleCore`.
- Titles are unique and kept under 60 characters.
- Descriptions are unique and kept within the configured validation range.
- Every public page has a self-referencing canonical URL.
- Every public page has Open Graph and Twitter metadata.
- Social image is `https://peoplecore-theta.vercel.app/og-image.png` at `1200x630`.
- Logo is `https://peoplecore-theta.vercel.app/peoplecore-logo.png` at `593x135`.
- `VITE_SITE_URL` controls production URLs. Localhost URLs are never emitted in production metadata.

## Structured data

Implemented JSON-LD types:

- `Organization`
- `WebSite`
- `SoftwareApplication`
- `FAQPage`
- `BreadcrumbList`

The graph is emitted at build time and updated at runtime. It intentionally avoids unsupported claims such as aggregate ratings, reviews, offers, and prices.

## Privacy and safety

- No employee data is written to static HTML, metadata, sitemaps, or structured data.
- Auth and workspace routes are `noindex, nofollow`.
- `robots.txt` disallows `/login`, `/register`, `/dashboard`, `/activity`, `/reports`, `/employees`, `/org`, `/approvals`, `/tasks`, `/calendar`, `/leave`, `/attendance`, `/payroll`, `/recruiting`, `/onboarding`, `/performance`, `/admin`, `/settings`, and `/api`.
- `robots.txt` is not treated as access control; authentication and API authorization remain unchanged.

## Validation performed

Local commands run from `apps/web`:

```bash
npm run typecheck
npm run build
npm run seo:check
```

Result:

- `npm run typecheck` passes.
- `npm run build` passes and includes `tsc -b`.
- `npm run seo:check` reports `145 passed, 0 failed`.
- Generated `robots.txt`, `sitemap.xml`, public HTML shells, private HTML shell, and 404 shell were inspected.
- Build output contains hashed assets, with vendor chunks split for caching.

The build still emits two dependency-comment warnings from Zod. These are upstream Rollup annotation warnings and do not affect output correctness.

## Remaining issues and limitations

| Item | Status | Notes |
| --- | --- | --- |
| Google Search Console verification | Pending external setup | Add the verification token in Vercel, deploy, then verify the property. |
| Bing Webmaster Tools verification | Pending external setup | Add the verification token in Vercel, deploy, then import or verify the site. |
| Rich Results Test | Pending external validation | Run after deployment against the public production URLs. |
| Core Web Vitals / Lighthouse | Not measured locally | Requires deployed HTTPS origin and field/lab tooling. |
| Legal page review | Recommended | Privacy and terms copy should be reviewed against final business and compliance requirements. |
| Blog, pricing, solutions, contact, and country pages | Deliberately not created | There is no supported content or product scope for these routes. |
| Full SSR | Not implemented | Build-time static shells plus runtime metadata were chosen to preserve the existing Vite/Router architecture. |

## Deployment requirements

- Framework: Vite
- Root directory: `apps/web`
- Build command: `npm run build`
- Output directory: `dist`
- Set `VITE_SITE_URL=https://peoplecore-theta.vercel.app` or the exact final production domain.
- Set `VITE_GOOGLE_SITE_VERIFICATION` and `VITE_BING_SITE_VERIFICATION` only when the real tokens are available.
- Keep `apps/web/vercel.json` committed with the static/public and private rewrite rules.
- Do not add a catch-all rewrite to `/index.html`; it would bypass the generated per-route SEO shells.
- Do not enable `cleanUrls`; the generated directory `index.html` files already provide clean URLs without duplicate `.html` paths.
