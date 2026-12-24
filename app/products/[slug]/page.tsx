import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';
import { pageTitle, clipDescription } from '@/lib/seo';
import { getProductBySlug, getRelatedProducts, toCard, getPlayerBySlug, getClubBySlug, allProducts, type ProductDetails } from '@/lib/products';
import OfferNote from '@/components/OfferNote';
import { getCollectionBySlug, DELIVERY, FREE_DELIVERY_OVER, MARKET_COUNTRIES, SHIPPING_FEE } from '@/lib/collections';
import ProductCard from '@/components/catalog/ProductCard';
import AddToCartForm from './AddToCartForm';
import { christmasPhase } from '@/lib/christmas';

// Christmas phase at render time, for the cut-off note next to Add to bag (the browser updates it).
const BUILT_CHRISTMAS = christmasPhase(Date.now());
import PriceDisplay from './PriceDisplay';
import ImageGallery from './ImageGallery';
import { ldJson } from '@/lib/jsonld';
import { getPosts } from '@/lib/blog';
import { reviewsFor } from '@/lib/reviews';
import ReviewQuote from '@/components/reviews/ReviewQuote';
import { isWomens } from '@/lib/size-chart';
import { CARE_INSTRUCTIONS } from '@/lib/care';

const SITE = 'https://eriusports.com';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return allProducts.map((product) => ({ slug: product.slug }));
}

function formatPrice(p: number) {
  return `€${p % 1 ? p.toFixed(2) : p}`;
}

const clip = clipDescription;

/** First sentence for a meta description. A long one is cut at its last comma that fits, so it never stops mid-word. */
function firstSentence(text: string, max = 110) {
  const s = text.split(/(?<=\.)\s/)[0];
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const comma = Math.max(cut.lastIndexOf(', '), cut.lastIndexOf(': '));
  if (comma > 50) return `${cut.slice(0, comma)}.`;
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:\s]+$/, '')}…`;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'Product not found' };

  const price = formatPrice(product.price);
  const sizeRange = `${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}`;
  // Named shirts share a description with their plain version, so lead with the print to keep each one unique.
  const printed = product.details.print ? `Printed ${product.details.print}. ` : '';
  // Two versions of the same named shirt (e.g. a Champions League edition) also lead with the title.
  const fit = /GAA/.test(product.collection) ? 'player fit, ' : '';
  const body = `${firstSentence(product.description)} ${price}, ${fit}sizes ${sizeRange}. Worldwide delivery, free over €49.`;
  const twins = allProducts.filter((p) => p.details.print === product.details.print && firstSentence(p.description) === firstSentence(product.description));
  const lead = twins.length > 1 ? `${product.title}. ` : printed;
  const description = clip(`${lead}${body}`, 160);
  const image = product.images[0] ? `${SITE}${product.images[0]}` : undefined;

  return {
    // The site template adds " | Ériu Sports", so keep the rest short enough for a search result.
    title: `${product.title} | ${price}`.length <= 50 ? `${product.title} | ${price}` : pageTitle(product.title),
    description,
    alternates: { canonical: `/products/${product.slug}` },
    // Keep the hidden test product out of search engines.
    ...(product.test && { robots: { index: false, follow: false } }),
    openGraph: {
      title: `${product.title} | Ériu Sports`,
      description,
      url: `/products/${product.slug}`,
      type: 'website',
      images: image ? [{ url: image, alt: product.title }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${product.title} | Ériu Sports`,
      description,
      images: image ? [image] : undefined,
    },
  };
}

const DETAIL_LABELS: [keyof ProductDetails, string][] = [
  ['team', 'Team'],
  ['season', 'Season'],
  ['kit', 'Kit'],
  ['sponsor', 'Sponsor'],
  ['print', 'Name & number'],
  ['colours', 'Colours'],
  ['fit', 'Fit'],
  ['condition', 'Condition'],
];

/** Countries beyond Ireland and the UK (the site quotes no time; Google gets 10–21 days). */
const OTHER_MARKETS = MARKET_COUNTRIES.filter((c) => c !== 'IE' && c !== 'GB');

/**
 * Offer shipping details: the flat worldwide fee and a delivery time (handling plus transit).
 * Ireland and the UK: 10–16 days from order, as quoted on the site. Other countries: 10–21 days
 * for Google only (user, 31 October 2026); the site itself still says times vary.
 */
function shippingTo(countries: string[], handling: [number, number], transit: [number, number]) {
  const days = ([minValue, maxValue]: [number, number]) => ({
    '@type': 'QuantitativeValue',
    minValue,
    maxValue,
    unitCode: 'DAY',
  });
  return {
    '@type': 'OfferShippingDetails',
    shippingRate: { '@type': 'MonetaryAmount', value: SHIPPING_FEE, currency: 'EUR' },
    shippingDestination: countries.map((c) => ({ '@type': 'DefinedRegion', addressCountry: c })),
    deliveryTime: {
      '@type': 'ShippingDeliveryTime',
      handlingTime: days(handling),
      transitTime: days(transit),
    },
  };
}

export default async function ProductDetail({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const collection = getCollectionBySlug(product.collectionSlug)!;
  // A club page only exists while the club has something in stock, so link it only then.
  const club = product.club && getClubBySlug(product.club.slug) ? product.club : null;
  // Kids kits link back to that club's kids kits, not the club page full of adult shirts.
  const clubHref = club
    ? collection.slug === 'kids-football-kits'
      ? `/collections/kids-football-kits?club=${club.slug}`
      : `/clubs/${club.slug}`
    : undefined;
  const related = getRelatedProducts(product);
  const player = product.player ? getPlayerBySlug(product.player.slug) : undefined;
  const stories = getPosts().filter((post) => post.products.includes(product.slug)).slice(0, 2);
  const url = `${SITE}/products/${product.slug}`;
  const details = DETAIL_LABELS.filter(([key]) => product.details[key])
    // Number only, no name (e.g. a 1980s shirt).
    .map(([key, label]): [keyof ProductDetails, string] => [key, key === 'print' && /^\d+$/.test(product.details.print ?? '') ? 'Number' : label]);
  const altBase = product.details.colours
    ? `${product.title} in ${product.details.colours.replace(/ \/ /g, ', ').toLowerCase()}`
    : product.title;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.title,
      description: product.description,
      image: product.images.map((img) => `${SITE}${img}`),
      sku: product.originalId,
      category: collection.name,
      ...(product.details.colours ? { color: product.details.colours } : {}),
      size: product.sizes.join(', '),
      // Kids kits: tell shopping and AI search the age range the sizes cover.
      ...(product.title.includes('Kids') ? { audience: { '@type': 'PeopleAudience', suggestedMinAge: 2, suggestedMaxAge: 13 } } : {}),
      // Women's jerseys: say who they are cut for.
      ...(isWomens(product.title) ? { audience: { '@type': 'PeopleAudience', suggestedGender: 'female' } } : {}),
      // Plain facts AI and shopping search can quote: team, season, kit, sponsor, print.
      additionalProperty: details
        .filter(([key]) => key !== 'fit' && key !== 'condition' && key !== 'colours')
        .map(([key, label]) => ({ '@type': 'PropertyValue', name: label, value: product.details[key] })),
      offers: {
        '@type': 'Offer',
        url,
        price: product.price,
        priceCurrency: product.currency,
        availability: product.sizes.every((sz) => product.soldOut.includes(sz))
          ? 'https://schema.org/OutOfStock'
          : 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
        seller: { '@type': 'Organization', name: 'Ériu Sports' },
        shippingDetails: [shippingTo(['IE', 'GB'], [0, 2], [10, 14]), shippingTo(OTHER_MARKETS, [2, 2], [8, 19])],
        hasMerchantReturnPolicy: {
          '@type': 'MerchantReturnPolicy',
          applicableCountry: MARKET_COUNTRIES,
          returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
          merchantReturnDays: 30,
          returnMethod: 'https://schema.org/ReturnByMail',
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: collection.name, item: `${SITE}/collections/${collection.slug}` },
        ...(club
          ? [{ '@type': 'ListItem', position: 3, name: club.name, item: `${SITE}/clubs/${club.slug}` }]
          : []),
        { '@type': 'ListItem', position: club ? 4 : 3, name: product.title, item: url },
      ],
    },
  ];

  return (
    <div className="bg-white min-h-screen text-[var(--color-foreground)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />

      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <ol className="flex flex-wrap items-center gap-x-2 text-sm text-gray-500">
          <li><Link href="/" className="hover:text-[var(--color-teal)]">Home</Link></li>
          <li aria-hidden>/</li>
          <li><Link href={`/collections/${collection.slug}`} className="hover:text-[var(--color-teal)]">{collection.name}</Link></li>
          {club && (
            <>
              <li aria-hidden>/</li>
              <li><Link href={clubHref!} className="hover:text-[var(--color-teal)]">{club.name}</Link></li>
            </>
          )}
          <li aria-hidden>/</li>
          <li aria-current="page" className="text-gray-900 font-medium truncate max-w-[220px]">{product.title}</li>
        </ol>
      </nav>

      <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-x-12">
          <ImageGallery images={product.images} title={altBase} badge={product.badge} />

          <div className="mt-8 lg:mt-0">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--color-teal)]">{collection.name}</p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 uppercase leading-tight">
              {product.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <PriceDisplay eurPrice={product.price} />
              <span className="text-sm text-gray-500">Free delivery on orders over €49</span>
            </div>
            <OfferNote price={product.price} long />

            <div className="mt-6 space-y-4 text-base text-gray-700 leading-relaxed">
              {product.description.split(/\n\n+/).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {stories.length > 0 && (
              <ul className="mt-4 space-y-1">
                {stories.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-sm font-semibold text-[var(--color-teal)] underline underline-offset-4"
                    >
                      Read the story: {post.title} →
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {details.length > 0 && (
              <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm border-t border-gray-200 pt-6">
                {details.map(([key, label]) => (
                  <div key={key} className="contents">
                    <dt className="font-semibold text-gray-900">{label}</dt>
                    <dd className="text-gray-600">{product.details[key]}</dd>
                  </div>
                ))}
              </dl>
            )}

            {player && player.count > 1 && (
              <Link
                href={`/players/${player.slug}`}
                className="mt-4 inline-block text-sm font-semibold text-[var(--color-teal)] underline underline-offset-4"
              >
                See all {player.count} {player.name} {player.kids ? 'kits' : 'shirts'} →
              </Link>
            )}

            <AddToCartForm product={product} sizes={product.sizes} christmas={BUILT_CHRISTMAS} />

            <section aria-labelledby="buyer-says" className="mt-6 border border-gray-200 p-5">
              <h2 id="buyer-says" className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">
                What buyers say
              </h2>
              <div className="space-y-4">
                {reviewsFor(product).map((r) => (
                  <ReviewQuote key={r.handle} review={r} linkProduct={r.slug !== product.slug} />
                ))}
              </div>
            </section>

            <div className="mt-8 border border-gray-200 bg-gray-50 p-5 text-sm text-gray-700">
              <p className="font-semibold text-gray-900">Tracked delivery worldwide</p>
              <ul className="mt-2 space-y-1">
                <li>Usually {DELIVERY} to Ireland and the UK</li>
                <li>€{SHIPPING_FEE} delivery, free on orders over €{FREE_DELIVERY_OVER}</li>
                <li>30-day returns on unworn items with tags on</li>
              </ul>
              <Link href="/shipping-returns" className="mt-3 inline-block text-[var(--color-teal)] underline underline-offset-4">
                Delivery &amp; returns
              </Link>
            </div>

            <details className="mt-4 border border-gray-200 p-5 text-sm text-gray-700 group">
              <summary className="cursor-pointer font-semibold text-gray-900 list-none flex items-center justify-between">
                Washing instructions
                <span aria-hidden="true" className="text-gray-500 transition-transform group-open:rotate-45">+</span>
              </summary>
              <ul className="mt-3 space-y-1 list-disc pl-5">
                {CARE_INSTRUCTIONS.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </details>

            {product.sizeGuide && (
              <div className="mt-6">
                <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-widest">Fit guide</h2>
                <p className="mt-1 text-sm text-gray-600">
                  Measured flat on a size {product.sizeGuide.size}. Other sizes scale up or down from here.
                </p>
                <table className="mt-3 w-full max-w-sm text-sm">
                  <tbody>
                    {product.sizeGuide.rows.map(([label, value]) => (
                      <tr key={label} className="border-b border-gray-100">
                        <th scope="row" className="py-2 pr-4 text-left font-medium text-gray-900">{label}</th>
                        <td className="py-2 text-gray-600">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <Link href="/size-guide" className="mt-3 inline-block text-sm text-[var(--color-teal)] underline underline-offset-4">
                  Full size guide
                </Link>
              </div>
            )}
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-16 border-t border-gray-200 pt-10" aria-labelledby="related">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <h2 id="related" className="text-2xl font-bold uppercase text-[#0F2131]">You might also like</h2>
              <Link
                href={clubHref ?? `/collections/${collection.slug}`}
                className="shrink-0 text-xs font-bold uppercase tracking-widest text-[#1A533E] border-b border-[#1A533E] pb-0.5"
              >
                More {club?.name ?? collection.name} →
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={toCard(p)} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
