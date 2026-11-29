# PeopleCore Keyword Mapping

This map defines the target query intent for each indexable PeopleCore page. It is based on implemented product functionality and public page copy. No search-volume estimates are claimed because keyword research tooling was not available in this workspace.

## Mapping table

| Route | Primary keyword | Secondary keywords | Search intent | Title | H1 |
| --- | --- | --- | --- | --- | --- |
| `/` | employee management software | HR software, employee management system, HR workspace | Commercial investigation | Employee Management Software for HR Teams \| PeopleCore | Employee management software that keeps HR work moving |
| `/features` | HR software features | employee records, attendance, leave, payroll, recruiting, reporting | Commercial investigation | HR Software Features \| PeopleCore | PeopleCore features for employee management |
| `/features/employee-management` | employee management software | employee records, employee database, HR employee profiles | Commercial investigation | Employee Management Software \| PeopleCore | Employee management software for organized HR teams |
| `/features/attendance-management` | attendance management system | employee attendance, attendance records, attendance tracking | Product/feature | Attendance Management System \| PeopleCore | Attendance management that stays connected to employee records |
| `/features/leave-management` | leave management software | leave requests, approval queue, HR leave workflow | Product/feature | Leave Management Software \| PeopleCore | Leave management with a clear approval trail |
| `/features/payroll-management` | payroll management software | payroll records, salary structures, payslips | Product/feature | Payroll Management Software \| PeopleCore | Payroll records connected to the employee lifecycle |
| `/features/performance-management` | performance management software | performance cycles, reviews, employee goals | Product/feature | Performance Management Software \| PeopleCore | Performance management without another disconnected tool |
| `/features/recruitment` | recruitment management software | candidate records, hiring workflow, open positions | Product/feature | Recruitment Management Software \| PeopleCore | Recruitment management for growing teams |
| `/features/approvals-and-workflows` | HR approval workflows | approval queues, HR workflows, audit trail | Product/feature | HR Approval Workflows \| PeopleCore | HR approval workflows your team can actually follow |
| `/features/reports-and-analytics` | HR reports and dashboards | workforce reporting, activity feed, audit log | Product/feature | HR Reports and Dashboards \| PeopleCore | HR reporting built on live workspace data |
| `/about` | PeopleCore HR software | about PeopleCore, employee management platform | Informational/navigational | About PeopleCore \| PeopleCore | About PeopleCore |
| `/faqs` | PeopleCore FAQs | employee management FAQ, HR software questions, tenant workspaces | Informational | PeopleCore FAQs \| PeopleCore | PeopleCore FAQs |
| `/docs` | PeopleCore documentation | HR software documentation, PeopleCore setup guides, employee management guides | Informational/navigational | PeopleCore Documentation \| PeopleCore | PeopleCore documentation |
| `/privacy-policy` | PeopleCore privacy policy | employee data privacy, HR software privacy | Trust/compliance | Privacy Policy \| PeopleCore | Privacy Policy |
| `/terms-of-service` | PeopleCore terms of service | HR software terms, workspace terms | Trust/compliance | Terms of Service \| PeopleCore | Terms of Service |

## Keyword-to-route rules

- One primary keyword cluster per route to avoid cannibalization.
- Feature pages target specific capability queries; the `/features` hub targets broad platform queries.
- The homepage targets the highest-intent broad term, `employee management software`.
- Legal and about pages are not optimized for commercial keywords; they support trust and entity clarity.
- Private workspace routes are excluded from keyword targeting and from the sitemap.

## On-page implementation

Each indexable page includes:

- Unique title ending with `PeopleCore`
- Unique meta description
- Self-referencing canonical URL
- Open Graph and Twitter metadata
- JSON-LD graph with base entity data and page-specific content
- Breadcrumbs where context is useful
- Internal links to related feature pages

## Internal linking strategy

- Homepage links to major feature areas, `/features`, `/about`, `/faqs`, `/docs`, `/privacy-policy`, and `/terms-of-service`.
- `/features` acts as the hub for all eight feature detail pages.
- Each feature page links back to `/features` and to three related feature pages.
- Related links are defined in `src/config/public-pages.ts` and rendered by `src/features/marketing/FeaturesPages.tsx`.

## Content integrity rules

- Do not claim pricing, a free plan, or a public demo unless implemented.
- Do not claim a blog, help center, or public contact flow unless implemented.
- Do not claim org charts beyond department-based views.
- Do not claim generic import/export where the app only supports a specific CSV import or payroll CSV export.
- Do not add country-specific pages without distinct, verified content.
- Do not add fake reviews, ratings, testimonials, customer logos, or aggregate schema values.

## Future keyword work

When keyword research tooling is available:

1. Export query data for the primary and secondary terms above.
2. Confirm search intent for broad terms such as `HR software` and `employee management system`.
3. Add only feature pages that correspond to shipped functionality.
4. Refresh title and description experiments through Search Console performance data.
5. Add editorial content only if there is a documented content plan and internal linking path.
