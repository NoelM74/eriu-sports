import { NextResponse } from "next/server";
import { buildTrackingEmail, defaultTrackingUrl, verifyToken } from "@/lib/tracking";
import { sendEmail } from "@/lib/order-notify";

/**
 * Emails a customer their tracking number. Called from /orders/tracking, which the
 * shop opens from the "Send tracking" link in each order email. The signed token
 * decides who the email goes to, so it can only reach that order's customer.
 */
export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const order = await verifyToken(typeof body.token === "string" ? body.token : "");
    if (!order) return NextResponse.json({ error: "This link isn't valid. Use the link in the order email." }, { status: 403 });

    const tracking = typeof body.tracking === "string" ? body.tracking.replace(/\s+/g, "").toUpperCase() : "";
    if (!/^[A-Z0-9-]{6,40}$/.test(tracking)) {
      return NextResponse.json({ error: "That tracking number doesn't look right. Use letters and numbers only." }, { status: 400 });
    }
    let url = defaultTrackingUrl(tracking);
    const custom = typeof body.link === "string" ? body.link.trim() : "";
    if (custom) {
      try {
        const u = new URL(custom);
        if (u.protocol !== "https:") throw new Error();
        url = u.toString();
      } catch {
        return NextResponse.json({ error: "The tracking link must start with https://" }, { status: 400 });
      }
    }

    const apiKey = process.env.RESEND_API_KEY;
    const shopTo = process.env.ORDER_TO_EMAIL;
    const from = process.env.ORDER_FROM_EMAIL;
    if (!apiKey || !from) return NextResponse.json({ error: "Email isn't set up." }, { status: 503 });

    const mail = buildTrackingEmail(order, tracking, url);
    const sent = await sendEmail({ apiKey, from, to: order.e, replyTo: shopTo, subject: mail.subject, text: mail.text, html: mail.html });
    if (!sent) return NextResponse.json({ error: "The email didn't send. Please try again in a minute." }, { status: 502 });

    // A copy for the shop's records.
    if (shopTo) {
      await sendEmail({
        apiKey,
        from,
        to: shopTo,
        subject: `Tracking sent: ${order.r} (${tracking})`,
        text: `Sent to ${order.n} <${order.e}>.\n\n${mail.text}`,
      });
    }
    return NextResponse.json({ sent: true, to: order.e });
  } catch (e) {
    console.error(`[tracking] ${e instanceof Error ? e.message : e}`);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
