/**
 * The 2 for €50 offer (user, 24 December 2026).
 *
 * Every plain football shirt, GAA training vest and AFL jersey is OFFER_PRICE, and any
 * two of them, mixed however the customer likes, cost PAIR_PRICE. The price itself marks
 * an item as part of the offer, so the bag, the checkout page and the server all agree.
 * Named shirts, GAA jerseys and kids kits have other prices and aren't included.
 */
export const OFFER_PRICE = 27.95;
export const PAIR_PRICE = 50;

export const inOffer = (price: number) => price === OFFER_PRICE;

/** How many offer items are in a basket. */
export function offerCount(lines: { price: number; quantity: number }[]): number {
  return lines.reduce((n, l) => (inOffer(l.price) ? n + l.quantity : n), 0);
}

/** Euro taken off a basket: the saving on each full pair of offer items. */
export function pairDiscount(lines: { price: number; quantity: number }[]): number {
  const pairs = Math.floor(offerCount(lines) / 2);
  return (pairs * (Math.round(OFFER_PRICE * 100) * 2 - PAIR_PRICE * 100)) / 100;
}
