import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { DEFAULT_DESCRIPTION, OPEN_GRAPH, SITE_LANGUAGE, SITE_LOCALE, SOCIAL_IMAGE, TWITTER } from '@/config/seo'
import type { StructuredData } from '@/config/structured-data'
import {
  BASE_JSON_LD,
  DEFAULT_ROBOTS,
  NO_INDEX_ROBOTS,
  OG_IMAGE_ALT,
  OG_IMAGE_URL,
  canonicalUrl,
  pageTitle,
} from '@/lib/seo'

interface SeoHeadProps {
  title?: string
  description?: string
  noIndex?: boolean
  type?: 'website' | 'article'
  structuredData?: StructuredData | StructuredData[]
}

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.content = content
}

function setCanonical(url: string) {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!element) {
    element = document.createElement('link')
    element.rel = 'canonical'
    document.head.appendChild(element)
  }
  element.href = url
}

function setHtmlLanguage(language: string) {
  document.documentElement.lang = language
}

export function SeoHead({
  title: titleOverride,
  description = DEFAULT_DESCRIPTION,
  noIndex = false,
  type = OPEN_GRAPH.type,
  structuredData,
}: SeoHeadProps) {
  const { pathname } = useLocation()
  const extras = Array.isArray(structuredData) ? structuredData : structuredData ? [structuredData] : []
  const structuredDataJson = JSON.stringify(extras)

  useEffect(() => {
    const title = pageTitle(titleOverride)
    const url = canonicalUrl(pathname)
    const robots = noIndex ? NO_INDEX_ROBOTS : DEFAULT_ROBOTS

    document.title = title
    setHtmlLanguage(SITE_LANGUAGE)
    setMeta('name', 'description', description)
    setMeta('name', 'robots', robots)
    setMeta('name', 'googlebot', robots)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:site_name', OPEN_GRAPH.siteName)
    setMeta('property', 'og:locale', SITE_LOCALE)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', OG_IMAGE_URL)
    setMeta('property', 'og:image:width', String(SOCIAL_IMAGE.width))
    setMeta('property', 'og:image:height', String(SOCIAL_IMAGE.height))
    setMeta('property', 'og:image:alt', OG_IMAGE_ALT)
    setMeta('name', 'twitter:card', TWITTER.card)
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', OG_IMAGE_URL)
    setCanonical(url)

    let script = document.getElementById('peoplecore-jsonld')
    if (!script) {
      script = document.createElement('script')
      script.id = 'peoplecore-jsonld'
      script.setAttribute('type', 'application/ld+json')
      document.head.appendChild(script)
    }
    const parsedExtras = JSON.parse(structuredDataJson) as StructuredData[]
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [...BASE_JSON_LD, ...parsedExtras],
    })
  }, [titleOverride, description, noIndex, type, pathname, structuredDataJson])

  return null
}

export function privateSeo(title: string, description: string) {
  return { title, description, noIndex: true }
}

export const APP_SEO = privateSeo('Workspace', 'Private PeopleCore employee management workspace.')
export const LOGIN_SEO = privateSeo('Sign in', 'Sign in to your PeopleCore employee management workspace.')
export const REGISTER_SEO = privateSeo('Create an account', 'Create a PeopleCore workspace for your employee management workflows.')
