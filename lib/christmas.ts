/**
 * Christmas 2026 (user, 1 December 2026): Friday 4 December is the last day to order for delivery
 * to Ireland and the UK before Christmas. Until then the banner gives the date; from 5 December to
 * 23 December it warns that new orders will not arrive by Christmas Day (user: some will order on the
 * 12th expecting it for Christmas); from 24 December it hides itself. From 9 December the same
 * warning also sits next to Add to bag, in the cart and at checkout (components/ChristmasNotice.tsx).
 * Times are midnight Irish time (Ireland is on UTC in winter).
 */
// Brought forward to the afternoon of 4 December (user, 4 December 2026: "implement the christmas order cut off now").
const CUT_OFF = Date.parse('2026-12-04T12:00:00Z');
// Hidden from the start of 24 December (user, 9 December 2026: "remove on 24 Dec").
const HIDE_AFTER = Date.parse('2026-12-24T00:00:00Z');

export type ChristmasPhase = 'order-by' | 'too-late' | 'off';

export function christmasPhase(now: number): ChristmasPhase {
  if (now < CUT_OFF) return 'order-by';
  if (now < HIDE_AFTER) return 'too-late';
  return 'off';
}

// Holiday delivery note on Shipping & Returns and the FAQ (user, 9 December 2026: "yes add it",
// removed on 4 January). An Post makes no deliveries 25 to 29 December 2026 or 1 to 3 January 2027
// (anpost.com Christmas delivery and collection dates).
const HOLIDAY_NOTE_END = Date.parse('2027-01-04T00:00:00Z');

export function showHolidayDelivery(now: number): boolean {
  return now < HOLIDAY_NOTE_END;
}
