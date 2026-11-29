import { useEffect, useLayoutEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Logo } from '@/components/ui/Logo'
import { FEATURE_PAGES } from '@/config/public-pages'

const primaryLinks = [
  { to: '/', label: 'Home' },
  { to: '/features', label: 'Features' },
  { to: '/about', label: 'About' },
  { to: '/faq', label: 'FAQs' },
]

export function MarketingLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    document.documentElement.classList.remove('dark')
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`))

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-slate-900">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-white">Skip to main content</a>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link to="/" aria-label="PeopleCore home" className="flex shrink-0 items-center">
            <Logo variant="light" className="h-9 w-auto object-contain" />
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {primaryLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                aria-current={isActive(link.to) ? 'page' : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${isActive(link.to) ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-50 hover:text-brand-700'}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <Link to="/login" className="hidden rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-brand-700 sm:inline-flex">Sign In</Link>
            <Link to="/register" className="rounded-xl bg-brand-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-brand-600/20 transition hover:bg-brand-700 sm:px-4">Get Started</Link>
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="rounded-xl border border-slate-200 p-2.5 text-slate-700 transition hover:bg-slate-50 lg:hidden"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="h-5 w-5" aria-hidden="true">
                {mobileOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </nav>

        <div id="mobile-navigation" className={`${mobileOpen ? 'block' : 'hidden'} border-t border-slate-200/80 bg-white/95 lg:hidden`}>
          <nav aria-label="Mobile navigation" className="mx-auto grid max-w-7xl gap-1 px-4 py-4 sm:px-6">
            {primaryLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                aria-current={isActive(link.to) ? 'page' : undefined}
                className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${isActive(link.to) ? 'bg-brand-50 text-brand-700' : 'text-slate-700 hover:bg-slate-50'}`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/login" className="mt-2 rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slate-700 transition hover:border-brand-200 hover:text-brand-700">Sign In</Link>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo variant="light" className="h-10 w-auto object-contain" />
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-600">Employee management software for teams that need records, workflows, and reporting in one clear workspace.</p>
            <Link to="/register" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900">Create your workspace <span aria-hidden="true">→</span></Link>
          </div>
          <nav aria-label="Explore links">
            <p className="text-sm font-semibold text-slate-900">Explore</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li><Link className="transition hover:text-brand-700" to="/">Home</Link></li>
              <li><Link className="transition hover:text-brand-700" to="/features">Features</Link></li>
              <li><Link className="transition hover:text-brand-700" to="/about">About PeopleCore</Link></li>
              <li><Link className="transition hover:text-brand-700" to="/faq">FAQs</Link></li>
            </ul>
          </nav>
          <nav aria-label="Account links">
            <p className="text-sm font-semibold text-slate-900">Account</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li><Link className="transition hover:text-brand-700" to="/login">Sign In</Link></li>
              <li><Link className="transition hover:text-brand-700" to="/register">Get Started</Link></li>
              <li><Link className="transition hover:text-brand-700" to="/register">Create a workspace</Link></li>
            </ul>
          </nav>
          <nav aria-label="Product links">
            <p className="text-sm font-semibold text-slate-900">Product</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {FEATURE_PAGES.slice(0, 4).map((page) => (
                <li key={page.path}><Link className="transition hover:text-brand-700" to={page.path}>{page.title}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="border-t border-slate-100">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p>© {new Date().getFullYear()} PeopleCore. Employee management software.</p>
            <nav aria-label="Legal links" className="flex gap-5">
              <Link className="transition hover:text-brand-700" to="/privacy-policy">Privacy Policy</Link>
              <Link className="transition hover:text-brand-700" to="/terms-of-service">Terms of Service</Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  )
}
