/**
 * Shop search. Shoppers type "arsenal jersey", "childrens liverpool kit" or "maradonna",
 * so clothing words are treated as the same thing, common nicknames are understood,
 * small typos are corrected, and a search with no exact match offers the closest shirts.
 */
import { inOffer } from './offer';
import { inStockProducts, isSoldOut, seasonYears, slugify, type Product } from './products';

/** Words for the thing itself. Everything we sell is one of these, so they don't narrow a search. */
const GARMENT = new Set(
  'jersey jerseys shirt shirts kit kits top tops strip strips tshirt tshirts replica replicas'.split(' ')
);

/** Words with no meaning for a search. */
const FILLER = new Set('the a an of for in on and with by to from size sizes age ages year years old buy new'.split(' '));

/** Names of more than one word, matched before the search is split up. */
const PHRASES: [RegExp, string][] = [
  [/\bman-(u|utd|united)\b/g, 'manchester-united'],
  [/\bman-city\b/g, 'manchester-city'],
  [/\bt-shirt(s?)\b/g, 'shirt'],
  [/\b(2|two)-for-(e|eur|euro)?-?50\b/g, 'offer'],
  [/\bfontaines-d-?c\b/g, 'fontaines'],
  [/\bgaelic-football\b/g, 'gaa'],
  [/\baussie-rules\b/g, 'afl'],
  [/\baustralian-rules\b/g, 'afl'],
];

/** Short forms and other words people type. */
const ALIASES: Record<string, string> = {
  utd: 'united', mufc: 'manchester-united', mcfc: 'manchester-city', lfc: 'liverpool', thfc: 'tottenham', nufc: 'newcastle',
  spurs: 'tottenham', gunners: 'arsenal', toffees: 'everton', reds: 'liverpool', hammers: 'west-ham', bohs: 'bohemians',
  roi: 'republic-ireland', eire: 'republic-ireland', irish: 'ireland', barca: 'barcelona', juve: 'juventus',
  r9: 'nazario', cr7: 'cristiano',
  holland: 'netherlands', dutch: 'netherlands',
  soccer: 'football', gaelic: 'gaa', hurling: 'gaa', camogie: 'gaa',
  vintage: 'retro', classic: 'retro', classics: 'retro',
  keeper: 'goalkeeper', goalie: 'goalkeeper', gk: 'goalkeeper',
  kid: 'kids', child: 'kids', children: 'kids', childrens: 'kids', childs: 'kids', boys: 'kids', girls: 'kids',
  junior: 'kids', juniors: 'kids', youth: 'kids', toddler: 'kids', baby: 'kids',
  // Only kids kits come with shorts.
  shorts: 'kids',
  offers: 'offer', deal: 'offer', deals: 'offer',
  womens: 'women', woman: 'women', ladies: 'women', ladys: 'women',
};

const ADULT = new Set(['adult', 'adults', 'mens', 'men']);
const SIZE_WORDS: Record<string, string> = { small: 'S', medium: 'M', large: 'L', xl: 'XL', '2xl': '2XL', xxl: '2XL' };

/**
 * Real teams and places people search for that we may not stock. Never "corrected" into
 * something else: Derby isn't Derry, and Carlow isn't Roberto Carlos.
 */
const REAL_NAMES = new Set(
  ('derby carlow leitrim longford meath westmeath roscommon monaghan fermanagh armagh laois waterford kilkenny antrim ' +
    'everton leicester wolves southampton sunderland fulham burnley norwich bolton blackburn middlesbrough coventry ' +
    'watford reading charlton portsmouth ipswich brighton brentford bournemouth palace forest wigan stoke swansea cardiff ' +
    'rangers hibernian hearts aberdeen dundee benfica porto sporting valencia sevilla villarreal athletic celta torino ' +
    'sampdoria genoa udinese bologna monaco lyon lille leverkusen schalke hamburg feyenoord galatasaray besiktas ' +
    'portugal netherlands holland belgium spain wales croatia denmark sweden norway poland mexico japan nigeria cameroon ' +
    'colombia uruguay chile turkey greece austria limerick shelbourne dundalk sligo rovers').split(' ')
);

/** True on their own for hundreds of shirts, so never enough for a "closest match". */
const BROAD = new Set('home away third retro football gaa afl kids women united city real world cup'.split(' '));
const isBroad = (w: string) => w.length < 3 || BROAD.has(w) || /^\d/.test(w);

const isKids = (p: Product) => p.collectionSlug === 'kids-football-kits';

interface Entry {
  product: Product;
  words: Set<string>;
}

const INDEX: Entry[] = inStockProducts.map((product) => {
  const d = product.details;
  const extra: string[] = [product.category, ...(inOffer(product.price) ? ['offer'] : [])];
  const start = Number(d.season?.match(/^\d{4}/)?.[0]);
  if (start) {
    const decade = Math.floor(start / 10) * 10;
    extra.push(`${decade}s`, `${String(decade).slice(2)}s`);
    if (product.category === 'football' && start < 2020) extra.push('retro');
  }
  const text = [
    product.title, d.team, d.season, seasonYears(d.season), d.kit, d.sponsor, d.colours, d.print, d.player, product.collection, ...extra,
  ].filter(Boolean).join(' ');
  return { product, words: new Set(slugify(text).split('-').filter(Boolean)) };
});

/** How often each word appears, for choosing between two possible corrections. */
const VOCABULARY = new Map<string, number>();
for (const { words } of INDEX) for (const w of words) if (/^[a-z]{4,}$/.test(w)) VOCABULARY.set(w, (VOCABULARY.get(w) ?? 0) + 1);
for (const w of [...GARMENT, ...Object.keys(ALIASES)]) if (w.length > 3 && !VOCABULARY.has(w)) VOCABULARY.set(w, 1);

/** Every whole word in the index, so "clare" finds Clare and not a claret shirt. */
const ALL_WORDS = new Set(INDEX.flatMap((e) => [...e.words]));

function matches(words: Set<string>, w: string): boolean {
  if (words.has(w)) return true;
  // "94" finds 1994, but "7" doesn't find 1997.
  if (/^\d+$/.test(w)) return w.length === 2 && [...words].some((x) => /^\d{4}$/.test(x) && x.endsWith(w));
  if (ALL_WORDS.has(w)) return false;
  const singular = w.length > 4 && w.endsWith('s') ? w.slice(0, -1) : w;
  return [...words].some((x) => x.startsWith(singular));
}

/** Letters to add, drop, change or swap to turn one word into another. */
function distance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

/** The nearest word we know, or the word itself when nothing is close. */
function correct(w: string): string {
  if (!/^[a-z]{5,}$/.test(w) || VOCABULARY.has(w) || REAL_NAMES.has(w) || INDEX.some((e) => matches(e.words, w))) return w;
  const allowed = w.length >= 9 ? 2 : 1;
  let best = w;
  let bestScore = Infinity;
  for (const [v, count] of VOCABULARY) {
    if (v[0] !== w[0] || Math.abs(v.length - w.length) > allowed) continue;
    const dist = distance(w, v);
    const score = dist - count / 10_000;
    if (dist <= allowed && score < bestScore) [best, bestScore] = [v, score];
  }
  return best;
}

export interface SearchResult {
  products: Product[];
  /** The search as we read it, when we corrected a typo. */
  corrected?: string;
  /** Nothing matched every word, so these are the closest. */
  closest: boolean;
}

/** Searches the products in `list`. Sold-out products are never shown (user, 16 November 2026). */
export function searchShop(query: string, list: Product[] = inStockProducts): SearchResult {
  let text = slugify(query.replace(/['’]/g, ''));
  for (const [from, to] of PHRASES) text = text.replace(from, to);
  const typed = text.split('-').filter(Boolean);
  const fixed = typed.map(correct);
  const corrected = fixed.some((w, i) => w !== typed[i]) ? fixed.join(' ') : undefined;

  const terms: string[] = [];
  let adultOnly = false;
  let size: string | undefined;
  for (const w of fixed) {
    if (GARMENT.has(w) || FILLER.has(w) || /^[a-z]$/.test(w)) continue;
    if (ADULT.has(w)) adultOnly = true;
    else if (SIZE_WORDS[w]) size = SIZE_WORDS[w];
    else terms.push(...(ALIASES[w] ?? w).split('-'));
  }

  const allowed = new Set(list.filter((p) => !isSoldOut(p)).map((p) => p.slug));
  const bySlug = new Map(INDEX.map((e) => [e.product.slug, e]));
  const wantsKids = terms.includes('kids');
  // Keep the order of the list we were given.
  const pool = list.flatMap((p) => {
    const e = bySlug.get(p.slug);
    if (!e || !allowed.has(p.slug)) return [];
    if (adultOnly && isKids(p)) return [];
    // Kids sizes share the same letters, so a size on its own means an adult shirt.
    if (size && !wantsKids && (isKids(p) || !p.sizes.includes(size) || p.soldOut.includes(size))) return [];
    return [e];
  });

  const exact = pool.filter((e) => terms.every((t) => matches(e.words, t)));
  if (exact.length || !terms.length) return { products: exact.map((e) => e.product), corrected, closest: false };

  let top = 0;
  const scored = pool.map((e) => {
    const hit = terms.filter((t) => matches(e.words, t));
    const score = hit.some((t) => !isBroad(t)) ? hit.length : 0;
    top = Math.max(top, score);
    return { e, score };
  });
  return { products: top ? scored.filter((s) => s.score === top).map((s) => s.e.product) : [], corrected, closest: top > 0 };
}
