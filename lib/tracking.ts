/**
 * "Send tracking" links. Each shop order email carries a link to /orders/tracking
 * with a signed token holding the order reference, customer name, email and country.
 * The shop pastes a tracking number there and the site emails the customer.
 *
 * Only the shop gets the link, and the signature (HMAC with PAYPAL_CLIENT_SECRET,
 * kept apart from order signing by its own prefix) stops anyone making a token for
 * another address, so no password is needed.
 */

export interface TrackingOrder {
  /** Order reference, e.g. ER-2OJRW2Y1. */
  r: string;
  /** Customer name. */
  n: string;
  /** Customer email. */
  e: string;
  /** Delivery country code, e.g. IE. */
  c: string;
}

const SITE = 'https://eriusports.com';
const enc = new TextEncoder();

function b64url(bytes: Uint8Array): string {
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromB64url(s: string): Uint8Array {
  const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

async function mac(payload: string): Promise<string> {
  const secret = process.env.PAYPAL_CLIENT_SECRET;
  if (!secret) throw new Error('No signing secret.');
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64url(new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(`eriu-tracking-v1|${payload}`))));
}

export async function trackingLink(o: TrackingOrder): Promise<string> {
  const payload = b64url(enc.encode(JSON.stringify(o)));
  return `${SITE}/orders/tracking?t=${payload}.${await mac(payload)}`;
}

/** Reads a token without checking it. For showing the order on the page only. */
export function peekToken(token: string): TrackingOrder | null {
  try {
    return JSON.parse(new TextDecoder().decode(fromB64url(token.split('.')[0])));
  } catch {
    return null;
  }
}

/** Checks a token's signature and returns the order it was made for. */
export async function verifyToken(token: string): Promise<TrackingOrder | null> {
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const expected = await mac(payload);
  if (expected.length !== sig.length) return null;
  let diff = 0;
  for (let i = 0; i < sig.length; i++) diff |= sig.charCodeAt(i) ^ expected.charCodeAt(i);
  if (diff !== 0) return null;
  const o = peekToken(token);
  return o && o.r && o.e ? o : null;
}

/** Every order ships with YunExpress (user, 6 December 2026), so link to its tracker, Yuntrack. */
export function defaultTrackingUrl(tracking: string): string {
  return `https://www.yuntrack.com/parcelTracking?id=${encodeURIComponent(tracking)}`;
}

function esc(s: string): string {
  return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] as string);
}

/** The email the customer gets. Same wording as the copy-and-paste template. */
export function buildTrackingEmail(o: TrackingOrder, tracking: string, url: string) {
  const first = o.n.trim().split(/\s+/)[0] || 'there';
  const ieUk = o.c === 'IE' || o.c === 'GB';
  const delivery = ieUk
    ? 'Orders to Ireland and the UK usually arrive within 10 to 16 days. Busy times like Christmas can add a few days.'
    : 'Delivery times to your country can vary, so keep an eye on the tracking for updates.';
  const paras = [
    `Good news: your order ${o.r} has been sent.`,
    `${delivery} Tracking can take a day or two to show the first update, so don't worry if it's quiet at the start.`,
    "Your order is sent duties paid, so there's nothing to pay on delivery. If a courier ever asks you for a charge, don't pay it. Just get in touch and we'll sort it.",
    "If your order hasn't arrived 30 days after you ordered, contact us and we'll trace it or refund you.",
    'Any questions, just reply to this email.',
  ];
  const subject = `Your Ériu Sports order ${o.r} is on its way`;
  const text = [
    `Hi ${first},`,
    '',
    paras[0],
    '',
    `Tracking number: ${tracking}`,
    `Track it here: ${url}`,
    '',
    ...paras.slice(1).flatMap((p) => [p, '']),
    'Thanks for your order,',
    'Noel',
    'Ériu Sports',
    'eriusports.com',
  ].join('\n');
  const p = (s: string) => `<p style="margin:0 0 16px;line-height:1.6">${esc(s)}</p>`;
  const html = `<!doctype html><html><body style="margin:0;background:#f4f5f2;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#0F2131">
<div style="max-width:560px;margin:0 auto;padding:32px 20px">
  <p style="font-size:13px;letter-spacing:.18em;text-transform:uppercase;color:#1C7C83;margin:0 0 8px">Ériu Sports</p>
  <h1 style="font-size:26px;margin:0 0 12px">Your order is on its way</h1>
  ${p(`Hi ${first},`)}
  ${p(paras[0])}
  <p style="margin:0 0 6px"><strong>Tracking number:</strong> ${esc(tracking)}</p>
  <p style="margin:0 0 24px"><a href="${esc(url)}" style="display:inline-block;background:#0A7A44;color:#fff;text-decoration:none;padding:12px 20px;font-weight:bold">Track your order</a></p>
  ${paras.slice(1).map(p).join('\n  ')}
  <p style="margin:0;line-height:1.6">Thanks for your order,<br>Noel<br>Ériu Sports<br><a href="https://eriusports.com" style="color:#0A7A44">eriusports.com</a></p>
</div></body></html>`;
  return { subject, text, html };
}
