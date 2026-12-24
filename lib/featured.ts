import type { Product } from './products';
import { mixByClub, seededRandom } from './shuffle';

/** Our best sellers (user, 22 October 2026). They lead every list they appear in. */
export const BEST_SELLERS = [
  'ireland-1990-italia-90-world',
  'manchester-united-98-99-treble-season',
  'ireland-1992-94-home-retro-jersey',
];

/**
 * The order lists open in: best sellers, then a mix of clubs. It's the same on the server,
 * in the browser and on every visit, so shirts don't swap places while the page loads and
 * the back button returns to the same spot.
 */
export function featuredOrder(products: Product[]): Product[] {
  const best = BEST_SELLERS.flatMap((slug) => products.find((p) => p.slug === slug) ?? []);
  return [...best, ...mixByClub(products.filter((p) => !best.includes(p)), seededRandom(2027))];
}
