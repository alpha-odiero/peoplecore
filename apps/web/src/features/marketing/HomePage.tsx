import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { SeoHead } from '@/components/seo/SeoHead'
import { FEATURE_PAGES, HOME_FAQ, STATIC_PUBLIC_PAGES } from '@/config/public-pages'
import { structuredDataForPage } from '@/lib/seo'

const home = STATIC_PUBLIC_PAGES[0]!

type GlyphName = 'spark' | 'users' | 'calendar' | 'clock' | 'wallet' | 'check' | 'arrow' | 'layers' | 'shield' | 'chart' | 'route'

const GLYPHS: Record<GlyphName, ReactNode> = {
  spark: <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /><path d="m9 16 2 2 4-4" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  wallet: <><path d="M3 7a2 2 0 0 1 2-2h13v4" /><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M16 13h3" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /></>,
  shield: <><path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></>,
  chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
  route: <><circle cx="6" cy="6" r="2" /><circle cx="18" cy="18" r="2" /><path d="M8 6h5a4 4 0 0 1 0 8h-2a4 4 0 0 0 0 4h5" /></>,
}

function Glyph({ name, className = 'h-5 w-5' }: { name: GlyphName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {GLYPHS[name]}
    </svg>
  )
}

const featureGlyphs: Record<string, GlyphName> = {
  '/features/employee-management': 'users',
  '/features/attendance-management': 'calendar',
  '/features/leave-management': 'clock',
  '/features/payroll-management': 'wallet',
}

const benefits: { title: string; description: string; glyph: GlyphName }[] = [
  { title: 'One place for people data', description: 'Keep employee records, departments, and documents connected instead of spread across files and inboxes.', glyph: 'layers' },
  { title: 'Access that makes sense', description: 'Give HR, managers, and administrators the right level of access through roles and permissions.', glyph: 'shield' },
  { title: 'Workflows with follow-through', description: 'Move leave, approvals, and payroll reviews through visible queues with a clear activity trail.', glyph: 'route' },
  { title: 'Reporting you can use', description: 'Review headcount, open roles, pending items, and recent changes from the same workspace.', glyph: 'chart' },
]

const steps = [
  { title: 'Create your workspace', description: 'Set up your organization and admin account.' },
  { title: 'Add employee records', description: 'Build profiles, departments, and your org view.' },
  { title: 'Run daily workflows', description: 'Track attendance, leave, approvals, and payroll.' },
  { title: 'Review and improve', description: 'Use dashboards, reports, and audit history.' },
]

export function HomePage() {
  return (
    <>
      <SeoHead title={home.title} description={home.description} structuredData={structuredDataForPage(home)} />

      <section className="relative overflow-hidden border-b border-slate-200/70 bg-white">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: 'radial-gradient(900px 420px at 12% 0%, rgba(249,115,22,0.12), transparent 65%), radial-gradient(720px 420px at 92% 12%, rgba(56,189,248,0.10), transparent 60%)' }} />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-4 py-20 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">
              <Glyph name="spark" className="h-3.5 w-3.5" />
              Employee management software
            </span>
            <h1 className="mt-7 text-4xl font-bold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">Employee management that keeps HR work moving</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">PeopleCore brings employee records, attendance, leave, payroll, recruiting, performance, and reporting together in one organized workspace.</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link to="/register" className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-xl">Get Started <Glyph name="arrow" className="h-4 w-4" /></Link>
              <Link to="/login" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:text-brand-700">Sign In</Link>
              <Link to="/features" className="text-sm font-semibold text-slate-600 transition hover:text-brand-700">Explore features →</Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2"><Glyph name="check" className="h-4 w-4 text-emerald-600" /> Shared employee records</span>
              <span className="inline-flex items-center gap-2"><Glyph name="check" className="h-4 w-4 text-emerald-600" /> Role-based access</span>
              <span className="inline-flex items-center gap-2"><Glyph name="check" className="h-4 w-4 text-emerald-600" /> Connected workflows</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-tr from-brand-100/70 via-transparent to-sky-100/70 blur-2xl" />
            <div className="rounded-[1.75rem] border border-slate-200 bg-white/80 p-2.5 shadow-[0_30px_80px_-35px_rgba(15,23,42,0.45)] backdrop-blur">
              <div className="overflow-hidden rounded-[1.35rem] border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                  </div>
                  <span className="text-xs font-semibold text-slate-500">PeopleCore workspace</span>
                </div>
                <div className="grid gap-4 p-4 sm:grid-cols-[9rem_1fr] sm:p-5">
                  <nav aria-label="Workspace preview" className="hidden flex-col gap-1 rounded-xl bg-slate-50 p-3 sm:flex">
                    {['Overview', 'Employees', 'Leave', 'Approvals', 'Reports'].map((item, index) => (
                      <div key={item} className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold ${index === 0 ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-500'}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${index === 0 ? 'bg-brand-500' : 'bg-slate-300'}`} />
                        {item}
                      </div>
                    ))}
                  </nav>
                  <div className="min-w-0">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-slate-500">Workspace overview</p>
                        <p className="mt-1 text-lg font-bold tracking-tight text-slate-900">Everything in view</p>
                      </div>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">Active</span>
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-3">
                      {[
                        { label: 'Employee records', value: 'People', glyph: 'users' as GlyphName },
                        { label: 'Pending approvals', value: 'Workflow', glyph: 'clock' as GlyphName },
                        { label: 'Departments', value: 'Structure', glyph: 'layers' as GlyphName },
                      ].map((item) => (
                        <div key={item.label} className="rounded-xl border border-slate-200 bg-white p-3">
                          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-50 text-brand-600"><Glyph name={item.glyph} className="h-3.5 w-3.5" /></div>
                          <p className="mt-3 truncate text-[11px] font-medium text-slate-500">{item.label}</p>
                          <p className="mt-0.5 text-sm font-bold text-slate-900">{item.value}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
                      <div className="grid grid-cols-[1.4fr_1fr_auto] gap-2 border-b border-slate-100 bg-slate-50 px-3 py-2 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                        <span>Record</span><span>Area</span><span>Status</span>
                      </div>
                      {[
                        { record: 'Employee profile', area: 'People', status: 'Active', tone: 'bg-emerald-50 text-emerald-700' },
                        { record: 'Leave request', area: 'Approvals', status: 'In review', tone: 'bg-amber-50 text-amber-700' },
                        { record: 'Payroll run', area: 'Payroll', status: 'Ready', tone: 'bg-sky-50 text-sky-700' },
                      ].map((row) => (
                        <div key={row.record} className="grid grid-cols-[1.4fr_1fr_auto] items-center gap-2 border-b border-slate-100 px-3 py-2.5 text-[11px] last:border-0">
                          <span className="truncate font-semibold text-slate-700">{row.record}</span>
                          <span className="truncate text-slate-500">{row.area}</span>
                          <span className={`rounded-full px-2 py-0.5 font-semibold ${row.tone}`}>{row.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">Built for the employee lifecycle</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">One workspace for the work HR does every day</h2>
          <p className="mt-5 text-base leading-7 text-slate-600">PeopleCore connects the systems HR teams use every day. Instead of moving between spreadsheets and disconnected tools, your team works from shared employee records and visible workflows.</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURE_PAGES.slice(0, 4).map((page) => (
            <article key={page.path} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-100"><Glyph name={featureGlyphs[page.path] ?? 'layers'} /></div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">{page.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{page.description}</p>
              <Link to={page.path} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900">Learn more <Glyph name="arrow" className="h-4 w-4" /></Link>
            </article>
          ))}
        </div>
        <Link to="/features" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900">View all PeopleCore features <Glyph name="arrow" className="h-4 w-4" /></Link>
      </section>

      <section className="border-y border-slate-200/70 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">Why PeopleCore</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Practical structure for growing teams</h2>
            <p className="mt-5 text-base leading-7 text-slate-600">Give your team a clear place to manage employee information, follow requests through approvals, and understand what changed.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {benefits.map((benefit) => (
              <article key={benefit.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm"><Glyph name={benefit.glyph} /></div>
                <div>
                  <h3 className="text-base font-semibold text-slate-900">{benefit.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{benefit.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">How it works</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">From setup to everyday use</h2>
            <p className="mt-5 text-base leading-7 text-slate-600">Start with your people data, then add the workflows your organization needs.</p>
            <Link to="/register" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">Get Started <Glyph name="arrow" className="h-4 w-4" /></Link>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">{index + 1}</span>
                <h3 className="mt-5 text-base font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-slate-200/70 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">Good to know</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Frequently asked questions</h2>
          </div>
          <div className="mt-10 space-y-3">
            {HOME_FAQ.map((item) => (
              <details key={item.question} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition open:border-brand-200 open:shadow-md">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-slate-900">{item.question}<span className="text-brand-600 transition group-open:rotate-45" aria-hidden="true">+</span></summary>
                <p className="mt-4 text-sm leading-7 text-slate-600">{item.answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/faq" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900">Read more answers <Glyph name="arrow" className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:py-24">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-brand-100 bg-gradient-to-br from-brand-50 via-white to-orange-50 px-6 py-14 text-center shadow-sm sm:px-12">
          <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: 'radial-gradient(600px 300px at 50% 0%, rgba(249,115,22,0.14), transparent 70%)' }} />
          <div className="relative">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-sm"><Glyph name="spark" className="h-6 w-6" /></span>
            <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Ready to organize your people work?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">Create your PeopleCore workspace and start with employee records, departments, and the workflows your team needs.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/register" className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition hover:bg-brand-700">Get Started <Glyph name="arrow" className="h-4 w-4" /></Link>
              <Link to="/login" className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:text-brand-700">Sign In</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
