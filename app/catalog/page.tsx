import { Metadata } from 'next';
import Link from 'next/link';
import { getProductsByCategory, getClubs, toCard } from '@/lib/products';
import { CATEGORIES, COLLECTIONS, type CategoryKey } from '@/lib/collections';
import { searchShop } from '@/lib/search';
import ShuffledGrid from '@/components/catalog/ShuffledGrid';
import { OG_IMAGES } from '@/lib/seo';
import CatalogFilters from '@/components/catalog/CatalogFilters';

type SearchParams = Promise<{ category?: string; club?: string; q?: string }>;

/** Map the query string to a category. Older links used ?category=Jerseys / GAA. */
function resolveCategory(raw?: string): CategoryKey | 'all' {
  const v = (raw || '').toLowerCase();
  if (v === 'football' || v === 'jerseys') return 'football';
  if (v === 'gaa') return 'gaa';
  if (v === 'afl') return 'afl';
  return 'all';
}

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const sp = await searchParams;
  const key = resolveCategory(sp.category);
  // Category, club and search views repeat the /collections and /clubs pages, so only
  // the plain /catalog page is indexed. Search engines still follow the links.
  const filtered = Boolean(sp.q || sp.club || sp.category);
  const cat = CATEGORIES.find((c) => c.key === key);
  const title = cat ? `${cat.h1} | Shop` : 'Shop Retro Football Shirts, GAA & AFL Jerseys';
  const description =
    cat?.description ??
    `Retro football shirts, GAA county jerseys, GAA training vests and AFL jerseys. Worldwide delivery, free over €49.`;
  const url = key === 'all' ? '/catalog' : `/catalog?category=${key}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    ...(filtered ? { robots: { index: false, follow: true } } : {}),
    openGraph: { title: `${title} | Ériu Sports`, description, url, type: 'website', images: OG_IMAGES },
  };
}

export default async function CatalogPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const key = resolveCategory(sp.category);
  const cat = CATEGORIES.find((c) => c.key === key);
  const clubs = getClubs(key === 'all' ? undefined : key);
  const club = clubs.find((c) => c.slug === sp.club);
  const query = (sp.q ?? '').slice(0, 80);
  const inCategory = getProductsByCategory(key);
  const { products, corrected, closest } = searchShop(
    query,
    club ? inCategory.filter((p) => p.club?.slug === club.slug) : inCategory
  );
  const collections = COLLECTIONS.filter((c) => key === 'all' || c.category === key);

  const tabs: { key: CategoryKey | 'all'; label: string; href: string }[] = [
    { key: 'all', label: 'All', href: '/catalog' },
    ...CATEGORIES.map((c) => ({ key: c.key, label: c.label, href: `/catalog?category=${c.key}` })),
  ];

  return (
    <div className="bg-white min-h-screen">
      <section className="bg-[#0F2131] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 md:py-9">
          <h1 className="text-[1.7rem] md:text-5xl leading-none font-extrabold uppercase tracking-tight">
            {query ? 'Search' : cat ? cat.h1 : 'Shop All'}
          </h1>
          {!query && (
            <p className="mt-2 md:mt-3 text-sm md:text-lg text-white/80 max-w-2xl">
              {cat
                ? cat.description
                : `Retro football shirts, GAA jerseys, training vests and AFL jerseys. Worldwide delivery, free over €49.`}
            </p>
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 md:pt-8">
        <nav aria-label="Categories" className="flex gap-2 -mx-4 px-4 overflow-x-auto sm:mx-0 sm:px-0 sm:flex-wrap">
          {tabs.map((t) => (
            <Link
              key={t.key}
              href={t.href}
              aria-current={t.key === key ? 'page' : undefined}
              className={`shrink-0 whitespace-nowrap px-4 py-2.5 text-sm font-semibold uppercase tracking-wider border transition-colors ${
                t.key === key
                  ? 'bg-[#1A533E] border-[#1A533E] text-white'
                  : 'bg-white border-gray-200 text-[#0F2131] hover:border-[#1A533E]'
              }`}
            >
              {t.label}
            </Link>
          ))}
        </nav>
        <div className="mt-4 scroll-mt-28" id="search-panel">
          <CatalogFilters key={query} category={key} clubs={clubs} club={club?.slug ?? ''} query={query} />
        </div>
        {!query && (
          <ul className="mt-3 flex gap-x-5 text-sm -mx-4 px-4 overflow-x-auto sm:mx-0 sm:px-0 sm:flex-wrap">
            {collections.map((c) => (
              <li key={c.slug} className="shrink-0">
                <Link href={`/collections/${c.slug}`} className="inline-block py-1.5 text-[#1C7C83] hover:text-[#1A533E] underline-offset-4 hover:underline">
                  {c.h1} →
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-10 md:pt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <p className="text-sm text-gray-500" aria-live="polite">
            {products.length} {products.length === 1 ? 'item' : 'items'}
            {club && <> from <strong className="text-[#0F2131]">{club.name}</strong></>}
            {query && !closest && <> matching <strong className="text-[#0F2131]">&ldquo;{corrected ?? query}&rdquo;</strong></>}
          </p>
          {club && (
            <Link href={`/clubs/${club.slug}`} className="text-sm text-[#1C7C83] hover:underline underline-offset-4">
              All {club.name} shirts →
            </Link>
          )}
        </div>
        {corrected && products.length > 0 && !closest && (
          <p className="mb-4 text-sm text-gray-700">
            We couldn&apos;t find &ldquo;{query}&rdquo;, so these are for <strong>&ldquo;{corrected}&rdquo;</strong>.
          </p>
        )}
        {closest && (
          <p className="mb-4 text-sm text-gray-700">
            Nothing matches all of <strong>&ldquo;{query}&rdquo;</strong>. These are the closest we have.
          </p>
        )}
        {products.length === 0 && (
          <div className="border border-dashed border-gray-300 p-8 text-center text-gray-600">
            <p>No shirts match that search yet.</p>
            <p className="mt-2 text-sm">
              Try a club name or season, or{' '}
              <Link href="/contact" className="text-[#1C7C83] underline underline-offset-4">ask us to find one</Link>.
            </p>
            {clubs.length > 0 && (
              <ul className="mt-5 flex flex-wrap justify-center gap-2">
                {clubs.slice(0, 6).map((c) => (
                  <li key={c.slug}>
                    <Link href={`/clubs/${c.slug}`} className="inline-block border border-gray-200 px-4 py-2.5 text-sm font-medium text-[#0F2131] hover:border-[#1A533E]">
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        <ShuffledGrid key={`${key}-${club?.slug ?? ''}-${query}`} products={products.map(toCard)} priorityCount={4} pageSize={48} />
      </section>
    </div>
  );
}
