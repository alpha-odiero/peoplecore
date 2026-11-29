import { Link } from 'react-router-dom'
import { SeoHead } from '@/components/seo/SeoHead'
import { FEATURE_PAGES, HOME_FAQ, STATIC_PUBLIC_PAGES } from '@/config/public-pages'
import { structuredDataForPage } from '@/lib/seo'

const home = STATIC_PUBLIC_PAGES[0]!

export function HomePage() {
  return (
    <>
      <SeoHead title={home.title} description={home.description} structuredData={structuredDataForPage(home)} />
      <section className="bg-gradient-to-b from-brand-50 to-[#f4f7fb] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">Employee management software</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">Employee management software that keeps HR work moving</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">PeopleCore brings employee records, approvals, attendance, leave, payroll, recruiting, performance, and reporting together in one organized workspace.</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link to="/register" className="rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition hover:bg-brand-700">Create your workspace</Link>
            <Link to="/features" className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:text-brand-700">Explore features</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">One workspace for the employee lifecycle</h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">PeopleCore connects the systems HR teams use every day. Instead of moving between spreadsheets and disconnected tools, your team works from shared employee records and visible workflows.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {FEATURE_PAGES.slice(0, 4).map((page) => (
            <article key={page.path} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">{page.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{page.description}</p>
              <Link to={page.path} className="mt-4 inline-block text-sm font-semibold text-brand-700 hover:underline">Learn about {page.title.toLowerCase()} →</Link>
            </article>
          ))}
        </div>
        <Link to="/features" className="mt-8 inline-block text-sm font-semibold text-brand-700 hover:underline">View all PeopleCore features →</Link>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Built around real HR workflows</h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">From a new hire record to a leave decision or a payroll review, PeopleCore keeps the context together.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Records and structure</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Maintain employee profiles, departments, and a department-based org view that shows teams and headcount.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Approvals and follow-ups</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Route leave and other HR requests through approvals, follow-up queues, and notifications with a record of what happened.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Visibility and reporting</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Use dashboard totals, reports, and an activity feed to understand headcount and recent changes.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Who PeopleCore is for</h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">PeopleCore is designed for organizations that need a shared employee management system without giving up clear access control.</p>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          <li className="rounded-xl border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-600">HR teams managing employee records and daily workflows.</li>
          <li className="rounded-xl border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-600">Managers reviewing attendance, leave, and performance information.</li>
          <li className="rounded-xl border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-600">Administrators who need roles, permissions, and audit history.</li>
        </ul>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Frequently asked questions</h2>
          <div className="mt-8 space-y-4">
            {HOME_FAQ.map((item) => (
              <details key={item.question} className="rounded-xl border border-slate-200 p-5">
                <summary className="cursor-pointer font-semibold text-slate-900">{item.question}</summary>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.answer}</p>
              </details>
            ))}
          </div>
          <Link to="/faq" className="mt-6 inline-block text-sm font-semibold text-brand-700 hover:underline">Read more answers →</Link>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-4xl rounded-3xl bg-brand-600 px-6 py-12 text-center text-white">
          <h2 className="text-3xl font-bold tracking-tight">Set up your PeopleCore workspace</h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-brand-50">Start with employee records, then add the workflows your team needs.</p>
          <Link to="/register" className="mt-7 inline-block rounded-xl bg-white px-6 py-3 text-sm font-semibold text-brand-700 transition hover:bg-brand-50">Get started</Link>
        </div>
      </section>
    </>
  )
}
