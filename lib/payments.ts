/**
 * Card (Stripe) payments. Switched on 5 December 2026 after the user moved to a
 * new Stripe account and saved its keys and webhook secret in Cloudflare.
 * Set this to `false` to switch card payments off. The checkout page and the
 * card payment route both read it, so a switched-off card route can't be used
 * directly either. Everything else is wired up.
 */
export const CARD_PAYMENTS_ENABLED = true;
