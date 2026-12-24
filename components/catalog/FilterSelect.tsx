"use client";

import type { Option } from "@/lib/product-filters";

interface Props {
  /** Shown when nothing is picked, and read out as the name of the menu. */
  label: string;
  /** Shorter label for the button on phones. */
  shortLabel?: string;
  /** First entry in the list, which clears the choice. */
  anyLabel: string;
  value: string;
  options: Omit<Option, "count">[] | Option[];
  onChange: (value: string) => void;
  className?: string;
}

/**
 * A small filter button that opens the device's own list. The real select sits invisibly on
 * top at 16px, so phones show their native picker and iPhones don't zoom the page.
 */
export default function FilterSelect({ label, shortLabel = label, anyLabel, value, options, onChange, className = "" }: Props) {
  const picked = options.find((o) => o.value === value);
  return (
    <div className={`relative min-w-0 ${className}`}>
      <select
        aria-label={label}
        value={picked ? value : ""}
        onChange={(e) => onChange(e.target.value)}
        className="peer absolute inset-0 z-10 w-full h-full opacity-0 cursor-pointer text-base text-[#0F2131]"
      >
        <option value="">{anyLabel}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value} disabled={"count" in o && o.count === 0 && o.value !== value}>
            {"count" in o ? `${o.label} (${o.count})` : o.label}
          </option>
        ))}
      </select>
      <div
        aria-hidden
        className={`h-11 px-2.5 sm:px-4 flex items-center justify-between gap-1 sm:gap-2 border text-[13px] sm:text-sm font-semibold peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#1A533E] ${
          picked ? "border-[#1A533E] bg-[#1A533E] text-white" : "border-gray-300 text-[#0F2131] peer-hover:border-[#1A533E]"
        }`}
      >
        <span className="truncate sm:hidden">{picked ? (picked.short ?? picked.label) : shortLabel}</span>
        <span className="truncate max-sm:hidden">{picked ? picked.label : label}</span>
        <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}
