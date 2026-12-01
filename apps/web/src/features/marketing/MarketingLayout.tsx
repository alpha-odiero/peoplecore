import { useEffect, useLayoutEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Logo } from '@/components/ui/Logo'
import { FEATURE_PAGES } from '@/config/public-pages'

const primaryLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/features', label: 'Features' },
  { to: '/faqs', label: 'FAQs' },
  { to: '/docs', label: 'Docs' },
]

const COOKIE_CONSENT_KEY = 'ems_cookie_consent'

type CookieConsent = 'accepted' | 'rejected'

function readCookieConsent(): CookieConsent | null {
  try {
    const stored = localStorage.getItem(COOKIE_CONSENT_KEY)
    return stored === 'accepted' || stored === 'rejected' ? stored : null
  } catch {
    return null
  }
}

export function MarketingLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [cookieConsent, setCookieConsent] = useState<CookieConsent | null>(readCookieConsent)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    document.documentElement.classList.remove('dark')
    document.documentElement.classList.add('scroll-smooth')
    return () => document.documentElement.classList.remove('scroll-smooth')
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    const handleScroll = () => setScrolled(window.scrollY > 8)
    handleScroll()
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/'
    if (to === '/faqs') return pathname.startsWith('/faq')
    if (to === '/docs') return pathname.startsWith('/docs')
    return pathname === to || pathname.startsWith(`${to}/`)
  }

  const saveCookieConsent = (value: CookieConsent) => {
    setCookieConsent(value)
    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, value)
    } catch {
      setCookieConsent(value)
    }
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-white">Skip to main content</a>
      <header className={`sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl transition-shadow ${scrolled ? 'shadow-md shadow-slate-900/5' : ''}`}>
        <nav aria-label="Main navigation" className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link to="/" aria-label="PeopleCore home" className="flex shrink-0 items-center">
            <Logo variant="light" className="h-9 w-auto object-contain" />
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {primaryLinks.map((link) => {
              const active = isActive(link.to)
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={active ? 'page' : undefined}
                  className={`group relative rounded-lg px-3 py-2 text-sm font-semibold transition ${active ? 'text-brand-700' : 'text-slate-600 hover:text-brand-700'}`}
                >
                  {link.label}
                  <span aria-hidden="true" className={`absolute -bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-brand-500 transition-transform ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <Link to="/login" className="hidden rounded-full px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50 hover:text-brand-700 sm:inline-flex">Sign In</Link>
            <Link to="/register" className="rounded-full bg-brand-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-brand-600/25 transition hover:-translate-y-0.5 hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2">Get Started</Link>
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="rounded-xl border border-slate-200 p-2.5 text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 lg:hidden"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="h-5 w-5" aria-hidden="true">
                {mobileOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </nav>

        <div id="mobile-navigation" className={`${mobileOpen ? 'block' : 'hidden'} border-t border-slate-200/80 bg-white/95 lg:hidden`}>
          <nav aria-label="Mobile navigation" className="mx-auto grid max-w-[1200px] gap-1 px-4 py-4 sm:px-6">
            {primaryLinks.map((link) => {
              const active = isActive(link.to)
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-xl px-4 py-3 text-sm font-bold transition ${active ? 'bg-brand-50 text-brand-700' : 'text-slate-700 hover:bg-slate-50'}`}
                >
                  {link.label}
                </Link>
              )
            })}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Link to="/login" className="rounded-xl border border-slate-300 px-4 py-3 text-center text-sm font-bold text-slate-700 transition hover:border-brand-300 hover:text-brand-700">Sign In</Link>
              <Link to="/register" className="rounded-xl bg-brand-600 px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-brand-700">Get Started</Link>
            </div>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-4 py-12 text-center sm:px-6 sm:py-14 md:grid-cols-[1.4fr_1fr_1fr] md:gap-10 md:py-16 md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <Logo variant="light" className="h-10 w-auto object-contain" />
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-600">Employee management software for teams that need records, workflows, and reporting in one clear workspace.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
              <Link to="/login" className="rounded-full border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:border-brand-300 hover:text-brand-700">Sign In</Link>
              <Link to="/register" className="rounded-full bg-brand-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-brand-700">Get Started</Link>
            </div>
          </div>
          <nav aria-label="Explore links">
            <p className="text-sm font-bold text-slate-900">Explore</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li><Link className="transition hover:text-brand-700" to="/">Home</Link></li>
              <li><Link className="transition hover:text-brand-700" to="/about">About</Link></li>
              <li><Link className="transition hover:text-brand-700" to="/features">Features</Link></li>
              <li><Link className="transition hover:text-brand-700" to="/faqs">FAQs</Link></li>
              <li><Link className="transition hover:text-brand-700" to="/docs">Docs</Link></li>
            </ul>
          </nav>
          <nav aria-label="Product links">
            <p className="text-sm font-bold text-slate-900">Product</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {FEATURE_PAGES.slice(0, 4).map((page) => (
                <li key={page.path}><Link className="transition hover:text-brand-700" to={page.path}>{page.title}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="border-t border-slate-100">
          <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-3 px-4 py-6 text-center text-xs text-slate-500 sm:flex-row sm:justify-between sm:px-6 sm:text-left">
            <p className="w-full text-center sm:w-auto sm:text-left">© {new Date().getFullYear()} PeopleCore. Employee management software.</p>
            <nav aria-label="Legal links" className="flex flex-wrap justify-center gap-x-5 gap-y-2 sm:justify-end">
              <Link className="transition hover:text-brand-700" to="/privacy-policy">Privacy Policy</Link>
              <Link className="transition hover:text-brand-700" to="/terms-of-service">Terms of Service</Link>
            </nav>
          </div>
        </div>
      </footer>

      {!cookieConsent && (
        <aside aria-label="Cookie preferences" aria-describedby="cookie-consent-description" className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-2xl shadow-slate-900/10 backdrop-blur sm:p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5">
                  <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>
              <div>
                <h2 className="text-base font-semibold text-slate-900">Cookie preferences</h2>
                <p id="cookie-consent-description" className="mt-2 text-sm leading-6 text-slate-600">
                  We use essential cookies for sign-in and session refresh. Optional cookies are not enabled unless you accept them. <Link to="/privacy-policy" className="font-semibold text-brand-700 hover:text-brand-900">Privacy Policy</Link>
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-col gap-2 sm:w-44">
              <button type="button" onClick={() => saveCookieConsent('rejected')} className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:text-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2">Reject optional</button>
              <button type="button" onClick={() => saveCookieConsent('accepted')} className="rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-brand-600/20 transition hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2">Accept optional</button>
            </div>
          </div>
        </aside>
      )}
    </div>
  )
}
