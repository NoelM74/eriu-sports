"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

import { christmasPhase, type ChristmasPhase } from "@/lib/christmas";

// Pages are cached, so the browser picks the message for today, not the build.
const subscribe = () => () => {};
const clientPhase = () => christmasPhase(Date.now());

/**
 * `built` is the phase when the page was rendered (the layout passes it in), so the first browser render
 * matches the cached HTML; React then switches to today's phase straight after.
 */
export default function ChristmasBanner({ built }: { built: ChristmasPhase }) {
  const current = useSyncExternalStore(subscribe, clientPhase, () => built);
  if (current === "off") return null;

  const late = current === "too-late";
  return (
    <div
      className={`${late ? "bg-[#B42318]" : "bg-[#0A7A44]"} text-white text-center text-xs sm:text-sm font-semibold py-2 px-3`}
    >
      {late ? (
        <>
          <span className="sm:hidden">Christmas cut-off was Fri 4 Dec. New orders may arrive after Christmas.</span>
          <span className="hidden sm:inline">
            The last day to order for Christmas delivery to Ireland and the UK was Friday 4 December. Orders placed now may
            arrive after Christmas.
          </span>
        </>
      ) : (
        <>
          <span className="sm:hidden">Order by Fri 4 Dec for Christmas delivery to Ireland &amp; UK.</span>
          <span className="hidden sm:inline">
            Christmas orders: order by Friday 4 December for delivery to Ireland and the UK before Christmas.
          </span>
        </>
      )}{" "}
      <Link href="/shipping-returns" className="underline underline-offset-2 whitespace-nowrap hover:text-white/80">
        Delivery details
      </Link>
    </div>
  );
}
