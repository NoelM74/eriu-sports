/**
 * Order records + confirmation emails.
 *
 * Runs after a payment is captured. Sends:
 *   1. a confirmation email to the customer
 *   2. a full order email to the shop (this is the durable order record)
 *   3. an optional webhook POST (e.g. Zapier/Make → Google Sheets) if configured
 *
 * Configure with Cloudflare secrets (`wrangler secret put NAME`):
 *   RESEND_API_KEY     - Resend API key (https://resend.com)
 *   ORDER_TO_EMAIL     - where shop order notifications go
 *   ORDER_FROM_EMAIL   - optional "From" (default uses Resend's test sender)
 *   ORDER_WEBHOOK_URL  - optional JSON POST of every order
 *
 * Nothing here may throw into the payment flow: the customer has already paid.
 */
import { trackingLink } from "./tracking";

export interface OrderItem {
  title: string;
  size: string;
  quantity: number;
  /** Price per item in euro, when known. */
  unitPrice?: string;
}

export interface OrderRecord {
  reference: string;
  /** Who took the payment. Defaults to PayPal. */
  provider?: "PayPal" | "Card (Stripe)";
  /** PayPal order ID, or the Stripe PaymentIntent ID for card payments. */
  paypalOrderId: string;
  /** PayPal capture ID, or the Stripe charge ID for card payments. */
  captureId: string;
  placedAt: string;
  /** PayPal capture status. Anything other than COMPLETED means the money hasn't landed yet. */
  paymentStatus: string;
  customer: { name: string; email: string; phone?: string };
  shipping: {
    name: string;
    line1: string;
    line2?: string;
    city: string;
    region?: string;
    postalCode: string;
    country: string;
  };
  items: OrderItem[];
  /** Taken off by the 2 for €50 offer, in euro, when it applied. */
  discount?: string;
  currency: string;
  total: string;
}

/** Short order reference, e.g. ER-K3F9Q2X. Unique enough to use as the PayPal invoice ID. */
export function makeReference(): string {
  const time = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `ER-${time}${rand}`;
}

function itemLines(items: OrderItem[]): string {
  if (!items.length) return "  (see the payment in PayPal or Stripe for details)";
  return items
    .map((i) => `  • ${i.quantity} × ${i.title} — size ${i.size}${i.unitPrice ? ` — €${i.unitPrice} each` : ""}`)
    .join("\n");
}

/** "2 for €50 offer: −€5.90", or null when the offer didn't apply. */
function discountLine(o: OrderRecord): string | null {
  return Number(o.discount) > 0 ? `2 for €50 offer: −€${Number(o.discount).toFixed(2)}` : null;
}

function addressBlock(o: OrderRecord): string {
  return [o.shipping.name, o.shipping.line1, o.shipping.line2, o.shipping.city, o.shipping.region, o.shipping.postalCode, o.shipping.country]
    .filter(Boolean)
    .join("\n");
}

/** Plain-text order record — used for the shop email and the webhook. */
export function buildShopText(o: OrderRecord): string {
  return [
    `NEW ORDER — ${o.reference}`,
    `Placed: ${o.placedAt}`,
    o.paymentStatus === "COMPLETED"
      ? "Payment: COMPLETED"
      : `Payment: ${o.paymentStatus} — NOT PAID YET. Check ${o.provider === "Card (Stripe)" ? "Stripe" : "PayPal"} and don't ship until it shows as completed.`,
    "",
    `Total: ${o.currency} ${o.total}`,
    "",
    "Items:",
    itemLines(o.items),
    ...(discountLine(o) ? [`  ${discountLine(o)}`] : []),
    "",
    "Ship to:",
    addressBlock(o),
    "",
    `Customer: ${o.customer.name || "—"}`,
    `Email: ${o.customer.email || "—"}`,
    `Phone: ${o.customer.phone || "—"}`,
    "",
    ...(o.provider === "Card (Stripe)"
      ? [`Paid by card (Stripe)`, `Stripe payment: ${o.paypalOrderId}`, `Stripe charge: ${o.captureId || "—"}`]
      : [`PayPal order: ${o.paypalOrderId}`, `PayPal capture: ${o.captureId || "—"}`]),
  ].join("\n");
}

function esc(s: string): string {
  return s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c] as string));
}

/** Customer-facing confirmation email. Short, plain, British English. */
export function buildCustomerHtml(o: OrderRecord): string {
  const rows = o.items.length
    ? o.items
        .map(
          (i) =>
            `<tr><td style="padding:8px 0;border-bottom:1px solid #e5e7eb">${esc(i.title)}<br><span style="color:#6b7280;font-size:13px">Size ${esc(i.size)} · Qty ${i.quantity}</span></td></tr>`
        )
        .join("")
    : `<tr><td style="padding:8px 0">Your order</td></tr>`;

  return `<!doctype html><html><body style="margin:0;background:#f4f5f2;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#0F2131">
<div style="max-width:560px;margin:0 auto;padding:32px 20px">
  <p style="font-size:13px;letter-spacing:.18em;text-transform:uppercase;color:#1C7C83;margin:0 0 8px">Ériu Sports</p>
  <h1 style="font-size:26px;margin:0 0 12px">Thanks for your order</h1>
  <p style="margin:0 0 20px;line-height:1.6">Hi ${esc(o.customer.name.split(" ")[0] || "there")}, we've got your order and we're getting it ready. Your reference is <strong>${esc(o.reference)}</strong>.</p>
  <table style="width:100%;border-collapse:collapse;margin:0 0 20px">${rows}</table>
  ${discountLine(o) ? `<p style="margin:0 0 6px;color:#0A7A44">${esc(discountLine(o)!)}</p>` : ""}
  <p style="margin:0 0 6px"><strong>Total paid:</strong> ${esc(o.currency)} ${esc(o.total)}</p>
  <p style="margin:0 0 4px"><strong>Delivering to:</strong></p>
  <p style="margin:0 0 24px;line-height:1.6;color:#374151">${esc(addressBlock(o)).replace(/\n/g, "<br>")}</p>
  <p style="margin:0 0 24px;line-height:1.6">Orders to Ireland and the UK usually arrive within 10–16 days. Busy times like Christmas can add a few days, and times to other countries vary. If anything looks wrong, just reply to this email.</p>
  <p style="font-size:13px;color:#6b7280;margin:0">Ériu Sports · Irish-run</p>
</div></body></html>`;
}

export async function sendEmail(opts: {
  apiKey: string;
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  text?: string;
  html?: string;
}): Promise<boolean> {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${opts.apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({
        from: opts.from,
        to: opts.to,
        reply_to: opts.replyTo,
        subject: opts.subject,
        text: opts.text,
        html: opts.html,
      }),
    });
    if (!res.ok) {
      console.error(`[order-email] Resend refused email to ${opts.to}: ${res.status} ${await res.text().catch(() => "")}`);
    }
    return res.ok;
  } catch (e) {
    console.error(`[order-email] Could not reach Resend: ${e instanceof Error ? e.message : e}`);
    return false;
  }
}

export interface NotifyResult {
  shopEmailed: boolean;
  customerEmailed: boolean;
  webhookPosted: boolean;
}

/** Never throws — a failure here must not break a paid order. */
export async function notifyOrder(order: OrderRecord): Promise<NotifyResult> {
  const result: NotifyResult = { shopEmailed: false, customerEmailed: false, webhookPosted: false };

  const apiKey = process.env.RESEND_API_KEY;
  const shopTo = process.env.ORDER_TO_EMAIL;
  const from = process.env.ORDER_FROM_EMAIL || "Ériu Sports <onboarding@resend.dev>";
  const webhook = process.env.ORDER_WEBHOOK_URL;

  const shopText = buildShopText(order);

  // Always log the order, so it's in Cloudflare's Workers Logs even if every email fails.
  console.log(`[order] ${shopText.replace(/\n+/g, " | ")}`);
  if (!apiKey) console.error("[order-email] RESEND_API_KEY is not set, so no order emails were sent.");
  if (apiKey && !shopTo) console.error("[order-email] ORDER_TO_EMAIL is not set, so the shop was not emailed.");
  if (apiKey && !process.env.ORDER_FROM_EMAIL) {
    console.error("[order-email] ORDER_FROM_EMAIL is not set. Resend's test sender only delivers to the Resend account owner.");
  }

  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({ ...order, summary: shopText }),
      });
      result.webhookPosted = res.ok;
    } catch {
      /* ignore */
    }
  }

  if (apiKey && shopTo) {
    // A link that opens /orders/tracking for this order, to email the customer their tracking number.
    let trackingLine = "";
    if (order.customer.email) {
      try {
        const link = await trackingLink({
          r: order.reference,
          n: order.customer.name || order.shipping.name || "",
          e: order.customer.email,
          c: order.shipping.country || "",
        });
        trackingLine = `\n\nSend tracking when it ships:\n${link}`;
      } catch {
        /* no signing secret: the email still goes without the link */
      }
    }
    result.shopEmailed = await sendEmail({
      apiKey,
      from,
      to: shopTo,
      replyTo: order.customer.email || undefined,
      subject: `${order.paymentStatus === "COMPLETED" ? "New order" : "PAYMENT PENDING"} ${order.reference} — ${order.currency} ${order.total}`,
      text: shopText + trackingLine,
    });
  }

  if (apiKey && order.customer.email) {
    result.customerEmailed = await sendEmail({
      apiKey,
      from,
      to: order.customer.email,
      replyTo: shopTo,
      subject: `Your Ériu Sports order ${order.reference}`,
      text: `Thanks for your order.\n\nReference: ${order.reference}\nTotal: ${order.currency} ${order.total}\n\nItems:\n${itemLines(order.items)}${discountLine(order) ? `\n  ${discountLine(order)}` : ""}\n\nDelivering to:\n${addressBlock(order)}\n\nOrders to Ireland and the UK usually arrive within 10–16 days. Busy times like Christmas can add a few days, and times to other countries vary.`,
      html: buildCustomerHtml(order),
    });
  }

  return result;
}

/** A short alert to the shop, e.g. a payment PayPal later reversed. Never throws. */
export async function alertShop(subject: string, text: string): Promise<boolean> {
  console.error(`[order-alert] ${subject} | ${text.replace(/\n+/g, " | ")}`);
  const apiKey = process.env.RESEND_API_KEY;
  const shopTo = process.env.ORDER_TO_EMAIL;
  if (!apiKey || !shopTo) return false;
  return sendEmail({
    apiKey,
    from: process.env.ORDER_FROM_EMAIL || "Ériu Sports <onboarding@resend.dev>",
    to: shopTo,
    subject,
    text,
  });
}

/** A message from the contact form, emailed to the shop with the sender as reply-to. */
export async function sendContactMessage(m: { name: string; email: string; subject: string; message: string }): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const shopTo = process.env.ORDER_TO_EMAIL;
  if (!apiKey || !shopTo) {
    console.error("[contact] RESEND_API_KEY or ORDER_TO_EMAIL is not set, so a contact message could not be sent.");
    return false;
  }
  return sendEmail({
    apiKey,
    from: process.env.ORDER_FROM_EMAIL || "Ériu Sports <onboarding@resend.dev>",
    to: shopTo,
    replyTo: m.email,
    subject: `Website message: ${m.subject}`.slice(0, 150),
    text: `From: ${m.name} <${m.email}>\n\n${m.message}`,
  });
}

/** A newsletter signup, emailed to the shop so it can be added to the mailing list. */
export async function sendSignup(email: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const shopTo = process.env.ORDER_TO_EMAIL;
  if (!apiKey || !shopTo) {
    console.error("[subscribe] RESEND_API_KEY or ORDER_TO_EMAIL is not set, so a signup could not be sent.");
    return false;
  }
  return sendEmail({
    apiKey,
    from: process.env.ORDER_FROM_EMAIL || "Ériu Sports <onboarding@resend.dev>",
    to: shopTo,
    replyTo: email,
    subject: `Newsletter signup: ${email}`.slice(0, 150),
    text: `${email} signed up on the website for news about new jerseys and restocks.\n\nAdd them to the mailing list. If they ask to stop, take them off.`,
  });
}
