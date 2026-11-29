import { Link, Outlet } from 'react-router-dom'
import { Logo } from '@/components/ui/Logo'
import { FEATURE_PAGES } from '@/config/public-pages'

const primaryLinks = [
  { to: '/features', label: 'Features' },
  { to: '/about', label: 'About' },
  { to: '/faq', label: 'FAQ' },
]

export function MarketingLayout() {
  return (
    <div className="min-h-screen bg-[#f4f7fb] text-slate-900">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-white">Skip to main content</a>
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" aria-label="PeopleCore home" className="flex items-center">
            <Logo variant="light" className="h-9 w-auto object-contain" />
          </Link>
          <div className="flex items-center gap-1 sm:gap-4">
            <div className="hidden items-center gap-1 md:flex">
              {primaryLinks.map((link) => (
                <Link key={link.to} to={link.to} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-brand-50 hover:text-brand-700">{link.label}</Link>
              ))}
            </div>
            <Link to="/login" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:text-brand-700">Sign in</Link>
            <Link to="/register" className="rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-brand-600/20 transition hover:bg-brand-700">Get started</Link>
          </div>
        </nav>
      </header>
      <main id="main-content">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
          <div>
            <Logo variant="light" className="h-9 w-auto object-contain" />
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-500">Employee management software for teams that need records, workflows, and reporting in one workspace.</p>
          </div>
          <nav aria-label="Product links">
            <p className="text-sm font-semibold text-slate-900">Product</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              <li><Link className="hover:text-brand-700" to="/features">All features</Link></li>
              {FEATURE_PAGES.slice(0, 4).map((page) => (
                <li key={page.path}><Link className="hover:text-brand-700" to={page.path}>{page.title}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company links">
            <p className="text-sm font-semibold text-slate-900">Company</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              <li><Link className="hover:text-brand-700" to="/about">About PeopleCore</Link></li>
              <li><Link className="hover:text-brand-700" to="/faq">Frequently asked questions</Link></li>
              <li><Link className="hover:text-brand-700" to="/register">Create a workspace</Link></li>
            </ul>
          </nav>
          <nav aria-label="Legal links">
            <p className="text-sm font-semibold text-slate-900">Legal</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              <li><Link className="hover:text-brand-700" to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link className="hover:text-brand-700" to="/terms-of-service">Terms of Service</Link></li>
            </ul>
          </nav>
        </div>
        <div className="border-t border-slate-100 py-6 text-center text-xs text-slate-400">PeopleCore — employee management software.</div>
      </footer>
    </div>
  )
}
