export const SITE_NAME = 'PeopleCore'
export const DEFAULT_SITE_URL = 'https://peoplecore-theta.vercel.app'
export const DEFAULT_TITLE = 'Employee Management Software for HR Teams | PeopleCore'
export const DEFAULT_DESCRIPTION =
  'PeopleCore is employee management software for teams that need to manage employee records, attendance, leave, payroll, recruiting, performance, and reporting in one workspace.'

export const SITE_LANGUAGE = 'en'
export const SITE_LOCALE = 'en_US'
export const SUPPORTED_LOCALES = ['en']

export const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
export const NO_INDEX_ROBOTS = 'noindex, nofollow'
export const DEFAULT_GOOGLE_SITE_VERIFICATION = 'Qb5fvAevj_gqHvjdykTMA47MyFueviCSqU1SmmBWbGM'

export const LOGO = {
  urlPath: '/peoplecore-logo.png',
  width: 593,
  height: 135,
  alt: 'PeopleCore logo',
}

export const SOCIAL_IMAGE = {
  urlPath: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'PeopleCore employee management software',
}

export const OPEN_GRAPH = {
  type: 'website' as const,
  siteName: SITE_NAME,
  locale: SITE_LOCALE,
}

export const TWITTER = {
  card: 'summary_large_image',
}

export const SOFTWARE_APPLICATION = {
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  featureList: [
    'Employee records',
    'Departments',
    'Attendance',
    'Leave management',
    'Payroll records',
    'Recruiting',
    'Performance reviews',
    'Approvals',
    'Reporting',
  ],
}

export function normalizeSiteUrl(value?: string | null): string {
  const raw = (value ?? '').trim() || DEFAULT_SITE_URL
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`
  return withProtocol.replace(/\/+$/, '')
}

export function resolveSiteUrl(value?: string | null, isProduction = true): string {
  const normalized = normalizeSiteUrl(value)
  if (isProduction && /(localhost|127\.0\.0\.1)/i.test(normalized)) return DEFAULT_SITE_URL
  return normalized
}

export function absoluteUrl(siteUrl: string, path = '/'): string {
  return `${siteUrl}${path === '/' ? '/' : path.replace(/\/+$/, '')}`
}

export function canonicalPath(pathname: string): string {
  if (!pathname || pathname === '/') return '/'
  const cleaned = pathname.replace(/\/+$/, '')
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`
}

export function pageTitle(title?: string): string {
  if (!title || title === SITE_NAME) return DEFAULT_TITLE
  if (title.endsWith(` | ${SITE_NAME}`)) return title
  return `${title} | ${SITE_NAME}`
}
