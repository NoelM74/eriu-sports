import { Metadata } from 'next';
import Link from 'next/link';
import AboutSection from '@/components/catalog/AboutSection';
import { COLLECTION_ABOUT } from '@/lib/page-copy';
import { notFound } from 'next/navigation';
import ClubPicker from '@/components/catalog/ClubPicker';
import ProductBrowser from '@/components/catalog/ProductBrowser';
import { COLLECTIONS, getCollectionBySlug, CATEGORIES } from '@/lib/collections';
import { getClubs, getProductsByCollectionSlug, groupKidsKits, toCard, type ClubSummary } from '@/lib/products';
import { inOffer } from '@/lib/offer';
import { ldJson } from '@/lib/jsonld';
import { pageTitle } from '@/lib/seo';

const SITE = 'https://eriusports.com';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getCollectionBySlug(slug);
  if (!c) return { title: 'Collection not found' };
  const image = getProductsByCollectionSlug(slug)[0]?.images[0];
  return {
    title: pageTitle(c.seoTitle),
    description: c.seoDescription,
    keywords: c.keywords,
    alternates: { canonical: `/collections/${c.slug}` },
    openGraph: {
      title: `${c.seoTitle} | Ériu Sports`,
      description: c.seoDescription,
      url: `/collections/${c.slug}`,
      type: 'website',
      images: image ? [{ url: `${SITE}${image}`, alt: c.h1 }] : undefined,
    },
  };
}

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;
  const c = getCollectionBySlug(slug);
  if (!c) notFound();

  const items = getProductsByCollectionSlug(slug);
  const category = CATEGORIES.find((cat) => cat.key === c.category)!;
  const siblings = COLLECTIONS.filter((x) => x.slug !== c.slug);
  const hasOffer = items.some((p) => inOffer(p.price));
  const clubMap = new Map<string, ClubSummary>();
  for (const p of items) {
    if (!p.club) continue;
    const found = clubMap.get(p.club.slug);
    if (found) found.count++;
    else clubMap.set(p.club.slug, { ...p.club, count: 1, category: p.category });
  }
  // Kids kits are split into Premier League, international and retro sections.
  const sections = c.slug === 'kids-football-kits' ? groupKidsKits(items) : null;
  const clubs = [...clubMap.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  // The picker opens club pages, which can also hold kids kits, so it shows each page's own count.
  const clubPages = getClubs().filter((x) => clubMap.has(x.slug));

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: c.h1,
      description: c.seoDescription,
      url: `${SITE}/collections/${c.slug}`,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: items.length,
        itemListElement: items.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `${SITE}/products/${p.slug}`,
          name: p.title,
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: category.label, item: `${SITE}/catalog?category=${c.category}` },
        { '@type': 'ListItem', position: 3, name: c.name, item: `${SITE}/collections/${c.slug}` },
      ],
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />

      <section className="bg-[#0F2131] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-5 md:pt-6 md:pb-8">
          <nav aria-label="Breadcrumb" className="text-xs text-white/70 mb-3 md:mb-5">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden>/</li>
              <li><Link href={`/catalog?category=${c.category}`} className="hover:text-white">{category.label}</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white">{c.name}</li>
            </ol>
          </nav>
          <h1 className="text-[1.7rem] md:text-5xl font-extrabold uppercase tracking-tight leading-none">{c.h1}</h1>
          <p className="mt-2 md:mt-3 text-sm md:text-lg text-white/80">
            {c.lead}
            {hasOffer && (
              <>
                {' '}
                <Link href="/offers/2-for-50" className="font-semibold text-white underline underline-offset-4 whitespace-nowrap">2 for €50</Link>
              </>
            )}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-10 md:pt-8 md:pb-14">
        {sections ? (
          <ProductBrowser
            products={items.map(toCard)}
            noun="kit"
            sections={sections.map((s) => ({ id: s.id, label: s.label, slugs: s.items.map((p) => p.slug) }))}
            sectionLimit={12}
            clubs={clubs}
            hideDecade
          />
        ) : (
          <>
            {clubs.length > 1 && (
              <ClubPicker clubs={clubPages} label={c.category === 'gaa' ? 'Shop by county' : c.slug === 'retro-international-shirts' ? 'Shop by country' : 'Shop by club'} />
            )}
            <ProductBrowser products={items.map(toCard)} hideKind={c.category !== 'football'} />
          </>
        )}
      </section>

      <AboutSection copy={COLLECTION_ABOUT[c.slug]} intro={c.intro} heading={c.h1} />

      <section className="border-t border-gray-100 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[#0F2131] mb-4">More to browse</h2>
          <ul className="flex flex-wrap gap-2">
            {siblings.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/collections/${s.slug}`}
                  className="inline-block bg-white border border-gray-200 px-4 py-2.5 text-sm font-medium text-[#0F2131] hover:border-[#1A533E] hover:text-[#1A533E] transition-colors"
                >
                  {s.h1}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
