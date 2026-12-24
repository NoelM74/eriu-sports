"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { useCurrency } from "@/lib/currency-context";
import StripePaymentForm from "@/components/checkout/StripePaymentForm";
import PayPalPaymentForm from "@/components/checkout/PayPalPaymentForm";
import { PAIR_PRICE } from "@/lib/offer";
import { calculateShipping } from "@/lib/shipping";
import { sizeLabel } from "@/lib/size-chart";
import { REGION_REQUIRED } from "@/lib/regions";
import { CARD_PAYMENTS_ENABLED } from "@/lib/payments";
import { CHECKOUT_REVIEW } from "@/lib/reviews";
import ReviewQuote from "@/components/reviews/ReviewQuote";
import ChristmasNotice from "@/components/ChristmasNotice";

interface FormFields {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  address2: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
}

interface FormErrors {
  email?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  address?: string;
  address2?: string;
  city?: string;
  region?: string;
  postalCode?: string;
  country?: string;
}

/** We deliver worldwide. Ireland and the UK come first; the rest are A–Z by name. */
const COUNTRY_CODES = "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" ");
const regionNames = new Intl.DisplayNames(["en"], { type: "region" });
const COUNTRIES: { code: string; name: string }[] = [
  { code: "IE", name: "Ireland" },
  { code: "GB", name: "United Kingdom" },
  ...COUNTRY_CODES.filter((c) => c !== "IE" && c !== "GB")
    .map((code) => ({ code, name: regionNames.of(code) ?? code }))
    .sort((a, b) => a.name.localeCompare(b.name)),
];

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function validateForm(fields: FormFields): FormErrors {
  const errors: FormErrors = {};
  if (!fields.email.trim()) {
    errors.email = "Email is required.";
  } else if (!validateEmail(fields.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!fields.firstName.trim()) errors.firstName = "First name is required.";
  if (!fields.lastName.trim()) errors.lastName = "Last name is required.";
  // Phone is optional: only check it if one was typed.
  const phoneDigits = fields.phone.replace(/[^\d]/g, "").length;
  if (phoneDigits > 0 && phoneDigits < 6) errors.phone = "That phone number looks too short.";
  if (!fields.address.trim()) errors.address = "Address is required.";
  if (REGION_REQUIRED.includes(fields.country) && !fields.region.trim()) {
    errors.region = "State, province or county is required for this country.";
  }
  if (!fields.city.trim()) errors.city = "City is required.";
  if (!fields.postalCode.trim()) errors.postalCode = "Postal code is required.";
  if (!fields.country.trim()) errors.country = "Country is required.";
  return errors;
}

export default function CheckoutPage() {
  const { items, cartSubtotal, cartDiscount, cartTotal, clearCart } = useCart();
  const { convertPrice, formatPrice } = useCurrency();

  const [isSuccess, setIsSuccess] = useState(false);
  const [orderRef, setOrderRef] = useState<string | null>(null);
  const [paymentPending, setPaymentPending] = useState(false);
  const [newsletter, setNewsletter] = useState(false);
  // PayPal is selected first (user, 12 December 2026): some card payments through
  // Stripe stall in the customer's browser, while PayPal (which also takes cards) works.
  const [paymentMethod, setPaymentMethod] = useState<"stripe" | "paypal">("paypal");
  const [formReady, setFormReady] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const [fields, setFields] = useState<FormFields>({
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    address2: "",
    city: "",
    region: "",
    postalCode: "",
    country: "IE",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  // Set while we check a payment the customer came back to us from (Revolut Pay, a bank app, 3D Secure).
  const [returnCheck, setReturnCheck] = useState<"checking" | string | null>(null);

  // Keep the newsletter choice across a redirect to a bank or wallet app.
  useEffect(() => {
    try {
      sessionStorage.setItem("eriu-newsletter", newsletter && validateEmail(fields.email) ? fields.email.trim() : "");
    } catch {
      /* private mode */
    }
  }, [newsletter, fields.email]);

  // Back from a payment that left the site (Revolut Pay, iDEAL, a bank check): Stripe adds
  // ?payment_intent=pi_…&redirect_status=… to /checkout. The form state is gone by now, so
  // confirm the order here; the server checks the payment with Stripe and sends the emails.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("payment_intent");
    if (!id) return;
    window.history.replaceState(null, "", "/checkout");
    if (params.get("redirect_status") === "failed") {
      setReturnCheck("Your payment didn't go through, so you haven't been charged. Please try again or choose another way to pay.");
      return;
    }
    setReturnCheck("checking");
    fetch("/api/stripe/confirm-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paymentIntentId: id }),
    })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "We couldn't confirm your payment. Please email us before trying again.");
        if (data.reference) setOrderRef(data.reference);
        setPaymentPending(data.status === "PENDING");
        let signup = "";
        try {
          signup = sessionStorage.getItem("eriu-newsletter") || "";
        } catch {
          /* private mode */
        }
        if (signup) {
          fetch("/api/subscribe", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: signup }),
          }).catch(() => {});
        }
        clearCart();
        setReturnCheck(null);
        setIsSuccess(true);
      })
      .catch((err: Error) => setReturnCheck(err.message));
  }, [clearCart]);

  if (returnCheck && !isSuccess) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        {returnCheck === "checking" ? (
          <p className="text-lg text-gray-600">Confirming your payment…</p>
        ) : (
          <>
            <p className="text-red-700 bg-red-50 border border-red-200 p-4 mb-6 max-w-md">{returnCheck}</p>
            <button
              type="button"
              onClick={() => setReturnCheck(null)}
              className="bg-[#0F2131] text-white px-8 py-4 uppercase font-bold tracking-widest hover:bg-[#0A7A44] transition-colors"
            >
              Back to checkout
            </button>
          </>
        )}
      </div>
    );
  }

  if (items.length === 0 && !isSuccess) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h1 className="text-3xl font-bold text-[#0F2131] mb-4 uppercase tracking-wider">
          Your Cart is Empty
        </h1>
        <p className="text-gray-500 mb-8 max-w-md text-center">
          Looks like you haven&apos;t added any shirts to your bag yet.
        </p>
        <Link
          href="/catalog"
          className="bg-[#0A7A44] text-white px-8 py-4 uppercase font-bold tracking-widest hover:bg-[#086035] transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  const handleSuccess = (reference?: string, status?: string) => {
    if (reference) setOrderRef(reference);
    setPaymentPending(status === "PENDING");
    // Ticked "Email me about new shirts": sign them up the same way as the homepage box.
    if (newsletter && validateEmail(fields.email)) {
      fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: fields.email.trim() }),
      }).catch(() => {});
    }
    clearCart();
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-16 bg-white">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-8">
          <svg className="w-10 h-10 text-[#0A7A44]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-4xl font-extrabold text-[#0F2131] mb-4 uppercase tracking-tight text-center">
          Order Confirmed!
        </h1>
        {orderRef && (
          <p className="text-sm font-mono uppercase tracking-widest text-[#0A7A44] mb-4">
            Order reference: <span className="font-bold">{orderRef}</span>
          </p>
        )}
        <p className="text-gray-600 mb-8 max-w-md text-center text-lg">
          Thanks for your order. Orders to Ireland and the UK usually arrive within 10–16 days. Busy times like Christmas can add a few days, and times to other countries vary. We&apos;ll email you a
          confirmation. Please keep your order reference handy.
        </p>
        {paymentPending && (
          <p className="text-amber-700 bg-amber-50 border border-amber-200 p-4 mb-8 max-w-md text-center text-sm">
            Your payment is still processing. We&apos;ll send your order as soon as it clears.
          </p>
        )}
        <Link
          href="/catalog"
          className="bg-[#0F2131] text-white px-8 py-4 uppercase font-bold tracking-widest hover:bg-[#0A7A44] transition-colors"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const shippingInfo = calculateShipping(cartTotal, undefined, items.length > 0 && items.every((i) => i.product.test));
  const shippingCost = shippingInfo.cost;
  const convertedSubtotal = convertPrice(cartSubtotal);
  // Taken from the converted totals, so the lines still add up in pounds and dollars.
  const convertedDiscount = convertedSubtotal - convertPrice(cartTotal);
  const convertedShipping = convertPrice(shippingCost);
  const convertedTotal = convertPrice(cartTotal + shippingCost);
  const orderTotal = Math.round((cartTotal + shippingCost) * 100) / 100;

  const handleField = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    // Clear the error for this field as the user types
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleContinueToPayment = () => {
    setFormSubmitted(true);
    const validationErrors = validateForm(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setFormReady(true);
  };

  const inputClass = (field: keyof FormErrors) =>
    `mt-1 block w-full rounded-md shadow-sm focus:ring-[#0A7A44] sm:text-sm py-3 px-4 bg-gray-50 border ${formSubmitted && errors[field]
      ? "border-red-400 focus:border-red-400 focus:ring-red-400"
      : "border-gray-300 focus:border-[#0A7A44]"
    }`;

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">

        {/* Checkout Header */}
        <div className="flex flex-col md:flex-row items-baseline justify-between mb-8 pb-6 border-b border-gray-200">
          <h1 className="text-3xl font-extrabold text-[#0F2131] uppercase tracking-tight">
            Checkout
          </h1>
          <p className="text-sm font-medium text-gray-500 mt-2 md:mt-0 items-center flex gap-1">
            <svg className="w-4 h-4 text-[#0A7A44]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Secure 256-bit SSL Encrypted Payment
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
          {/* Form Side */}
          <section className="lg:col-span-7 mb-10 lg:mb-0">
            <div className="space-y-8">

              {/* Contact Info */}
              <div className="bg-white p-6 sm:p-8 shadow-sm rounded-lg border border-gray-100">
                <h2 className="text-xl font-bold text-[#0F2131] uppercase tracking-wide mb-6">
                  Contact Information
                </h2>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                      Email address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={fields.email}
                      onChange={handleField}
                      disabled={formReady}
                      className={inputClass("email")}
                      placeholder="you@example.com"
                      autoComplete="email"
                    />
                    {formSubmitted && errors.email && (
                      <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                    )}
                  </div>
                  <div className="flex items-center">
                    <input
                      id="newsletter"
                      name="newsletter"
                      type="checkbox"
                      checked={newsletter}
                      onChange={(e) => setNewsletter(e.target.checked)}
                      className="h-4 w-4 rounded border-gray-300 text-[#0A7A44] focus:ring-[#0A7A44]"
                    />
                    <label htmlFor="newsletter" className="ml-2 block text-sm text-gray-600">
                      Email me about new shirts and offers
                    </label>
                  </div>
                </div>
              </div>

              {/* Shipping Info */}
              <div className="bg-white p-6 sm:p-8 shadow-sm rounded-lg border border-gray-100">
                <h2 className="text-xl font-bold text-[#0F2131] uppercase tracking-wide mb-6">
                  Shipping Address
                </h2>
                <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
                      First name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={fields.firstName}
                      onChange={handleField}
                      disabled={formReady}
                      className={inputClass("firstName")}
                      autoComplete="given-name"
                    />
                    {formSubmitted && errors.firstName && (
                      <p className="mt-1 text-xs text-red-500">{errors.firstName}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
                      Last name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={fields.lastName}
                      onChange={handleField}
                      disabled={formReady}
                      className={inputClass("lastName")}
                      autoComplete="family-name"
                    />
                    {formSubmitted && errors.lastName && (
                      <p className="mt-1 text-xs text-red-500">{errors.lastName}</p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                      Address
                    </label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={fields.address}
                      onChange={handleField}
                      disabled={formReady}
                      className={inputClass("address")}
                      autoComplete="street-address"
                    />
                    {formSubmitted && errors.address && (
                      <p className="mt-1 text-xs text-red-500">{errors.address}</p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="address2" className="block text-sm font-medium text-gray-700">
                      Apartment, unit, etc. <span className="text-gray-400 font-normal">(optional)</span>
                    </label>
                    <input
                      type="text"
                      id="address2"
                      name="address2"
                      value={fields.address2}
                      onChange={handleField}
                      disabled={formReady}
                      className={inputClass("address2")}
                      autoComplete="address-line2"
                    />
                    {formSubmitted && errors.address2 && (
                      <p className="mt-1 text-xs text-red-500">{errors.address2}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-gray-700">
                      City
                    </label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={fields.city}
                      onChange={handleField}
                      disabled={formReady}
                      className={inputClass("city")}
                      autoComplete="address-level2"
                    />
                    {formSubmitted && errors.city && (
                      <p className="mt-1 text-xs text-red-500">{errors.city}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700">
                      Postal code
                    </label>
                    <input
                      type="text"
                      id="postalCode"
                      name="postalCode"
                      value={fields.postalCode}
                      onChange={handleField}
                      disabled={formReady}
                      className={inputClass("postalCode")}
                      autoComplete="postal-code"
                    />
                    {formSubmitted && errors.postalCode && (
                      <p className="mt-1 text-xs text-red-500">{errors.postalCode}</p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="country" className="block text-sm font-medium text-gray-700">
                      Country
                    </label>
                    <select
                      id="country"
                      name="country"
                      value={fields.country}
                      onChange={handleField}
                      disabled={formReady}
                      className={inputClass("country")}
                      autoComplete="country"
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    {formSubmitted && errors.country && (
                      <p className="mt-1 text-xs text-red-500">{errors.country}</p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="region" className="block text-sm font-medium text-gray-700">
                      {REGION_REQUIRED.includes(fields.country) ? "State, province or county" : <>County or region <span className="text-gray-400 font-normal">(optional)</span></>}
                    </label>
                    <input
                      type="text"
                      id="region"
                      name="region"
                      value={fields.region}
                      onChange={handleField}
                      disabled={formReady}
                      className={inputClass("region")}
                      autoComplete="address-level1"
                    />
                    {formSubmitted && errors.region && (
                      <p className="mt-1 text-xs text-red-500">{errors.region}</p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                      Phone <span className="font-normal text-gray-500">(optional, helps the courier)</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={fields.phone}
                      onChange={handleField}
                      disabled={formReady}
                      className={inputClass("phone")}
                      autoComplete="tel"
                    />
                    {formSubmitted && errors.phone && (
                      <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
                    )}
                  </div>
                </div>

                {!formReady && <ChristmasNotice className="mt-8" />}

                {!formReady && (
                  <button
                    onClick={handleContinueToPayment}
                    className="mt-8 w-full bg-[#0F2131] text-white py-4 px-6 uppercase font-bold tracking-widest hover:bg-[#0A7A44] transition-colors"
                  >
                    Continue to Payment
                  </button>
                )}

                {formReady && (
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-sm text-[#0A7A44] font-medium flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      Details confirmed
                    </span>
                    <button
                      onClick={() => setFormReady(false)}
                      className="text-sm text-gray-500 underline hover:text-[#0F2131] transition-colors"
                    >
                      Edit
                    </button>
                  </div>
                )}
              </div>

              {/* Payment Details — only shown once form is complete */}
              {formReady && (
                <div className="bg-white p-6 sm:p-8 shadow-sm rounded-lg border border-gray-100">
                  <h2 className="text-xl font-bold text-[#0F2131] uppercase tracking-wide mb-6">
                    Payment Method
                  </h2>

                  <ChristmasNotice className="mb-6" />

                  {CARD_PAYMENTS_ENABLED && (
                  <div className="flex flex-col sm:flex-row gap-4 mb-8">
                    <label
                      className={`flex-1 border-2 p-4 flex items-center cursor-pointer rounded-md ${paymentMethod === "paypal"
                        ? "border-[#0A7A44] bg-[#0A7A44]/5"
                        : "border-gray-200"
                        }`}
                    >
                      <input
                        type="radio"
                        name="payment_method"
                        value="paypal"
                        checked={paymentMethod === "paypal"}
                        onChange={() => setPaymentMethod("paypal")}
                        className="h-4 w-4 text-[#0A7A44] focus:ring-[#0A7A44] border-gray-300"
                      />
                      <span className="ml-3 font-medium text-[#0F2131]">PayPal or card via PayPal</span>
                    </label>
                    <label
                      className={`flex-1 border-2 p-4 flex items-center cursor-pointer rounded-md ${paymentMethod === "stripe"
                        ? "border-[#0A7A44] bg-[#0A7A44]/5"
                        : "border-gray-200"
                        }`}
                    >
                      <input
                        type="radio"
                        name="payment_method"
                        value="stripe"
                        checked={paymentMethod === "stripe"}
                        onChange={() => setPaymentMethod("stripe")}
                        className="h-4 w-4 text-[#0A7A44] focus:ring-[#0A7A44] border-gray-300"
                      />
                      <span className="ml-3 font-medium text-[#0F2131]">
                        Credit / Debit Card
                      </span>
                    </label>
                  </div>
                  )}

                  <div className="mt-6 bg-gray-50 border border-gray-200 p-4">
                    <ReviewQuote review={CHECKOUT_REVIEW} linkProduct={false} />
                  </div>

                  <div className="mt-6">
                    {paymentMethod === "stripe" && (
                      <StripePaymentForm
                        debug={items.length > 0 && items.every((i) => i.product.test)}
                        amount={orderTotal}
                        lines={items.map((i) => ({ slug: i.product.slug, size: i.size, quantity: i.quantity }))}
                        onSuccess={handleSuccess}
                        customer={{
                          email: fields.email.trim(),
                          phone: fields.phone.trim(),
                          name: `${fields.firstName.trim()} ${fields.lastName.trim()}`.trim(),
                          address: {
                            line1: fields.address.trim(),
                            line2: fields.address2.trim(),
                            city: fields.city.trim(),
                            region: fields.region.trim(),
                            postal_code: fields.postalCode.trim(),
                            country: fields.country,
                          },
                        }}
                      />
                    )}
                    {paymentMethod === "paypal" && (
                      <PayPalPaymentForm
                        amount={orderTotal}
                        lines={items.map((i) => ({ slug: i.product.slug, size: i.size, quantity: i.quantity }))}
                        onSuccess={handleSuccess}
                        customer={{
                          email: fields.email.trim(),
                          phone: fields.phone.trim(),
                          name: `${fields.firstName.trim()} ${fields.lastName.trim()}`.trim(),
                          address: {
                            line1: fields.address.trim(),
                            line2: fields.address2.trim(),
                            city: fields.city.trim(),
                            region: fields.region.trim(),
                            postal_code: fields.postalCode.trim(),
                            country: fields.country,
                          },
                        }}
                      />
                    )}
                  </div>
                </div>
              )}

            </div>
          </section>

          {/* Order Summary Side */}
          <section className="lg:col-span-5 relative">
            <div className="bg-white p-6 sm:p-8 shadow-sm rounded-lg border border-gray-100 sticky top-28">
              <h2 className="text-xl font-bold text-[#0F2131] uppercase tracking-wide mb-6">
                Order Summary
              </h2>

              <ul className="divide-y divide-gray-200 border-b border-gray-200 mb-6">
                {items.map((item) => (
                  <li key={`${item.product.id}-${item.size}`} className="py-4 flex">
                    <div className="relative h-16 w-16 bg-gray-100 border border-gray-200 overflow-hidden flex-shrink-0">
                      {item.product.images[0] && (
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.title}
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="ml-4 min-w-0 flex-1 flex flex-col pt-1">
                      <div className="flex justify-between gap-3">
                        <span className="min-w-0 text-sm font-bold text-[#0F2131] truncate">
                          {item.product.title}
                        </span>
                        <span className="text-sm font-medium text-gray-900">
                          €{(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {sizeLabel(item.product, item.size)} • Qty: {item.quantity}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <dl className="space-y-4 text-sm text-gray-600">
                <div className="flex justify-between">
                  <dt>Subtotal</dt>
                  <dd className="font-medium text-gray-900">{formatPrice(convertedSubtotal)}</dd>
                </div>
                {cartDiscount > 0 && (
                  <div className="flex justify-between text-[#0A7A44]">
                    <dt>2 for {formatPrice(convertPrice(PAIR_PRICE)).replace(/\.00$/, "")} offer</dt>
                    <dd className="font-medium">−{formatPrice(convertedDiscount)}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt>Shipping</dt>
                  <dd className="font-medium text-gray-900">
                    {shippingCost === 0 ? (
                      <span className="text-[#0A7A44] font-bold uppercase tracking-wider text-xs">
                        Free
                      </span>
                    ) : (
                      formatPrice(convertedShipping)
                    )}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-gray-200 pt-4 text-[#0F2131]">
                  <dt className="text-base font-extrabold uppercase">Total</dt>
                  <dd className="text-xl font-extrabold">{formatPrice(convertedTotal)}</dd>
                </div>
              </dl>

              <div className="mt-8 flex items-center justify-center gap-2 text-xs text-gray-500 bg-gray-50 py-3 rounded">
                <svg className="w-4 h-4 text-[#1C7C83]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                100% Secure Checkout Guarantee
              </div>
            </div>
          </section>
        </div>

      </div>
    </div>
  );
}
