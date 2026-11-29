import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const dist = resolve(process.cwd(), 'dist')
const errors = []
const checks = []

function check(condition, message) {
  if (condition) {
    checks.push(message)
    return
  }
  errors.push(message)
}

function read(relativePath) {
  const filePath = resolve(dist, relativePath)
  if (!existsSync(filePath)) {
    errors.push(`Missing file: dist/${relativePath}`)
    return ''
  }
  return readFileSync(filePath, 'utf8')
}

function metaContent(html, attribute, key) {
  const pattern = new RegExp(`<meta\\s+${attribute}="${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"\\s+content="([^"]*)"`, 'i')
  return html.match(pattern)?.[1] ?? ''
}

function titleOf(html) {
  return html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? ''
}

function canonicalOf(html) {
  return html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i)?.[1] ?? ''
}

function jsonLdOf(html) {
  const raw = html.match(/<script[^>]*id="peoplecore-jsonld"[^>]*>([\s\S]*?)<\/script>/i)?.[1]
  if (!raw) return null
  try {
    return JSON.parse(raw.replace(/\\u003c/g, '<'))
  } catch {
    return null
  }
}

const robots = read('robots.txt')
const sitemap = read('sitemap.xml')
const privateHtml = read('private/index.html')
const notFoundHtml = read('404.html')
const rootHtml = read('index.html')

const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])

check(locations.length === 14, `Sitemap has 14 public URLs (found ${locations.length})`)
check(new Set(locations).size === locations.length, 'Sitemap URLs are unique')
check(locations.every((url) => url.startsWith('https://')), 'Sitemap URLs use HTTPS')
check(locations.every((url) => !url.includes('localhost') && !url.includes('127.0.0.1')), 'Sitemap has no localhost URLs')
check(robots.includes('Sitemap:'), 'robots.txt declares the sitemap')
check(robots.includes('Disallow: /dashboard'), 'robots.txt disallows private dashboard routes')
check(robots.includes('Disallow: /api'), 'robots.txt disallows API routes')
check(!robots.includes('Disallow: /*?'), 'robots.txt does not block all query strings')
check(privateHtml.includes('noindex, nofollow'), 'Private HTML is noindex')
check(!canonicalOf(privateHtml), 'Private HTML has no canonical')
check(notFoundHtml.includes('noindex, nofollow'), '404 HTML is noindex')
check(!canonicalOf(notFoundHtml), '404 HTML has no canonical')

const titles = new Set()
const descriptions = new Set()
const canonicals = new Set()

for (const location of locations) {
  const pathname = new URL(location).pathname
  const relativePath = pathname === '/' ? 'index.html' : `${pathname.replace(/^\//, '').replace(/\/+$/, '')}/index.html`
  const html = read(relativePath)
  if (!html) continue

  const title = titleOf(html)
  const description = metaContent(html, 'name', 'description')
  const canonical = canonicalOf(html)
  const robotsDirective = metaContent(html, 'name', 'robots')
  const ogTitle = metaContent(html, 'property', 'og:title')
  const twitterCard = metaContent(html, 'name', 'twitter:card')
  const jsonLd = jsonLdOf(html)

  check(title.endsWith(' | PeopleCore'), `${pathname}: title uses PeopleCore suffix`)
  check(title.length > 0 && title.length <= 60, `${pathname}: title length is ${title.length}`)
  check(description.length >= 60 && description.length <= 160, `${pathname}: description length is ${description.length}`)
  check(canonical === location, `${pathname}: canonical matches sitemap URL`)
  check(robotsDirective.startsWith('index, follow'), `${pathname}: page is indexable`)
  check(ogTitle === title, `${pathname}: Open Graph title matches document title`)
  check(twitterCard === 'summary_large_image', `${pathname}: Twitter card is present`)
  check(Boolean(jsonLd?.['@graph']?.length), `${pathname}: JSON-LD graph is valid`)
  check(!html.includes('localhost') && !html.includes('127.0.0.1'), `${pathname}: no localhost in HTML`)

  titles.add(title)
  descriptions.add(description)
  canonicals.add(canonical)
}

check(titles.size === locations.length, `Public titles are unique (${titles.size}/${locations.length})`)
check(descriptions.size === locations.length, `Public descriptions are unique (${descriptions.size}/${locations.length})`)
check(canonicals.size === locations.length, `Canonical URLs are unique (${canonicals.size}/${locations.length})`)

const assetRefs = [...rootHtml.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((match) => match[1])
check(assetRefs.length > 0, 'Built HTML references hashed assets')
check(assetRefs.every((asset) => existsSync(resolve(dist, asset.replace(/^\//, '')))), 'All referenced assets exist')
check(existsSync(resolve(dist, 'og-image.png')), 'Social image exists')
check(existsSync(resolve(dist, 'peoplecore-logo.png')), 'Logo image exists')

for (const message of checks) console.log(`PASS  ${message}`)
for (const message of errors) console.error(`FAIL  ${message}`)

console.log(`\n${checks.length} passed, ${errors.length} failed`)
process.exit(errors.length === 0 ? 0 : 1)
