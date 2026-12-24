"use client";

import { useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/products";
import { isClientReady, markClientReady } from "@/lib/session-order";
import ShuffledGrid from "./ShuffledGrid";

interface Props {
  items: Product[];
  ranges: { slug: string; label: string; count: number }[];
}

/** Everything in the 2 for €50 offer, with a button for each range. The choice lives in the address (?range=). */
export default function OfferBrowser({ items, ranges }: Props) {
  const read = () => {
    const r = new URLSearchParams(window.location.search).get("range") ?? "";
    return ranges.some((x) => x.slug === r) ? r : "";
  };
  const [range, setRangeState] = useState(() => (isClientReady() ? read() : ""));

  useEffect(() => {
    markClientReady();
    const r = read();
    if (r) setRangeState(r);
    // Read the address once when the page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setRange = (r: string) => {
    setRangeState(r);
    const url = new URL(window.location.href);
    if (r) url.searchParams.set("range", r);
    else url.searchParams.delete("range");
    window.history.replaceState(window.history.state, "", url.toString());
  };

  const shown = useMemo(() => (range ? items.filter((p) => p.collectionSlug === range) : items), [items, range]);

  return (
    <>
      <div role="group" aria-label="Choose a range" className="flex gap-2 -mx-4 px-4 overflow-x-auto sm:mx-0 sm:px-0 sm:flex-wrap">
        {[{ slug: "", label: "All", count: items.length }, ...ranges].map((r) => (
          <button
            key={r.slug}
            type="button"
            aria-pressed={range === r.slug}
            onClick={() => setRange(r.slug)}
            className={`shrink-0 whitespace-nowrap border px-4 py-2.5 text-sm font-semibold transition-colors ${
              range === r.slug
                ? "border-[#1A533E] bg-[#1A533E] text-white"
                : "border-gray-200 text-[#0F2131] hover:border-[#1A533E] hover:text-[#1A533E]"
            }`}
          >
            {r.label} <span className={`font-normal ${range === r.slug ? "text-white/80" : "text-gray-500"}`}>({r.count})</span>
          </button>
        ))}
      </div>
      <p className="my-4 text-sm text-gray-500" aria-live="polite">
        {shown.length} items
      </p>
      <ShuffledGrid key={range} products={shown} priorityCount={4} pageSize={24} />
    </>
  );
}
