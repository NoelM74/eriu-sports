"use client";

import { useSyncExternalStore } from "react";

import { showHolidayDelivery } from "@/lib/christmas";

const subscribe = () => () => {};
const clientShow = () => showHolidayDelivery(Date.now());

const AN_POST = "https://www.anpost.com/Post-Parcels/Christmas/christmas-delivery-collection-dates";

/**
 * Delivery over Christmas and New Year, on Shipping & Returns and the FAQ. Removes itself from
 * 4 January 2027 (lib/christmas.ts). `built` is whether it showed when the page was rendered.
 */
export default function HolidayDeliveryNote({ built, className = "" }: { built: boolean; className?: string }) {
  const show = useSyncExternalStore(subscribe, clientShow, () => built);
  if (!show) return null;
  return (
    <section
      aria-labelledby="holiday-delivery"
      className={`border border-[#0A7A44]/30 bg-[#F0F8F3] p-5 sm:p-6 rounded-sm ${className}`}
    >
      <h2 id="holiday-delivery" className="text-lg font-bold text-[#0F2131] mb-2">
        Delivery over Christmas and New Year
      </h2>
      <div className="space-y-2 text-gray-700 leading-relaxed">
        <p>
          An Post makes no deliveries from 25 to 29 December or from 1 to 3 January. UK deliveries also stop over the
          bank holidays.
        </p>
        <p>
          Parcels already on the way wait over those days and arrive soon after, so allow a few extra days. Your
          tracking link may not update while they wait.
        </p>
        <p>We answer emails as usual, Monday to Saturday, 9am to 3pm Irish time.</p>
        <p className="text-sm text-gray-500">
          Dates from{" "}
          <a href={AN_POST} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
            An Post&apos;s Christmas delivery dates
          </a>
          , which may change.
        </p>
      </div>
    </section>
  );
}
