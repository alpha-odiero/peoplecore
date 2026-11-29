import { Link, useParams } from 'react-router-dom'
import { SeoHead } from '@/components/seo/SeoHead'
import { FEATURE_PAGES, findFeaturePage, findPublicPage, type FeaturePageContent } from '@/config/public-pages'
import { structuredDataForPage } from '@/lib/seo'
import { Breadcrumbs } from './Breadcrumbs'
import { NotFoundPage } from './ContentPages'

const featuresMeta = findPublicPage('/features')!

export function FeaturesPage() {
  return (
    <>
      <SeoHead
        title={featuresMeta.title}
        description={featuresMeta.description}
        structuredData={structuredDataForPage(featuresMeta)}
      />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Features' }]} />
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900">PeopleCore features for employee management</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Explore the modules available in the PeopleCore workspace. Each one works with the same employee records, roles, and activity history.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {FEATURE_PAGES.map((page) => (
            <article key={page.path} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">{page.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{page.description}</p>
              <Link to={page.path} className="mt-4 inline-block text-sm font-semibold text-brand-700 hover:underline">Read about {page.title.toLowerCase()} →</Link>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

export function FeatureDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const page = findFeaturePage(slug)
  if (!page) return <NotFoundPage />

  const related = page.related.map(findFeaturePage).filter((item): item is FeaturePageContent => Boolean(item))

  return (
    <>
      <SeoHead
        title={page.title}
        description={page.description}
        structuredData={structuredDataForPage(findPublicPage(page.path)!)}
      />
      <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Features', to: '/features' }, { label: page.title }]} />
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900">{page.h1}</h1>
        <p className="mt-6 text-lg leading-8 text-slate-600">{page.intro}</p>

        <section className="mt-12">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">What you can do with {page.title.toLowerCase()}</h2>
          <ul className="mt-5 space-y-3 text-base leading-7 text-slate-600">
            {page.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3"><span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />{highlight}</li>
            ))}
          </ul>
        </section>

        <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Part of one HR workspace</h2>
          <p className="mt-4 leading-7 text-slate-600">This module works alongside the rest of PeopleCore, so the same employee records, permissions, and audit history stay connected across your HR operations.</p>
          <Link to="/register" className="mt-5 inline-block rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700">Create a workspace</Link>
        </section>

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Related features</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {related.map((item) => (
                <li key={item.path}><Link to={item.path} className="block rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-brand-700 hover:border-brand-300 hover:underline">{item.title} →</Link></li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </>
  )
}
