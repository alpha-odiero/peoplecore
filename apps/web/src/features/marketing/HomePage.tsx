import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { SeoHead } from '@/components/seo/SeoHead'
import { HOME_FAQ, STATIC_PUBLIC_PAGES } from '@/config/public-pages'
import { structuredDataForPage } from '@/lib/seo'

const home = STATIC_PUBLIC_PAGES[0]!

type GlyphName = 'spark' | 'users' | 'calendar' | 'clock' | 'wallet' | 'check' | 'arrow' | 'layers' | 'shield' | 'chart' | 'route' | 'document' | 'search' | 'activity'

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
  document: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" /><path d="M14 3v5h5" /><path d="M9 13h6M9 17h4" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
  activity: <><path d="M3 12h4l3-8 4 16 3-8h4" /></>,
}

function Glyph({ name, className = 'h-5 w-5' }: { name: GlyphName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {GLYPHS[name]}
    </svg>
  )
}

function WindowChrome({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[1.6rem] border border-slate-200 bg-white shadow-[0_35px_90px_-40px_rgba(15,23,42,0.45)] ${className}`}>
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/80 px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-200" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-200" />
        </div>
        <span className="truncate text-[11px] font-semibold text-slate-500">{title}</span>
        <span className="rounded-full bg-brand-50 px-2 py-1 text-[10px] font-bold text-brand-700">PeopleCore</span>
      </div>
      {children}
    </div>
  )
}

function Avatar({ initials, tone }: { initials: string; tone: string }) {
  return <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${tone}`}>{initials}</span>
}

const featureCards = [
  {
    number: '01',
    title: 'Employee Management',
    description: 'Organize employee profiles, departments, job roles, and employment information in one place.',
    glyph: 'users' as GlyphName,
    to: '/features/employee-management',
  },
  {
    number: '02',
    title: 'Attendance and Leave',
    description: 'Track attendance records, manage leave requests, and improve workforce visibility.',
    glyph: 'calendar' as GlyphName,
    to: '/features/attendance-management',
  },
  {
    number: '03',
    title: 'Secure HR Operations',
    description: 'Manage employee information through role-based access and secure workflows.',
    glyph: 'shield' as GlyphName,
    to: '/features',
  },
]

const showcaseBenefits = [
  'Centralized employee information.',
  'Simplified HR workflows.',
  'Better workforce visibility.',
  'Secure access based on user roles.',
]

const workflowSteps = [
  { title: 'Set Up Your Organization', description: 'Configure your organization, departments, and employee information.', glyph: 'layers' as GlyphName },
  { title: 'Manage Your Workforce', description: 'Use PeopleCore to manage employee records, attendance, leave, and HR activities.', glyph: 'users' as GlyphName },
  { title: 'Keep Your Team Organized', description: 'Access useful workforce information through a centralized and secure system.', glyph: 'chart' as GlyphName },
]

const directoryRows = [
  { initials: 'MC', name: 'Maya Chen', department: 'People', role: 'HR Manager', status: 'Active', tone: 'bg-brand-100 text-brand-700' },
  { initials: 'DB', name: 'Daniel Brooks', department: 'Engineering', role: 'Engineering Lead', status: 'Active', tone: 'bg-sky-100 text-sky-700' },
  { initials: 'PN', name: 'Priya Nair', department: 'Finance', role: 'Payroll Specialist', status: 'On leave', tone: 'bg-amber-100 text-amber-700' },
  { initials: 'SM', name: 'Sofia Martinez', department: 'Operations', role: 'Operations Analyst', status: 'Active', tone: 'bg-emerald-100 text-emerald-700' },
]

export function HomePage() {
  return (
    <>
      <SeoHead title={home.title} description={home.description} structuredData={structuredDataForPage(home)} />

      <section className="relative isolate overflow-hidden bg-white">
        <svg aria-hidden="true" viewBox="0 0 1100 820" fill="none" className="pointer-events-none absolute -right-56 -top-48 hidden h-[860px] w-[1220px] sm:block lg:h-[960px] lg:w-[1380px]">
          <path d="M1100 0H520C396 0 318 66 276 178C234 290 136 332 158 456C180 580 336 566 460 650C584 734 612 820 780 820H1100V0Z" fill="#FFF7ED" />
          <path d="M1100 0H690C606 78 626 176 558 264C490 352 370 328 360 456C350 584 500 620 620 690C740 760 774 796 900 820H1100V0Z" fill="#EA580C" fillOpacity="0.9" />
          <path d="M1100 0H858C794 90 814 178 760 250C706 322 620 308 612 402C604 496 696 536 776 600C856 664 874 742 948 820H1100V0Z" fill="#FDBA74" fillOpacity="0.55" />
        </svg>
        <span aria-hidden="true" className="animate-drift pointer-events-none absolute left-[6%] top-28 hidden h-3 w-3 rounded-full bg-brand-300/70 lg:block" />
        <span aria-hidden="true" className="animate-drift pointer-events-none absolute right-[7%] top-[62%] hidden h-4 w-4 rounded-full border border-brand-300/60 lg:block" />
        <span aria-hidden="true" className="animate-drift pointer-events-none absolute left-[43%] top-[8%] hidden h-2 w-2 rounded-full bg-brand-500/30 lg:block" />

        <div className="relative mx-auto grid max-w-[1200px] gap-14 px-4 py-20 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-700 shadow-sm">
              <Glyph name="spark" className="h-3.5 w-3.5" />
              Employee Management Platform
            </span>
            <h1 className="mt-7 text-[2.65rem] font-bold leading-[1.05] tracking-tight text-slate-950 sm:text-5xl lg:text-[64px]">
              <span className="block">Manage Your Team.</span>
              <span className="block text-brand-600">Build a Better Workplace.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">PeopleCore helps organizations manage employees, streamline HR operations, track attendance, manage leave, and keep their workforce organized in one secure platform.</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link to="/register" className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2">Get Started <Glyph name="arrow" className="h-4 w-4" /></Link>
              <a href="#features" className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-brand-300 hover:text-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2">Explore Features</a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2"><Glyph name="check" className="h-4 w-4 text-brand-600" /> Shared employee records</span>
              <span className="inline-flex items-center gap-2"><Glyph name="check" className="h-4 w-4 text-brand-600" /> Role-based access</span>
              <span className="inline-flex items-center gap-2"><Glyph name="check" className="h-4 w-4 text-brand-600" /> Connected workflows</span>
            </div>
          </div>

          <div className="relative lg:-rotate-1">
            <div className="animate-float">
              <WindowChrome title="Workspace overview">
                <div className="grid sm:grid-cols-[8.5rem_1fr]">
                  <nav aria-label="Workspace preview" className="hidden flex-col gap-1 border-r border-slate-100 bg-slate-50/60 p-3 sm:flex">
                    {[
                      { label: 'Overview', glyph: 'chart' as GlyphName },
                      { label: 'Employees', glyph: 'users' as GlyphName },
                      { label: 'Attendance', glyph: 'calendar' as GlyphName },
                      { label: 'Leave', glyph: 'clock' as GlyphName },
                      { label: 'Approvals', glyph: 'check' as GlyphName },
                    ].map((item, index) => (
                      <div key={item.label} className={`flex items-center gap-2 rounded-lg px-3 py-2 text-[11px] font-semibold ${index === 0 ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-500'}`}>
                        <Glyph name={item.glyph} className="h-3.5 w-3.5" />
                        {item.label}
                      </div>
                    ))}
                  </nav>
                  <div className="min-w-0 p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Overview</p>
                        <p className="mt-1 text-lg font-bold tracking-tight text-slate-900">Good morning, Alex</p>
                      </div>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">Workspace active</span>
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-2.5">
                      {[
                        { label: 'Total employees', value: '248', glyph: 'users' as GlyphName },
                        { label: 'Attendance', value: '94%', glyph: 'calendar' as GlyphName },
                        { label: 'Leave requests', value: '12', glyph: 'clock' as GlyphName },
                      ].map((stat) => (
                        <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-3">
                          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-50 text-brand-600"><Glyph name={stat.glyph} className="h-3.5 w-3.5" /></div>
                          <p className="mt-3 truncate text-[10px] font-medium text-slate-500">{stat.label}</p>
                          <p className="mt-0.5 text-base font-bold text-slate-900">{stat.value}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-[1.25fr_0.75fr]">
                      <div className="rounded-xl border border-slate-200 bg-white p-3">
                        <div className="flex items-center justify-between">
                          <p className="text-[11px] font-bold text-slate-700">Attendance trend</p>
                          <span className="text-[10px] font-semibold text-brand-700">This week</span>
                        </div>
                        <div className="mt-3 flex h-24 items-end gap-2">
                          {[42, 58, 50, 70, 62, 82, 74].map((height, index) => (
                            <span key={index} style={{ height: `${height}%` }} className="flex-1 rounded-t-md bg-brand-500/85" />
                          ))}
                        </div>
                        <div className="mt-2 flex justify-between text-[9px] font-medium text-slate-400"><span>Mon</span><span>Wed</span><span>Fri</span><span>Sun</span></div>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-white p-3">
                        <p className="text-[11px] font-bold text-slate-700">Today</p>
                        <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">94%</p>
                        <p className="mt-1 text-[10px] text-slate-500">Employees present</p>
                        <div className="mt-4 h-2 overflow-hidden rounded-full bg-brand-100"><div className="h-full w-[94%] rounded-full bg-brand-600" /></div>
                        <div className="mt-4 space-y-2 text-[10px] text-slate-500">
                          <p className="flex justify-between"><span>Present</span><span className="font-bold text-slate-700">233</span></p>
                          <p className="flex justify-between"><span>On leave</span><span className="font-bold text-slate-700">12</span></p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
                      <p className="border-b border-slate-100 bg-slate-50 px-3 py-2 text-[11px] font-bold text-slate-700">Recent activity</p>
                      {[
                        { label: 'Leave request approved', detail: 'Priya Nair · 9:24 AM', tone: 'bg-emerald-500' },
                        { label: 'Employee profile added', detail: 'Jordan Lee · Yesterday', tone: 'bg-brand-500' },
                        { label: 'Department updated', detail: 'Operations · Yesterday', tone: 'bg-sky-500' },
                      ].map((row) => (
                        <div key={row.label} className="flex items-center gap-2 border-b border-slate-100 px-3 py-2.5 last:border-0">
                          <span className={`h-1.5 w-1.5 rounded-full ${row.tone}`} />
                          <span className="min-w-0 flex-1 truncate text-[10px] font-semibold text-slate-700">{row.label}</span>
                          <span className="hidden truncate text-[9px] text-slate-400 sm:block">{row.detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </WindowChrome>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">Our Features</p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Our Features</h2>
            <p className="mt-5 text-base leading-7 text-slate-600">PeopleCore simplifies employee management by keeping records, attendance, leave, and secure HR operations in one focused workspace.</p>
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-3">
            {featureCards.map((feature) => (
              <article key={feature.title} className="relative isolate px-2 text-center">
                <span aria-hidden="true" className="absolute left-1/2 top-0 -z-10 h-24 w-24 -translate-x-1/2 rounded-full bg-brand-50" />
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-[1.25rem] bg-white text-brand-600 shadow-md shadow-brand-600/10"><Glyph name={feature.glyph} className="h-7 w-7" /></span>
                <p className="mt-6 text-xs font-bold tracking-[0.16em] text-brand-600">{feature.number}</p>
                <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900">{feature.title}</h3>
                <p className="mx-auto mt-4 max-w-xs text-sm leading-7 text-slate-600">{feature.description}</p>
                <Link to={feature.to} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-700 transition hover:text-brand-900">Learn more <Glyph name="arrow" className="h-4 w-4" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
        <svg aria-hidden="true" viewBox="0 0 900 760" fill="none" className="pointer-events-none absolute -left-64 top-10 hidden h-[720px] w-[900px] lg:block">
          <path d="M0 0H540C650 0 726 72 762 182C798 292 892 330 868 450C844 570 690 556 576 640C462 724 438 760 292 760H0V0Z" fill="#FFF7ED" />
          <path d="M0 0H406C490 70 474 166 536 244C598 322 706 300 716 420C726 540 590 574 486 638C382 702 352 740 240 760H0V0Z" fill="#FDBA74" fillOpacity="0.55" />
        </svg>

        <div className="relative mx-auto grid max-w-[1200px] gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="relative lg:-rotate-1">
            <div className="animate-float">
              <WindowChrome title="Employee directory">
                <div className="p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">People</p>
                      <p className="mt-1 text-lg font-bold tracking-tight text-slate-900">Employee directory</p>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[10px] text-slate-400"><Glyph name="search" className="h-3.5 w-3.5" /> Search employees</div>
                  </div>
                  <div className="table-scroll mt-4 rounded-xl border border-slate-200">
                    <table className="w-full min-w-[420px] text-left">
                      <caption className="sr-only">Example employee directory in PeopleCore</caption>
                      <thead>
                        <tr className="border-b border-slate-100 bg-slate-50 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                          <th scope="col" className="px-3 py-2">Employee</th>
                          <th scope="col" className="px-3 py-2">Department</th>
                          <th scope="col" className="px-3 py-2">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {directoryRows.map((row) => (
                          <tr key={row.name} className="border-b border-slate-100 last:border-0">
                            <td className="px-3 py-3">
                              <div className="flex items-center gap-2.5">
                                <Avatar initials={row.initials} tone={row.tone} />
                                <span className="min-w-0">
                                  <span className="block truncate text-[11px] font-bold text-slate-800">{row.name}</span>
                                  <span className="block truncate text-[9px] text-slate-500">{row.role}</span>
                                </span>
                              </div>
                            </td>
                            <td className="px-3 py-3 text-[10px] text-slate-600">{row.department}</td>
                            <td className="px-3 py-3"><span className={`rounded-full px-2 py-1 text-[9px] font-bold ${row.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{row.status}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2.5">
                    {[
                      { label: 'Departments', value: '18' },
                      { label: 'Open roles', value: '7' },
                      { label: 'Pending leave', value: '12' },
                    ].map((item) => (
                      <div key={item.label} className="rounded-xl bg-brand-50 p-3">
                        <p className="text-[10px] font-medium text-brand-700">{item.label}</p>
                        <p className="mt-1 text-lg font-bold text-brand-900">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </WindowChrome>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">One connected workspace</p>
            <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">Everything Your Team Needs, In One Place</h2>
            <p className="mt-6 text-base leading-8 text-slate-600">PeopleCore brings the everyday work of employee management together, so your team can move from records to workflows to reporting without losing context.</p>
            <ul className="mt-8 space-y-4">
              {showcaseBenefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-sm leading-7 text-slate-700">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700"><Glyph name="check" className="h-3.5 w-3.5" /></span>
                  {benefit}
                </li>
              ))}
            </ul>
            <Link to="/features" className="mt-9 inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition hover:-translate-y-0.5 hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2">Explore PeopleCore <Glyph name="arrow" className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-14 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">Simple by design</p>
            <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">How Does PeopleCore Work?</h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">Start with your organization, add the people who make it up, then run daily HR work from the same secure workspace.</p>

            <ol className="relative mt-10 space-y-10 before:absolute before:left-6 before:top-8 before:h-[calc(100%-4rem)] before:w-px before:bg-brand-100">
              {workflowSteps.map((step, index) => (
                <li key={step.title} className="relative flex gap-5">
                  <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-white bg-brand-100 text-brand-700 shadow-sm"><Glyph name={step.glyph} className="h-5 w-5" /></span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-brand-600">0{index + 1}</span>
                      <h3 className="text-lg font-bold tracking-tight text-slate-900">{step.title}</h3>
                    </div>
                    <p className="mt-2 max-w-md text-sm leading-7 text-slate-600">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative lg:rotate-1">
            <div className="animate-float">
              <WindowChrome title="People overview">
                <div className="p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold text-slate-700">Team records</p>
                      <p className="mt-1 text-xs text-slate-500">Example data for demonstration</p>
                    </div>
                    <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-bold text-brand-700">All departments</span>
                  </div>
                  <div className="mt-4 flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-[10px] text-slate-400"><Glyph name="search" className="h-3.5 w-3.5" /> Search by name, role, or department</div>
                  <div className="table-scroll mt-4 rounded-xl border border-slate-200">
                    <table className="w-full min-w-[430px] text-left">
                      <caption className="sr-only">Example people overview in PeopleCore</caption>
                      <thead>
                        <tr className="border-b border-slate-100 bg-slate-50 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                          <th scope="col" className="px-3 py-2">Employee</th>
                          <th scope="col" className="px-3 py-2">Department</th>
                          <th scope="col" className="px-3 py-2">Job title</th>
                          <th scope="col" className="px-3 py-2">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {directoryRows.map((row) => (
                          <tr key={`preview-${row.name}`} className="border-b border-slate-100 last:border-0">
                            <td className="px-3 py-3">
                              <div className="flex items-center gap-2.5">
                                <Avatar initials={row.initials} tone={row.tone} />
                                <span className="truncate text-[11px] font-bold text-slate-800">{row.name}</span>
                              </div>
                            </td>
                            <td className="px-3 py-3 text-[10px] text-slate-600">{row.department}</td>
                            <td className="px-3 py-3 text-[10px] text-slate-600">{row.role}</td>
                            <td className="px-3 py-3"><span className={`rounded-full px-2 py-1 text-[9px] font-bold ${row.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{row.status}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[10px] text-slate-500">
                    <span>Showing 4 of 248 employees</span>
                    <span className="inline-flex items-center gap-1 font-bold text-brand-700"><Glyph name="activity" className="h-3.5 w-3.5" /> Updated just now</span>
                  </div>
                </div>
              </WindowChrome>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-100 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">Good to know</p>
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
            <Link to="/faqs" className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 transition hover:text-brand-900">Read more answers <Glyph name="arrow" className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 lg:py-24">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-slate-950 px-6 py-16 text-center shadow-2xl shadow-slate-900/20 sm:px-12">
          <svg aria-hidden="true" viewBox="0 0 900 420" fill="none" className="pointer-events-none absolute inset-0 h-full w-full opacity-80">
            <path d="M900 0H520C420 50 460 150 380 220C300 290 190 280 210 370C225 430 340 420 460 420H900V0Z" fill="#EA580C" fillOpacity="0.28" />
            <path d="M900 0H670C610 60 640 140 580 205C520 270 430 260 440 340C450 400 550 400 650 420H900V0Z" fill="#FDBA74" fillOpacity="0.16" />
          </svg>
          <span className="relative mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-brand-300"><Glyph name="spark" className="h-6 w-6" /></span>
          <h2 className="relative mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to build a better workplace?</h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300">Create your PeopleCore workspace and start with employee records, departments, and the workflows your team needs.</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/register" className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-900/30 transition hover:bg-brand-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">Get Started <Glyph name="arrow" className="h-4 w-4" /></Link>
            <Link to="/login" className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">Sign In</Link>
          </div>
        </div>
      </section>
    </>
  )
}
