"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

/**
 * Last day for Christmas orders (user, 1 December 2026): Friday 4 December.
 * The banner shows until midnight at the end of that day, Irish time (Ireland is on UTC in winter),
 * then hides itself. Pages are cached, so the check runs in the browser, not at build time.
 */
const DEADLINE = Date.parse("2026-12-05T00:00:00Z");

const subscribe = () => () => {};
const isOpen = () => Date.now() < DEADLINE;
// The build runs before the deadline, so the cached HTML includes the banner; the browser hides it afterwards.
const isOpenOnServer = () => true;

export default function ChristmasBanner() {
  const open = useSyncExternalStore(subscribe, isOpen, isOpenOnServer);
  if (!open) return null;
  return (
    <div className="bg-[#0A7A44] text-white text-center text-xs sm:text-sm font-semibold py-2 px-3">
      <span className="sm:hidden">Order by Fri 4 Dec for Christmas delivery to Ireland &amp; UK.</span>
      <span className="hidden sm:inline">
        Christmas orders: order by Friday 4 December for delivery to Ireland and the UK before Christmas.
      </span>{" "}
      <Link href="/shipping-returns" className="underline underline-offset-2 whitespace-nowrap hover:text-white/80">
        Delivery details
      </Link>
    </div>
  );
}
