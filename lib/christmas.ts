/**
 * Christmas 2026 (user, 1 December 2026): Friday 4 December is the last day to order for delivery
 * to Ireland and the UK before Christmas. Until then the banner gives the date; from 5 December to
 * Christmas Day it warns that new orders will not arrive by Christmas Day (user: some will order on the
 * 12th expecting it for Christmas); after Christmas Day it hides itself. From 9 December the same
 * warning also sits next to Add to bag, in the cart and at checkout (components/ChristmasNotice.tsx).
 * Times are midnight Irish time (Ireland is on UTC in winter).
 */
// Brought forward to the afternoon of 4 December (user, 4 December 2026: "implement the christmas order cut off now").
const CUT_OFF = Date.parse('2026-12-04T12:00:00Z');
const HIDE_AFTER = Date.parse('2026-12-26T00:00:00Z');

export type ChristmasPhase = 'order-by' | 'too-late' | 'off';

export function christmasPhase(now: number): ChristmasPhase {
  if (now < CUT_OFF) return 'order-by';
  if (now < HIDE_AFTER) return 'too-late';
  return 'off';
}
