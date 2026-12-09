"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

import { christmasPhase, type ChristmasPhase } from "@/lib/christmas";

const subscribe = () => () => {};
const clientPhase = () => christmasPhase(Date.now());

/**
 * Christmas cut-off note where people decide to buy: next to Add to bag, in the cart and at checkout
 * (user, 9 December 2026: people still ordered and asked about Christmas delivery despite the banner).
 * Shows only after the cut-off and hides itself after Christmas Day, like the banner.
 * `built` is the phase when the page was rendered; pages rendered only in the browser can leave it out.
 */
export default function ChristmasNotice({
  built = "off",
  className = "",
}: {
  built?: ChristmasPhase;
  className?: string;
}) {
  const phase = useSyncExternalStore(subscribe, clientPhase, () => built);
  if (phase !== "too-late") return null;

  return (
    <p
      role="note"
      className={`border border-[#B42318]/30 bg-[#FEF3F2] text-[#B42318] text-sm px-3 py-2.5 rounded-sm ${className}`}
    >
      <strong className="font-bold">Orders placed now will not arrive by Christmas Day.</strong> The cut-off for
      Christmas delivery was Friday 4 December.{" "}
      <Link href="/shipping-returns" className="underline underline-offset-2 whitespace-nowrap">
        Delivery details
      </Link>
    </p>
  );
}
