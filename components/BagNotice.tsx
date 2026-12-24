"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/lib/cart-context";
import { useCurrency } from "@/lib/currency-context";
import { inOffer, PAIR_PRICE } from "@/lib/offer";
import { sizeLabel } from "@/lib/size-chart";

/** Says what just went in the bag, wherever it was added from. */
export default function BagNotice() {
  const { lastAdded, dismissAdded, oneFromPair } = useCart();
  const { convertPrice, formatPrice } = useCurrency();
  const offer = `2 for ${formatPrice(convertPrice(PAIR_PRICE)).replace(/\.00$/, "")}`;

  useEffect(() => {
    if (!lastAdded) return;
    const t = setTimeout(dismissAdded, 6000);
    return () => clearTimeout(t);
  }, [lastAdded, dismissAdded]);

  return (
    <div role="status" className="fixed top-28 inset-x-4 sm:left-auto sm:right-4 sm:w-96 z-50 pointer-events-none">
      {lastAdded && (
        <div className="pointer-events-auto bg-white border border-gray-200 border-l-4 border-l-[#0A7A44] shadow-xl p-4 text-sm text-[#0F2131]">
          <div className="flex items-start justify-between gap-3">
            <p className="font-bold">Added to your bag</p>
            <button type="button" onClick={dismissAdded} aria-label="Close" className="-m-3 p-3 text-gray-500 hover:text-[#0F2131]">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden>
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <p className="mt-1">
            {lastAdded.product.title}, {sizeLabel(lastAdded.product, lastAdded.size).replace(/^[AS]/, (c) => c.toLowerCase())}
          </p>
          {inOffer(lastAdded.product.price) && (
            <p className="mt-1 text-[#0A7A44] font-semibold">
              {oneFromPair ? (
                <Link href="/offers/2-for-50" onClick={dismissAdded} className="underline underline-offset-4">Add one more and get {offer}</Link>
              ) : (
                `${offer} applied`
              )}
            </p>
          )}
          <Link href="/cart" onClick={dismissAdded} className="mt-3 inline-flex min-h-11 items-center bg-[#1A533E] px-5 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#133d2d]">
            View bag
          </Link>
        </div>
      )}
    </div>
  );
}
