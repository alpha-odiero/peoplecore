import { FAQ_ITEMS, HOME_FAQ, type PublicPageMeta, findFeaturePage } from './public-pages'
import {
  DEFAULT_DESCRIPTION,
  LOGO,
  SITE_LOCALE,
  SITE_NAME,
  SOFTWARE_APPLICATION,
  SOCIAL_IMAGE,
  absoluteUrl,
} from './seo'

export type StructuredData = Record<string, unknown>

const BREADCRUMB_NAMES: Record<string, string> = {
  '/features': 'Features',
  '/about': 'About',
  '/faqs': 'FAQs',
  '/docs': 'Docs',
  '/privacy-policy': 'Privacy Policy',
  '/terms-of-service': 'Terms of Service',
}

export function baseStructuredData({ siteUrl }: { siteUrl: string }) {
  const logoUrl = absoluteUrl(siteUrl, LOGO.urlPath)
  const ogImageUrl = absoluteUrl(siteUrl, SOCIAL_IMAGE.urlPath)
  return [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: SITE_NAME,
      url: siteUrl,
      description: DEFAULT_DESCRIPTION,
      logo: {
        '@type': 'ImageObject',
        '@id': `${siteUrl}/#logo`,
        url: logoUrl,
        width: LOGO.width,
        height: LOGO.height,
      },
      image: logoUrl,
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: SITE_NAME,
      description: DEFAULT_DESCRIPTION,
      publisher: { '@id': `${siteUrl}/#organization` },
      inLanguage: SITE_LOCALE,
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${siteUrl}/#software`,
      name: SITE_NAME,
      applicationCategory: SOFTWARE_APPLICATION.applicationCategory,
      operatingSystem: SOFTWARE_APPLICATION.operatingSystem,
      featureList: SOFTWARE_APPLICATION.featureList.join(', '),
      url: siteUrl,
      description: DEFAULT_DESCRIPTION,
      image: ogImageUrl,
      publisher: { '@id': `${siteUrl}/#organization` },
      inLanguage: SITE_LOCALE,
    },
  ]
}

export function breadcrumbJsonLd(items: { name: string; path: string }[], siteUrl: string): StructuredData {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(siteUrl, item.path),
    })),
  }
}

export function faqPageJsonLd(items: { question: string; answer: string }[]): StructuredData {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

function breadcrumbItemsForPage(page: PublicPageMeta): { name: string; path: string }[] {
  if (page.path === '/') return []
  if (page.path.startsWith('/features/')) {
    const feature = findFeaturePage(page.path.split('/').pop())
    return [
      { name: 'Home', path: '/' },
      { name: 'Features', path: '/features' },
      { name: feature?.title ?? page.title, path: page.path },
    ]
  }
  return [
    { name: 'Home', path: '/' },
    { name: BREADCRUMB_NAMES[page.path] ?? page.title, path: page.path },
  ]
}

export function pageStructuredDataExtras(page: PublicPageMeta, siteUrl: string): StructuredData[] {
  const extras: StructuredData[] = []
  const breadcrumbs = breadcrumbItemsForPage(page)
  if (breadcrumbs.length > 1) extras.push(breadcrumbJsonLd(breadcrumbs, siteUrl))
  if (page.path === '/') extras.push(faqPageJsonLd(HOME_FAQ))
  if (page.path === '/faqs') extras.push(faqPageJsonLd(FAQ_ITEMS))
  return extras
}

export function pageJsonLd(page: PublicPageMeta, siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [...baseStructuredData({ siteUrl }), ...pageStructuredDataExtras(page, siteUrl)],
  }
}
