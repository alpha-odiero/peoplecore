import { type PublicPageMeta } from '@/config/public-pages'
import {
  DEFAULT_ROBOTS,
  DEFAULT_TITLE,
  NO_INDEX_ROBOTS,
  SITE_NAME,
  SOCIAL_IMAGE,
  absoluteUrl,
  canonicalPath,
  pageTitle as formatPageTitle,
  resolveSiteUrl,
} from '@/config/seo'
import {
  baseStructuredData,
  breadcrumbJsonLd as createBreadcrumbJsonLd,
  faqPageJsonLd,
  pageStructuredDataExtras,
} from '@/config/structured-data'

export const SITE_URL = resolveSiteUrl(import.meta.env.VITE_SITE_URL, import.meta.env.PROD)
export const OG_IMAGE_URL = absoluteUrl(SITE_URL, SOCIAL_IMAGE.urlPath)
export const OG_IMAGE_ALT = SOCIAL_IMAGE.alt
export const BASE_JSON_LD = baseStructuredData({ siteUrl: SITE_URL })

export { DEFAULT_ROBOTS, DEFAULT_TITLE, NO_INDEX_ROBOTS, SITE_NAME }

export function pageTitle(title?: string): string {
  return formatPageTitle(title)
}

export function canonicalUrl(pathname: string): string {
  return absoluteUrl(SITE_URL, canonicalPath(pathname))
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return createBreadcrumbJsonLd(items, SITE_URL)
}

export function structuredDataForPage(page: PublicPageMeta) {
  return pageStructuredDataExtras(page, SITE_URL)
}

export { faqPageJsonLd }
