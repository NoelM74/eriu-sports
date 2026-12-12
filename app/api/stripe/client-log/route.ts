import { NextResponse } from "next/server";
import { getPaymentIntent } from "@/lib/stripe-orders";
import { alertShop } from "@/lib/order-notify";

/**
 * When a card payment stalls in a customer's browser (the Pay button spins and
 * Stripe never receives the card), the checkout sends the steps it saw here and
 * we email them to the shop. Holds no card details: only the page's own step log,
 * the browser name and the order reference.
 *
 * Only reports for a real PaymentIntent of ours that hasn't been paid are sent,
 * so the endpoint can't be used to spam the shop inbox.
 */
export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const id = typeof body?.paymentIntentId === "string" ? body.paymentIntentId.trim() : "";
    if (!/^pi_[A-Za-z0-9]+$/.test(id)) return NextResponse.json({ ok: false }, { status: 400 });

    const log: string[] = Array.isArray(body.log)
      ? body.log.filter((l: unknown): l is string => typeof l === "string").slice(-60).map((l: string) => l.slice(0, 300))
      : [];
    const reason = typeof body.reason === "string" ? body.reason.slice(0, 100) : "stalled";

    const pi = await getPaymentIntent(id);
    if (!pi || pi.status === "succeeded" || pi.status === "processing") return NextResponse.json({ ok: true });

    const country = req.headers.get("cf-ipcountry") ?? "";
    const reference = pi.metadata?.reference ?? "";
    await alertShop(
      `Card payment stuck at checkout: ${reference || id}`,
      [
        `A customer's card payment stalled in their browser (${reason}).`,
        `Order ${reference}, ${(pi.amount / 100).toFixed(2)} EUR, Stripe ${id}, status ${pi.status}.`,
        `Visitor country: ${country}`,
        "",
        "What the checkout page saw:",
        ...log,
      ].join("\n")
    );
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(`[stripe] client-log error: ${e instanceof Error ? e.message : e}`);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
