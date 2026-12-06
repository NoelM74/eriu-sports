"use client";

import { useEffect, useState } from "react";
import { peekToken, type TrackingOrder } from "@/lib/tracking";

/**
 * Shop-only page, opened from the "Send tracking" link in an order email.
 * Paste the tracking number and send; the customer gets the tracking email.
 */
export default function SendTrackingPage() {
  const [token, setToken] = useState("");
  const [order, setOrder] = useState<TrackingOrder | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [tracking, setTracking] = useState("");
  const [link, setLink] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("t") || "";
    setToken(t);
    setOrder(t ? peekToken(t) : null);
    setLoaded(true);
  }, []);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setState("sending");
    const res = await fetch("/api/tracking/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, tracking, link }),
    }).catch(() => null);
    const data = res ? await res.json().catch(() => ({})) : {};
    if (res?.ok) {
      setState("sent");
    } else {
      setState("idle");
      setError(data.error || "Couldn't reach the site. Check your connection and try again.");
    }
  };

  if (!loaded) return <div className="min-h-[50vh]" />;

  if (!order) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center px-4 text-center">
        <p className="text-gray-600 max-w-md">Open this page from the &quot;Send tracking&quot; link in an order email.</p>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <h1 className="text-3xl font-extrabold text-[#0F2131] uppercase tracking-tight mb-6">Send tracking</h1>
      <div className="bg-gray-50 border border-gray-200 p-4 mb-6 text-sm leading-relaxed">
        <p>
          <strong>Order:</strong> {order.r}
        </p>
        <p>
          <strong>Customer:</strong> {order.n}
        </p>
        <p>
          <strong>Email:</strong> {order.e}
        </p>
        <p>
          <strong>Country:</strong> {order.c}
        </p>
      </div>

      {state === "sent" ? (
        <div className="bg-green-50 border border-green-200 text-green-800 p-4">
          <p className="font-bold mb-1">Sent.</p>
          <p>
            {order.n || "The customer"} has their tracking number ({tracking.trim().toUpperCase()}). A copy has gone to the shop inbox.
          </p>
          <button
            type="button"
            onClick={() => setState("idle")}
            className="mt-3 text-sm underline"
          >
            Send a corrected number
          </button>
        </div>
      ) : (
        <form onSubmit={send} className="space-y-5">
          <div>
            <label htmlFor="tracking" className="block text-sm font-medium text-[#0F2131] mb-1">
              Tracking number
            </label>
            <input
              id="tracking"
              value={tracking}
              onChange={(e) => setTracking(e.target.value)}
              required
              autoComplete="off"
              autoCapitalize="characters"
              className="w-full border border-gray-300 rounded-md px-4 py-3 text-lg font-mono"
              placeholder="e.g. YT2533421272061553"
            />
          </div>
          <div>
            <label htmlFor="link" className="block text-sm font-medium text-[#0F2131] mb-1">
              Courier tracking link <span className="text-gray-400">(optional)</span>
            </label>
            <input
              id="link"
              type="url"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-4 py-3"
              placeholder="Leave blank to use Yuntrack"
            />
          </div>
          {error && <p className="text-red-700 bg-red-50 border border-red-200 p-3 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={state === "sending"}
            className="w-full bg-[#0F2131] text-white py-4 uppercase font-bold tracking-widest hover:bg-[#0A7A44] transition-colors disabled:opacity-60"
          >
            {state === "sending" ? "Sending…" : `Email tracking to ${order.n.split(" ")[0] || "customer"}`}
          </button>
        </form>
      )}
    </div>
  );
}
