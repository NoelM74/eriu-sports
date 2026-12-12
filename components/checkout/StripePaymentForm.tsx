"use client";

import { useEffect, useRef, useState } from "react";
import { loadStripe, type PaymentIntentResult } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";

const stripePromise = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
  : null;

type OnSuccess = (reference?: string, status?: string) => void;

/**
 * Confirms a card payment with the server, which checks it with Stripe and sends
 * the order emails. Returns the order reference and payment status.
 */
async function confirmOrder(paymentIntentId: string): Promise<{ reference?: string; status?: string }> {
  const res = await fetch("/api/stripe/confirm-order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ paymentIntentId }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "We couldn't confirm your payment. Please email us.");
  return data;
}

function CheckoutForm({
  amount,
  onSuccess,
  debug,
  paymentIntentId,
}: {
  amount: number;
  onSuccess: OnSuccess;
  debug?: boolean;
  paymentIntentId: string;
}) {
  const stripe = useStripe();
  const elements = useElements();

  const [message, setMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // A step log of the card payment. If a payment stalls, it is sent to the shop
  // (no card details), and with the hidden test product it is shown on the page.
  const logRef = useRef<string[]>([]);
  const reported = useRef(false);
  const [log, setLog] = useState<string[]>([]);
  const note = (text: string) => {
    const line = `${(performance.now() / 1000).toFixed(1)}s ${text}`;
    const last = logRef.current[logRef.current.length - 1];
    if (last && last.slice(last.indexOf(" ") + 1) === text) return;
    logRef.current = [...logRef.current.slice(-59), line];
    if (debug) setLog(logRef.current);
  };
  const report = (reason: string) => {
    if (reported.current) return;
    reported.current = true;
    fetch("/api/stripe/client-log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paymentIntentId, reason, log: logRef.current }),
      keepalive: true,
    }).catch(() => {});
  };
  useEffect(() => {
    const onError = (e: ErrorEvent) => note(`page error: ${e.message} (${e.filename?.split("/").pop() ?? ""})`);
    const onRejection = (e: PromiseRejectionEvent) => note(`unhandled: ${String(e.reason?.message ?? e.reason).slice(0, 200)}`);
    const onCsp = (e: SecurityPolicyViolationEvent) => note(`blocked by policy: ${e.violatedDirective} ${e.blockedURI}`);
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    document.addEventListener("securitypolicyviolation", onCsp);
    note(`browser: ${navigator.userAgent.slice(0, 160)}`);
    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
      document.removeEventListener("securitypolicyviolation", onCsp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) {
      note("Pay pressed before Stripe was ready");
      return;
    }

    setIsLoading(true);
    setMessage(null);
    note("Pay pressed, sending to Stripe");
    const timers = [10, 30, 60].map((sec) => setTimeout(() => note(`still waiting for Stripe after ${sec}s`), sec * 1000));
    // Tell the shop if a payment is still stuck after 30 seconds.
    timers.push(setTimeout(() => report("no answer from Stripe after 30 seconds"), 31000));
    // If Stripe hasn't answered after 45 seconds, stop the spinner so the customer
    // isn't stuck. We keep waiting in the background: a late answer still completes the order.
    timers.push(
      setTimeout(() => {
        setIsLoading(false);
        setMessage(
          "This is taking longer than usual. If your bank asked you to approve the payment, please finish that step. Otherwise press Pay again, or choose PayPal above."
        );
      }, 45000)
    );

    let result: PaymentIntentResult;
    try {
      result = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: window.location.origin + "/checkout",
        },
        redirect: "if_required",
      });
    } catch (err) {
      // Stripe.js threw instead of answering: never leave the button spinning.
      timers.forEach(clearTimeout);
      note(`Stripe threw: ${err instanceof Error ? `${err.name} ${err.message}` : String(err)}`.slice(0, 280));
      report("Stripe.js threw an error");
      setMessage("Card payment couldn't start. Please try again, or choose PayPal above.");
      setIsLoading(false);
      return;
    }
    const { error, paymentIntent } = result;

    timers.forEach(clearTimeout);
    note(error ? `Stripe answered: error ${error.type} ${error.code ?? ""} ${error.message ?? ""}` : `Stripe answered: ${paymentIntent?.status}`);
    if (error && error.type !== "card_error" && error.type !== "validation_error") report(`Stripe error ${error.type}`);

    if (error) {
      if (error.type === "card_error" || error.type === "validation_error") {
        setMessage(error.message || "An error occurred.");
      } else {
        setMessage("An unexpected error occurred. Please try again, or choose PayPal above.");
      }
    } else if (paymentIntent) {
      try {
        const r = await confirmOrder(paymentIntent.id);
        onSuccess(r.reference, r.status);
      } catch (err) {
        setMessage(err instanceof Error ? err.message : "We couldn't confirm your payment. Please email us.");
      }
    }

    setIsLoading(false);
  };

  return (
    <form id="payment-form" onSubmit={handleSubmit}>
      <PaymentElement
        id="payment-element"
        options={{ layout: "tabs" }}
        onReady={() => note("card form ready")}
        onLoadError={(e) => {
          note(`card form failed to load: ${e.error?.message ?? ""}`);
          report("card form failed to load");
        }}
        onChange={(e) => note(`form: ${e.value?.type ?? ""} complete=${e.complete}`)}
      />
      <button
        disabled={isLoading || !stripe || !elements}
        id="submit"
        className="mt-6 w-full bg-[#0F2131] border border-transparent rounded-none shadow-lg shadow-[#0F2131]/20 py-5 px-4 text-base font-extrabold uppercase tracking-[0.2em] text-white hover:bg-[#0A7A44] hover:-translate-y-1 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0A7A44] disabled:opacity-70 disabled:hover:translate-y-0"
      >
        <span id="button-text">
          {isLoading ? (
            <div className="flex justify-center items-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            </div>
          ) : (
            `Pay €${amount.toFixed(2)}`
          )}
        </span>
      </button>
      {message && (
        <div id="payment-message" className="mt-4 text-red-500 font-medium text-sm text-center">
          {message}
        </div>
      )}
      {debug && (
        <div id="payment-debug" className="mt-6 p-3 bg-gray-100 border border-gray-300 text-xs font-mono text-gray-700 break-words">
          <p className="font-bold mb-1">Test diagnostics (only shown for the €1 test product)</p>
          {log.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      )}
    </form>
  );
}

export interface StripeCustomerDetails {
  email: string;
  phone: string;
  name: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    region: string;
    postal_code: string;
    country: string;
  };
}

export default function StripePaymentForm({
  amount,
  lines,
  onSuccess,
  customer,
  debug,
}: {
  /** The total shown on the page. The server checks it matches its own price. */
  amount: number;
  /** What's in the bag. The server prices it from the catalogue. */
  lines: { slug: string; size: string; quantity: number }[];
  onSuccess: OnSuccess;
  customer: StripeCustomerDetails;
  /** Show the diagnostics box (only for the hidden test product). */
  debug?: boolean;
}) {
  const [clientSecret, setClientSecret] = useState("");
  const [fetchError, setFetchError] = useState<string | null>(null);

  // Serialise so the intent is recreated if the customer edits their details.
  const customerKey = JSON.stringify({ customer, lines });

  useEffect(() => {
    setFetchError(null);
    setClientSecret("");

    fetch("/api/stripe/create-payment-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lines, expectedTotal: amount, ...customer }),
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Failed to initialise payment.");
        }
        if (!data.clientSecret) {
          throw new Error("No client secret returned.");
        }
        setClientSecret(data.clientSecret);
      })
      .catch((err: Error) => {
        setFetchError(err.message || "Could not load payment form. Please try again.");
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [amount, customerKey]);

  const appearance = {
    theme: "stripe" as const,
    variables: {
      colorPrimary: "#0A7A44",
      colorBackground: "#ffffff",
      colorText: "#0F2131",
      colorDanger: "#df1b41",
      fontFamily: "system-ui, sans-serif",
      spacingUnit: "4px",
      borderRadius: "4px",
    },
  };

  if (fetchError) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded text-red-600 text-sm text-center">
        {fetchError}
      </div>
    );
  }

  return (
    <div className="StripePayment w-full">
      {clientSecret ? (
        <Elements options={{ clientSecret, appearance }} stripe={stripePromise}>
          <CheckoutForm amount={amount} onSuccess={onSuccess} debug={debug} paymentIntentId={clientSecret.split("_secret_")[0]} />
        </Elements>
      ) : (
        <div className="flex justify-center p-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0A7A44]"></div>
        </div>
      )}
    </div>
  );
}
