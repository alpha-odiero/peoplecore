import { Link } from 'react-router-dom'
import { SeoHead } from '@/components/seo/SeoHead'
import { FAQ_ITEMS, FEATURE_PAGES, findPublicPage } from '@/config/public-pages'
import { structuredDataForPage } from '@/lib/seo'
import { Breadcrumbs } from './Breadcrumbs'

function metaFor(path: string) {
  return findPublicPage(path)!
}

export function AboutPage() {
  const meta = metaFor('/about')
  return (
    <>
      <SeoHead title={meta.title} description={meta.description} structuredData={structuredDataForPage(meta)} />
      <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900">About PeopleCore</h1>
        <p className="mt-6 text-lg leading-8 text-slate-600">PeopleCore is employee management software for teams that need a single place to maintain employee information and run everyday HR workflows.</p>
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900">What the platform covers</h2>
          <p className="mt-4 leading-7 text-slate-600">The workspace includes employee records, departments and a department-based org view, attendance, leave, payroll, recruiting, onboarding, performance, approvals, follow-up queues, reporting, and an audit log. These areas share the same tenant, roles, and permissions.</p>
          <Link to="/features" className="mt-5 inline-block text-sm font-semibold text-brand-700 hover:underline">See all features →</Link>
        </section>
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900">How the workspace is organized</h2>
          <p className="mt-4 leading-7 text-slate-600">Each organization uses its own tenant workspace. Users are assigned roles and permissions, and important changes are recorded in the activity and audit views.</p>
        </section>
      </article>
    </>
  )
}

export function FaqPage() {
  const meta = metaFor('/faqs')
  return (
    <>
      <SeoHead title={meta.title} description={meta.description} structuredData={structuredDataForPage(meta)} />
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'FAQs' }]} />
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900">PeopleCore FAQs</h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">Common questions about the PeopleCore employee management workspace.</p>
        <div className="mt-10 space-y-4">
          {FAQ_ITEMS.map((item) => (
            <section key={item.question} className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="text-lg font-semibold text-slate-900">{item.question}</h2>
              <p className="mt-3 leading-7 text-slate-600">{item.answer}</p>
            </section>
          ))}
        </div>
        <Link to="/features" className="mt-8 inline-block text-sm font-semibold text-brand-700 hover:underline">Explore PeopleCore features →</Link>
      </article>
    </>
  )
}

export function DocsPage() {
  const meta = metaFor('/docs')
  const sections = [
    {
      title: 'Getting started',
      body: 'Create a workspace, sign in with your workspace account, and set up your organization before adding employee records.',
      links: [
        { label: 'Create a workspace', to: '/register' },
        { label: 'Sign in', to: '/login' },
      ],
    },
    {
      title: 'People and structure',
      body: 'Maintain employee profiles, departments, and the department-based organization view from the same workspace.',
      links: [{ label: 'Employee management', to: '/features/employee-management' }],
    },
    {
      title: 'Daily HR workflows',
      body: 'Record attendance, review leave requests, and follow approval items through the relevant PeopleCore views.',
      links: [
        { label: 'Attendance management', to: '/features/attendance-management' },
        { label: 'Leave management', to: '/features/leave-management' },
        { label: 'Approval workflows', to: '/features/approvals-and-workflows' },
      ],
    },
    {
      title: 'Visibility and security',
      body: 'Use dashboards, reports, activity, and audit views where your role permits, with access controlled by workspace permissions.',
      links: [{ label: 'Reports and dashboards', to: '/features/reports-and-analytics' }],
    },
  ]

  return (
    <>
      <SeoHead title={meta.title} description={meta.description} structuredData={structuredDataForPage(meta)} />
      <article className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Docs' }]} />
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900">PeopleCore documentation</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">Practical guides for setting up a workspace, managing employee information, and running everyday HR workflows.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {sections.map((section) => (
            <section key={section.title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold text-slate-900">{section.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{section.body}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {section.links.map((link) => (
                  <Link key={link.to} to={link.to} className="text-sm font-bold text-brand-700 hover:text-brand-900">{link.label} →</Link>
                ))}
              </div>
            </section>
          ))}
        </div>
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900">Feature guides</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">Browse the full PeopleCore feature set.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {FEATURE_PAGES.map((page) => (
              <Link key={page.path} to={page.path} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-200 hover:text-brand-700">{page.title} →</Link>
            ))}
          </div>
        </section>
      </article>
    </>
  )
}

export function PrivacyPage() {
  const meta = metaFor('/privacy-policy')
  return (
    <>
      <SeoHead title={meta.title} description={meta.description} structuredData={structuredDataForPage(meta)} />
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900">Privacy Policy</h1>
        <section className="mt-10 space-y-6 leading-7 text-slate-600">
          <div><h2 className="text-xl font-semibold text-slate-900">Information in your workspace</h2><p className="mt-2">PeopleCore stores the account and employee information that workspace members enter, including profile details, employee records, and workflow data. Access is controlled by roles and permissions.</p></div>
          <div><h2 className="text-xl font-semibold text-slate-900">Session information</h2><p className="mt-2">The web app keeps session details, a workspace identifier, a theme preference, and your cookie choice in the browser’s local storage. Authentication cookies are used for session refresh where supported.</p></div>
          <div><h2 className="text-xl font-semibold text-slate-900">Analytics</h2><p className="mt-2">No analytics or advertising scripts are enabled by default. Accepting optional cookies records your preference, but does not enable tracking until an analytics provider is configured for a deployment.</p></div>
          <div><h2 className="text-xl font-semibold text-slate-900">Your controls</h2><p className="mt-2">Workspace administrators manage users, roles, and data within their tenant. Contact your workspace administrator for questions about information held in your account.</p></div>
        </section>
      </article>
    </>
  )
}

export function TermsPage() {
  const meta = metaFor('/terms-of-service')
  return (
    <>
      <SeoHead title={meta.title} description={meta.description} structuredData={structuredDataForPage(meta)} />
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Terms of Service' }]} />
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900">Terms of Service</h1>
        <section className="mt-10 space-y-6 leading-7 text-slate-600">
          <div><h2 className="text-xl font-semibold text-slate-900">Using PeopleCore</h2><p className="mt-2">PeopleCore is provided as an employee management workspace. You are responsible for the information you enter and for managing access for members of your workspace.</p></div>
          <div><h2 className="text-xl font-semibold text-slate-900">Appropriate use</h2><p className="mt-2">Do not use the workspace to store unlawful content, interfere with other users’ access, or attempt to bypass authentication and permission controls.</p></div>
          <div><h2 className="text-xl font-semibold text-slate-900">Availability and changes</h2><p className="mt-2">Features may change as the product develops. Workspace administrators should maintain their own backups of important records.</p></div>
        </section>
      </article>
    </>
  )
}

export function NotFoundPage() {
  return (
    <>
      <SeoHead title="Page Not Found" description="The requested PeopleCore page could not be found." noIndex />
      <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">404</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">This page could not be found</h1>
        <p className="mt-5 leading-7 text-slate-600">The page may have moved or never existed. You can return to the homepage or browse the PeopleCore features.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700">Go to homepage</Link>
          <Link to="/features" className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:border-brand-300">Browse features</Link>
        </div>
      </section>
    </>
  )
}
