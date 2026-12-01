import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { SeoHead } from '@/components/seo/SeoHead'
import { HOME_FAQ, STATIC_PUBLIC_PAGES } from '@/config/public-pages'
import { structuredDataForPage } from '@/lib/seo'

const home = STATIC_PUBLIC_PAGES[0]!
const heroImage = '/hero.jpg'
const howItWorksImage = '/how-it-works.jpg'

type GlyphName = 'spark' | 'users' | 'calendar' | 'clock' | 'wallet' | 'check' | 'arrow' | 'layers' | 'shield' | 'chart' | 'route' | 'document'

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
}

function Glyph({ name, className = 'h-5 w-5' }: { name: GlyphName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {GLYPHS[name]}
    </svg>
  )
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
              <span className="block text-[0.85em] italic text-black">Build a Better Workplace.</span>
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
            <div className="animate-float relative overflow-hidden rounded-[2rem] border border-brand-100 bg-white p-3 shadow-[0_35px_90px_-40px_rgba(15,23,42,0.45)]">
              <img src={heroImage} alt="PeopleCore workspace showing employee management information" width={612} height={408} className="h-auto w-full rounded-[1.4rem] object-contain" loading="eager" fetchPriority="high" decoding="async" />
            </div>
            <span className="absolute -bottom-5 -left-5 hidden rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-lg sm:inline-flex"><Glyph name="check" className="mr-2 h-4 w-4 text-brand-600" /> Secure workspace</span>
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

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">One connected workspace</p>
            <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">Everything Your Team Needs, In One Place</h2>
            <p className="mt-6 text-base leading-8 text-slate-600">PeopleCore brings the everyday work of employee management together, so your team can move from records to workflows to reporting without losing context.</p>
          </div>

          <div className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-2">
            {showcaseBenefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-left">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700"><Glyph name="check" className="h-4 w-4" /></span>
                <span className="text-sm font-semibold leading-7 text-slate-700">{benefit}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/features" className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition hover:-translate-y-0.5 hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2">Explore PeopleCore <Glyph name="arrow" className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-14 px-4 sm:px-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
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

          <div className="relative lg:-mr-8 lg:rotate-1">
            <div className="animate-float relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_35px_90px_-40px_rgba(15,23,42,0.45)]">
              <img src={howItWorksImage} alt="Three easy steps for getting started with PeopleCore" width={1200} height={675} className="h-auto w-full rounded-[1.4rem] object-cover" loading="lazy" decoding="async" />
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
            <Link to="/register" className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-900/30 transition hover:bg-brand-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">Create your workspace <Glyph name="arrow" className="h-4 w-4" /></Link>
            <Link to="/features" className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">Explore features</Link>
          </div>
        </div>
      </section>
    </>
  )
}
