import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv, type HtmlTagDescriptor, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { INDEXABLE_PAGES, findPublicPage, type PublicPageMeta } from './src/config/public-pages'
import {
  DEFAULT_GOOGLE_SITE_VERIFICATION,
  DEFAULT_ROBOTS,
  DEFAULT_SITE_URL,
  LOGO,
  NO_INDEX_ROBOTS,
  OPEN_GRAPH,
  SITE_LOCALE,
  SOCIAL_IMAGE,
  TWITTER,
  absoluteUrl,
  pageTitle,
  resolveSiteUrl,
} from './src/config/seo'
import { baseStructuredData, pageJsonLd } from './src/config/structured-data'

const root = fileURLToPath(new URL('.', import.meta.url))
const dist = resolve(root, 'dist')

const PRIVATE_PATHS = [
  '/login',
  '/register',
  '/dashboard',
  '/activity',
  '/reports',
  '/employees',
  '/org',
  '/approvals',
  '/tasks',
  '/calendar',
  '/leave',
  '/attendance',
  '/payroll',
  '/recruiting',
  '/onboarding',
  '/performance',
  '/admin',
  '/settings',
  '/api',
]

function escapeHtml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function safeJsonLd(value: string) {
  return value.replace(/</g, '\\u003c')
}

function replaceTitle(html: string, title: string) {
  return html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`)
}

function setMetaContent(html: string, attribute: 'name' | 'property', key: string, content: string) {
  const pattern = new RegExp(`(<meta\\s+${attribute}="${escapeRegExp(key)}"\\s+content=")[^"]*(")`, 'i')
  const value = escapeHtml(content)
  if (pattern.test(html)) return html.replace(pattern, `$1${value}$2`)
  return html.replace('</head>', `    <meta ${attribute}="${key}" content="${value}">\n  </head>`)
}

function setVerificationMeta(html: string, verification: { google?: string; bing?: string }) {
  let result = html
  if (verification.google) result = setMetaContent(result, 'name', 'google-site-verification', verification.google)
  if (verification.bing) result = setMetaContent(result, 'name', 'msvalidate.01', verification.bing)
  return result
}

function setCanonical(html: string, url: string) {
  const pattern = /(<link\s+rel="canonical"\s+href=")[^"]*(")/i
  if (pattern.test(html)) return html.replace(pattern, `$1${escapeHtml(url)}$2`)
  return html.replace('</head>', `    <link rel="canonical" href="${escapeHtml(url)}">\n  </head>`)
}

function removeCanonical(html: string) {
  return html.replace(/<link\s+rel="canonical"[^>]*>/i, '')
}

function setJsonLd(html: string, jsonLd: string) {
  const pattern = /(<script[^>]*id="peoplecore-jsonld"[^>]*>)[\s\S]*?(<\/script>)/i
  const value = safeJsonLd(jsonLd)
  if (pattern.test(html)) return html.replace(pattern, (_match, open: string, close: string) => `${open}${value}${close}`)
  return html.replace('</head>', `    <script type="application/ld+json" id="peoplecore-jsonld">${value}</script>\n  </head>`)
}

function buildRobots(siteUrl: string) {
  return [
    'User-agent: *',
    ...PRIVATE_PATHS.map((path) => `Disallow: ${path}`),
    'Allow: /',
    '',
    `Sitemap: ${absoluteUrl(siteUrl, '/sitemap.xml')}`,
    '',
  ].join('\n')
}

function buildSitemap(siteUrl: string) {
  const urls = INDEXABLE_PAGES.map((page) => {
    const isHome = page.path === '/'
    const isFeature = page.path.startsWith('/features')
    return [
      '  <url>',
      `    <loc>${escapeHtml(absoluteUrl(siteUrl, page.path))}</loc>`,
      `    <changefreq>${isHome ? 'weekly' : isFeature ? 'monthly' : 'yearly'}</changefreq>`,
      `    <priority>${isHome ? '1.0' : isFeature ? '0.8' : '0.5'}</priority>`,
      '  </url>',
    ].join('\n')
  }).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

function buildHeadTags(page: PublicPageMeta, siteUrl: string, verification: { google?: string; bing?: string }): HtmlTagDescriptor[] {
  const canonical = absoluteUrl(siteUrl, page.path)
  const title = pageTitle(page.title)
  const logoUrl = absoluteUrl(siteUrl, LOGO.urlPath)
  const ogImageUrl = absoluteUrl(siteUrl, SOCIAL_IMAGE.urlPath)
  return [
    { tag: 'meta', attrs: { name: 'description', content: page.description }, injectTo: 'head' },
    { tag: 'meta', attrs: { name: 'robots', content: DEFAULT_ROBOTS }, injectTo: 'head' },
    { tag: 'meta', attrs: { name: 'googlebot', content: 'index, follow' }, injectTo: 'head' },
    { tag: 'meta', attrs: { property: 'og:type', content: OPEN_GRAPH.type }, injectTo: 'head' },
    { tag: 'meta', attrs: { property: 'og:site_name', content: OPEN_GRAPH.siteName }, injectTo: 'head' },
    { tag: 'meta', attrs: { property: 'og:locale', content: SITE_LOCALE }, injectTo: 'head' },
    { tag: 'meta', attrs: { property: 'og:title', content: title }, injectTo: 'head' },
    { tag: 'meta', attrs: { property: 'og:description', content: page.description }, injectTo: 'head' },
    { tag: 'meta', attrs: { property: 'og:url', content: canonical }, injectTo: 'head' },
    { tag: 'meta', attrs: { property: 'og:image', content: ogImageUrl }, injectTo: 'head' },
    { tag: 'meta', attrs: { property: 'og:image:width', content: String(SOCIAL_IMAGE.width) }, injectTo: 'head' },
    { tag: 'meta', attrs: { property: 'og:image:height', content: String(SOCIAL_IMAGE.height) }, injectTo: 'head' },
    { tag: 'meta', attrs: { property: 'og:image:alt', content: SOCIAL_IMAGE.alt }, injectTo: 'head' },
    { tag: 'meta', attrs: { name: 'twitter:card', content: TWITTER.card }, injectTo: 'head' },
    { tag: 'meta', attrs: { name: 'twitter:title', content: title }, injectTo: 'head' },
    { tag: 'meta', attrs: { name: 'twitter:description', content: page.description }, injectTo: 'head' },
    { tag: 'meta', attrs: { name: 'twitter:image', content: ogImageUrl }, injectTo: 'head' },
    { tag: 'link', attrs: { rel: 'canonical', href: canonical }, injectTo: 'head' },
    ...(verification.google ? [{ tag: 'meta', attrs: { name: 'google-site-verification', content: verification.google }, injectTo: 'head' as const }] : []),
    ...(verification.bing ? [{ tag: 'meta', attrs: { name: 'msvalidate.01', content: verification.bing }, injectTo: 'head' as const }] : []),
    { tag: 'script', attrs: { type: 'application/ld+json', id: 'peoplecore-jsonld' }, children: JSON.stringify(pageJsonLd(page, siteUrl)), injectTo: 'head' },
    { tag: 'meta', attrs: { property: 'og:logo', content: logoUrl }, injectTo: 'head' },
  ]
}

function renderPageHtml(template: string, page: PublicPageMeta, siteUrl: string, verification: { google?: string; bing?: string }) {
  const canonical = absoluteUrl(siteUrl, page.path)
  const title = pageTitle(page.title)
  const ogImageUrl = absoluteUrl(siteUrl, SOCIAL_IMAGE.urlPath)
  let html = replaceTitle(template, title)
  html = setMetaContent(html, 'name', 'description', page.description)
  html = setMetaContent(html, 'name', 'robots', DEFAULT_ROBOTS)
  html = setMetaContent(html, 'name', 'googlebot', 'index, follow')
  html = setMetaContent(html, 'property', 'og:type', OPEN_GRAPH.type)
  html = setMetaContent(html, 'property', 'og:site_name', OPEN_GRAPH.siteName)
  html = setMetaContent(html, 'property', 'og:locale', SITE_LOCALE)
  html = setMetaContent(html, 'property', 'og:title', title)
  html = setMetaContent(html, 'property', 'og:description', page.description)
  html = setMetaContent(html, 'property', 'og:url', canonical)
  html = setMetaContent(html, 'property', 'og:image', ogImageUrl)
  html = setMetaContent(html, 'property', 'og:image:width', String(SOCIAL_IMAGE.width))
  html = setMetaContent(html, 'property', 'og:image:height', String(SOCIAL_IMAGE.height))
  html = setMetaContent(html, 'property', 'og:image:alt', SOCIAL_IMAGE.alt)
  html = setMetaContent(html, 'name', 'twitter:card', TWITTER.card)
  html = setMetaContent(html, 'name', 'twitter:title', title)
  html = setMetaContent(html, 'name', 'twitter:description', page.description)
  html = setMetaContent(html, 'name', 'twitter:image', ogImageUrl)
  html = setCanonical(html, canonical)
  html = setJsonLd(html, JSON.stringify(pageJsonLd(page, siteUrl)))
  html = setVerificationMeta(html, verification)
  return html
}

function renderNoIndexHtml(template: string, siteUrl: string, title: string, description: string, verification: { google?: string; bing?: string }) {
  const ogImageUrl = absoluteUrl(siteUrl, SOCIAL_IMAGE.urlPath)
  let html = replaceTitle(template, pageTitle(title))
  html = setMetaContent(html, 'name', 'description', description)
  html = setMetaContent(html, 'name', 'robots', NO_INDEX_ROBOTS)
  html = setMetaContent(html, 'name', 'googlebot', NO_INDEX_ROBOTS)
  html = setMetaContent(html, 'property', 'og:type', OPEN_GRAPH.type)
  html = setMetaContent(html, 'property', 'og:site_name', OPEN_GRAPH.siteName)
  html = setMetaContent(html, 'property', 'og:locale', SITE_LOCALE)
  html = setMetaContent(html, 'property', 'og:title', pageTitle(title))
  html = setMetaContent(html, 'property', 'og:description', description)
  html = setMetaContent(html, 'property', 'og:url', `${siteUrl}/`)
  html = setMetaContent(html, 'property', 'og:image', ogImageUrl)
  html = setMetaContent(html, 'name', 'twitter:card', TWITTER.card)
  html = setMetaContent(html, 'name', 'twitter:title', pageTitle(title))
  html = setMetaContent(html, 'name', 'twitter:description', description)
  html = setMetaContent(html, 'name', 'twitter:image', ogImageUrl)
  html = removeCanonical(html)
  html = setJsonLd(html, JSON.stringify({ '@context': 'https://schema.org', '@graph': baseStructuredData({ siteUrl }) }))
  html = setVerificationMeta(html, verification)
  return html
}

function isPrivatePath(pathname: string) {
  return PRIVATE_PATHS.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))
}

function normalizedPath(url?: string) {
  const pathname = decodeURIComponent((url ?? '/').split('?')[0] || '/')
  const cleaned = pathname.replace(/\/+$/, '')
  return cleaned || '/'
}

function seoPlugin(siteUrl: string, verification: { google?: string; bing?: string }): Plugin {
  const robots = buildRobots(siteUrl)
  const sitemap = buildSitemap(siteUrl)

  function writeGeneratedFiles() {
    const indexPath = resolve(dist, 'index.html')
    if (!existsSync(indexPath)) return
    const template = readFileSync(indexPath, 'utf8')
    const home = findPublicPage('/')!
    writeFileSync(indexPath, renderPageHtml(template, home, siteUrl, verification), 'utf8')

    for (const page of INDEXABLE_PAGES) {
      if (page.path === '/') continue
      const folder = resolve(dist, page.path.replace(/^\//, '').replace(/\/+$/, ''))
      mkdirSync(folder, { recursive: true })
      writeFileSync(resolve(folder, 'index.html'), renderPageHtml(template, page, siteUrl, verification), 'utf8')
    }

    const privateFolder = resolve(dist, 'private')
    mkdirSync(privateFolder, { recursive: true })
    writeFileSync(resolve(privateFolder, 'index.html'), renderNoIndexHtml(template, siteUrl, 'Private workspace', 'Private PeopleCore workspace area.', verification), 'utf8')

    const notFoundHtml = renderNoIndexHtml(template, siteUrl, 'Page Not Found', 'The requested PeopleCore page could not be found.', verification)
    const notFoundFolder = resolve(dist, '404')
    mkdirSync(notFoundFolder, { recursive: true })
    writeFileSync(resolve(notFoundFolder, 'index.html'), notFoundHtml, 'utf8')
    writeFileSync(resolve(dist, '404.html'), notFoundHtml, 'utf8')

    writeFileSync(resolve(dist, 'robots.txt'), robots, 'utf8')
    writeFileSync(resolve(dist, 'sitemap.xml'), sitemap, 'utf8')
  }

  return {
    name: 'peoplecore-seo',
    configureServer(server) {
      server.middlewares.use('/robots.txt', (_req, res) => {
        res.setHeader('Content-Type', 'text/plain; charset=utf-8')
        res.end(robots)
      })
      server.middlewares.use('/sitemap.xml', (_req, res) => {
        res.setHeader('Content-Type', 'application/xml; charset=utf-8')
        res.end(sitemap)
      })
      server.middlewares.use(async (req, res, next) => {
        let pathname: string
        try {
          pathname = normalizedPath(req.url)
        } catch {
          next()
          return
        }
        if (pathname === '/') {
          next()
          return
        }
        const template = await server.transformIndexHtml(pathname, readFileSync(resolve(root, 'index.html'), 'utf8'))
        if (isPrivatePath(pathname)) {
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.end(renderNoIndexHtml(template, siteUrl, 'Private workspace', 'Private PeopleCore workspace area.', verification))
          return
        }
        const page = findPublicPage(pathname)
        if (page) {
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.end(renderPageHtml(template, page, siteUrl, verification))
          return
        }
        next()
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        let pathname: string
        try {
          pathname = normalizedPath(req.url)
        } catch {
          next()
          return
        }
        if (pathname === '/' || pathname.includes('..')) {
          next()
          return
        }
        const privateFile = resolve(dist, 'private', 'index.html')
        const publicFile = resolve(dist, pathname.replace(/^\//, ''), 'index.html')
        const file = isPrivatePath(pathname) ? privateFile : publicFile
        if (existsSync(file)) {
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.end(readFileSync(file))
          return
        }
        next()
      })
    },
    transformIndexHtml(html) {
      const home = findPublicPage('/')!
      return {
        html: replaceTitle(html, pageTitle(home.title)),
        tags: buildHeadTags(home, siteUrl, verification),
      }
    },
    closeBundle: writeGeneratedFiles,
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, root, '')
  const siteUrl = resolveSiteUrl(env.VITE_SITE_URL || DEFAULT_SITE_URL, mode === 'production')
  return {
    plugins: [
      react(),
      tailwindcss(),
      seoPlugin(siteUrl, {
        google: env.VITE_GOOGLE_SITE_VERIFICATION || DEFAULT_GOOGLE_SITE_VERIFICATION,
        bing: env.VITE_BING_SITE_VERIFICATION,
      }),
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) return undefined
            if (id.includes('react-dom') || id.includes('/react/')) return 'react-vendor'
            if (id.includes('react-router')) return 'router-vendor'
            if (id.includes('@tanstack')) return 'query-vendor'
            if (id.includes('react-hook-form') || id.includes('@hookform') || id.includes('zod')) return 'form-vendor'
            if (id.includes('sonner')) return 'ui-vendor'
            return undefined
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      port: 5173,
    },
  }
})
