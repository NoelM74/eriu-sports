/** Filters and sorting for product lists. Runs in the browser on the cards it was given. */
import { ageFor } from './size-chart';
import type { Product } from './products';

export type SortKey = '' | 'newest' | 'price-low' | 'price-high';

export interface Choices {
  size: string;
  decade: string;
  print: string;
  sort: SortKey;
  club: string;
  range: string;
}

export const NO_CHOICES: Choices = { size: '', decade: '', print: '', sort: '', club: '', range: '' };

export type Facet = 'size' | 'decade' | 'print' | 'club' | 'range';
const FACETS: Facet[] = ['size', 'decade', 'print', 'club', 'range'];

export interface Option {
  value: string;
  label: string;
  /** Fits the filter button on a phone. */
  short?: string;
  count: number;
}

const SIZE_ORDER = ['XXS', 'XS', 'S', 'M', 'L', 'XL', '2XL'];
export const isKids = (p: Product) => p.collectionSlug === 'kids-football-kits';

/** Kids and adult sizes share letters, so kids sizes get their own values ("kids-m"). */
const sizeValues = (p: Product) =>
  p.sizes.filter((s) => !p.soldOut.includes(s)).map((s) => (isKids(p) ? `kids-${s}` : s).toLowerCase());

function valuesOf(p: Product, facet: Facet): string[] {
  switch (facet) {
    case 'size':
      return sizeValues(p);
    case 'decade': {
      const year = p.details.season?.match(/^\d{3}/)?.[0];
      return year ? [`${year}0s`] : [];
    }
    case 'print':
      return p.category === 'football' ? [p.details.print ? 'named' : 'plain'] : [];
    case 'club':
      return p.club ? [p.club.slug] : [];
    case 'range':
      return [p.collectionSlug];
  }
}

const passes = (p: Product, c: Choices, skip?: Facet) =>
  FACETS.every((f) => f === skip || !c[f] || valuesOf(p, f).includes(c[f]));

export const applyFilters = (products: Product[], c: Choices) => products.filter((p) => passes(p, c));

/** Sorts a list. `newest` is the order products were given in, newest first. */
export function applySort(featured: Product[], newest: Product[], sort: SortKey): Product[] {
  if (sort === 'newest') return newest;
  if (sort === 'price-low') return [...featured].sort((a, b) => a.price - b.price);
  if (sort === 'price-high') return [...featured].sort((a, b) => b.price - a.price);
  return featured;
}

/** What can be picked, with how many shirts each would show alongside the other choices. */
export function optionsFor(products: Product[], c: Choices, facet: 'size' | 'decade' | 'print'): Option[] {
  const counts = new Map<string, number>();
  const labels = new Map<string, string>();
  for (const p of products) {
    const counted = passes(p, c, facet);
    for (const v of valuesOf(p, facet)) {
      counts.set(v, (counts.get(v) ?? 0) + (counted ? 1 : 0));
      if (facet === 'size' && !labels.has(v)) {
        const size = v.replace('kids-', '').toUpperCase();
        const age = v.startsWith('kids-') ? ageFor(p, size) : null;
        labels.set(v, age ? `Age ${age}` : size);
      }
    }
  }
  const rank = (v: string) =>
    facet === 'size'
      ? (v.startsWith('kids-') ? 100 : 0) + SIZE_ORDER.indexOf(v.replace('kids-', '').toUpperCase())
      : facet === 'print'
        ? ['plain', 'named'].indexOf(v)
        : parseInt(v);
  const name = (v: string) =>
    facet === 'print' ? (v === 'plain' ? 'Plain' : 'Name or number') : (labels.get(v) ?? v);
  return [...counts].map(([value, count]) => ({ value, label: name(value), short: value === 'named' ? 'Named' : name(value).replace('Age ', ''), count })).sort((a, b) => rank(a.value) - rank(b.value));
}

/** The short line above a product's name: what kind of item it is. */
export function kindOf(p: Product): string {
  const { print } = p.details;
  const printed = print ? (/^\d+$/.test(print) ? 'number on the back' : 'name and number') : '';
  if (isKids(p)) return printed ? `Kids kit, ${printed}` : 'Kids kit';
  if (p.category === 'gaa') return p.collectionSlug === 'gaa-training-vests' ? 'GAA training vest' : 'GAA jersey';
  if (p.category === 'afl') return p.title.includes("Women's") ? "Women's AFL jersey" : 'AFL jersey';
  if (printed) return printed[0].toUpperCase() + printed.slice(1);
  return p.collectionSlug === 'ireland-classics' ? 'Plain jersey' : 'Plain shirt';
}
