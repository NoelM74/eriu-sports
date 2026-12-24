"use client";

import Link from "next/link";
import { useCurrency } from "@/lib/currency-context";
import { inOffer, PAIR_PRICE } from "@/lib/offer";

/** "2 for €50" next to the price of anything in the offer. Shows nothing on other products. */
export default function OfferNote({ price, long = false }: { price: number; long?: boolean }) {
  const { convertPrice, formatPrice } = useCurrency();
  if (!inOffer(price)) return null;
  const pair = formatPrice(convertPrice(PAIR_PRICE)).replace(/\.00$/, "");
  if (!long) return <span className="text-xs font-semibold text-[#0A7A44] whitespace-nowrap">2 for {pair}</span>;
  return (
    <p className="mt-3 border border-[#0A7A44]/30 bg-[#0A7A44]/5 px-3 py-2 text-sm text-gray-800">
      <strong className="text-[#0A7A44]">Any 2 for {pair}, with free delivery.</strong> Mix and match plain football
      shirts, GAA training vests and AFL jerseys. The saving comes off in your bag.{" "}
      <Link href="/offers/2-for-50" className="text-[#1C7C83] underline underline-offset-4">See them all</Link>
    </p>
  );
}
