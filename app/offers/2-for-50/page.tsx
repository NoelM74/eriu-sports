import type { Metadata } from 'next';
import Link from 'next/link';
import ProductBrowser from '@/components/catalog/ProductBrowser';
import { COLLECTIONS } from '@/lib/collections';
import { inOffer } from '@/lib/offer';
import { getProductsByCategory, toCard } from '@/lib/products';
import { ldJson } from '@/lib/jsonld';
import { OG_IMAGES } from '@/lib/seo';

const SITE = 'https://eriusports.com';
const PATH = '/offers/2-for-50';
const TITLE = 'Any 2 for €50 | Retro Shirts, GAA Vests & AFL';
const DESCRIPTION =
  'Any 2 for €50 with free delivery. Mix and match plain retro football shirts, GAA training vests and AFL jerseys. €27.95 each on their own.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: `${TITLE} | Ériu Sports`, description: DESCRIPTION, url: PATH, type: 'website', images: OG_IMAGES },
};

export default function OfferPage() {
  const items = getProductsByCategory('all').filter((p) => inOffer(p.price));
  const ranges = COLLECTIONS.map((c) => ({
    slug: c.slug,
    label: c.name,
    count: items.filter((p) => p.collectionSlug === c.slug).length,
  })).filter((r) => r.count > 0);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: '2 for €50', item: `${SITE}${PATH}` },
    ],
  };

  return (
    <div className="bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
      <section className="bg-[#0F2131] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-5 md:pt-6 md:pb-8">
          <nav aria-label="Breadcrumb" className="text-xs text-white/70 mb-3 md:mb-5">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white">2 for €50</li>
            </ol>
          </nav>
          <h1 className="text-[1.7rem] md:text-5xl font-extrabold uppercase tracking-tight leading-none">Any 2 for €50</h1>
          <p className="mt-2 md:mt-3 text-sm md:text-lg text-white/80">
            Mix and match anything here. Free delivery, and the saving comes off in your bag.
          </p>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-10 md:pt-8 md:pb-14">
        <ProductBrowser products={items.map(toCard)} ranges={ranges} />
      </section>
    </div>
  );
}
