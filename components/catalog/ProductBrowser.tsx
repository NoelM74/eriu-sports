"use client";

import { useEffect, useMemo, useState } from "react";
import { featuredOrder } from "@/lib/featured";
import { applyFilters, applySort, isKids, NO_CHOICES, optionsFor, type Choices, type SortKey } from "@/lib/product-filters";
import type { Product } from "@/lib/products";
import { isClientReady, markClientReady } from "@/lib/session-order";
import ClubPicker from "./ClubPicker";
import FilterSelect from "./FilterSelect";
import ProductCard from "./ProductCard";

const PAGE = 24;
/** Below this many products, filters are more clutter than help. */
const MIN_TO_FILTER = 9;
const SORTS: { value: SortKey; label: string; short: string }[] = [
  { value: "newest", label: "Latest added", short: "Latest" },
  { value: "price-low", label: "Price: low to high", short: "Price ↑" },
  { value: "price-high", label: "Price: high to low", short: "Price ↓" },
];

interface Section {
  id: string;
  label: string;
  heading?: string;
  slugs: string[];
}

interface Props {
  /** Cards, newest first. */
  products: Product[];
  noun?: string;
  /** Headed groups, shown until someone sorts the list. */
  sections?: Section[];
  /** Show this many in each section at first. Leave out to show everything. */
  sectionLimit?: number;
  /** Show each section in the order of its slugs, with nothing held back, instead of best sellers first. */
  keepOrder?: boolean;
  /** Clubs to filter by on this page. */
  clubs?: { name: string; slug: string; count: number }[];
  /** Collections to filter by on this page. */
  ranges?: { slug: string; label: string; count: number }[];
  hideDecade?: boolean;
  /** Leave out the line saying what kind of item it is, on pages with only one kind. */
  hideKind?: boolean;
}

interface View extends Choices {
  /** How many are showing in a plain list. */
  show: number;
  /** Sections opened in full. */
  open: string[];
}

const EMPTY: View = { ...NO_CHOICES, show: PAGE, open: [] };

/**
 * A product list with filters, sorting and a "Show more" button. Choices live in the address
 * (?size=xl&sort=newest), so the back button and a shared link open the same list.
 */
export default function ProductBrowser({
  products, noun = "item", sections, sectionLimit, keepOrder, clubs, ranges, hideDecade, hideKind,
}: Props) {
  const read = (): View => {
    const q = new URLSearchParams(window.location.search);
    const sort = SORTS.find((s) => s.value === q.get("sort"))?.value ?? "";
    const has = (list: { slug: string }[] | undefined, v: string | null) => (v && list?.some((x) => x.slug === v) ? v : "");
    const known = (facet: "size" | "decade" | "print") => {
      const v = q.get(facet) ?? "";
      return optionsFor(products, NO_CHOICES, facet).some((o) => o.value === v) ? v : "";
    };
    return {
      size: known("size"),
      decade: hideDecade ? "" : known("decade"),
      print: known("print"),
      sort,
      club: has(clubs, q.get("club")),
      range: has(ranges, q.get("range")),
      show: Math.max(PAGE, Number(q.get("show")) || 0),
      open: (q.get("open") ?? "").split(",").filter(Boolean),
    };
  };
  const [view, setView] = useState<View>(() => (isClientReady() ? read() : EMPTY));

  useEffect(() => {
    markClientReady();
    setView(read());
    // Read the address once when the page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function update(change: Partial<View>) {
    // A new filter or order starts from the top of the list again.
    const next: View = "show" in change || "open" in change ? { ...view, ...change } : { ...view, show: PAGE, open: [], ...change };
    setView(next);
    const url = new URL(window.location.href);
    const set = (key: string, value: string) => (value ? url.searchParams.set(key, value) : url.searchParams.delete(key));
    for (const key of ["size", "decade", "print", "sort"] as const) set(key, next[key]);
    if (clubs) set("club", next.club);
    if (ranges) set("range", next.range);
    set("show", next.show > PAGE ? String(next.show) : "");
    set("open", next.open.join(","));
    url.hash = "";
    window.history.replaceState(window.history.state, "", url.toString());
  }

  const featured = useMemo(() => (keepOrder ? products : featuredOrder(products)), [products, keepOrder]);
  const list = applyFilters(applySort(featured, products, view.sort), view);
  const picked = Boolean(view.size || view.decade || view.print || view.club || view.range);

  const size = optionsFor(products, view, "size");
  const decade = hideDecade ? [] : optionsFor(products, view, "decade");
  const print = optionsFor(products, view, "print");
  const onlyKids = products.every(isKids);
  const showFilters = products.length >= MIN_TO_FILTER;

  const groups = sections && !view.sort
    ? sections
        .map((s) => ({
          ...s,
          items: keepOrder
            ? s.slugs.flatMap((slug) => list.find((p) => p.slug === slug) ?? [])
            : list.filter((p) => s.slugs.includes(p.slug)),
        }))
        .filter((s) => s.items.length > 0)
    : null;

  const grid = (items: Product[], first: boolean) => (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {items.map((p, i) => (
        <ProductCard key={p.id} product={p} priority={first && i < 4} hideKind={hideKind} />
      ))}
    </div>
  );
  const more = (text: string, onClick: () => void, note?: string) => (
    <div className="mt-8 text-center">
      {note && <p className="text-sm text-gray-600 mb-3">{note}</p>}
      <button
        type="button"
        onClick={onClick}
        className="min-h-12 px-8 py-3 bg-[#1A533E] text-white text-sm font-semibold uppercase tracking-wider hover:bg-[#133d2d] transition-colors"
      >
        {text}
      </button>
    </div>
  );

  return (
    <>
      {ranges && (
        <div role="group" aria-label="Choose a range" className="mb-3 flex gap-2 -mx-4 px-4 overflow-x-auto sm:mx-0 sm:px-0 sm:flex-wrap">
          {[{ slug: "", label: "All", count: products.length }, ...ranges].map((r) => (
            <button
              key={r.slug}
              type="button"
              aria-pressed={view.range === r.slug}
              onClick={() => update({ range: r.slug })}
              className={`shrink-0 whitespace-nowrap border px-4 py-2.5 text-sm font-semibold transition-colors ${
                view.range === r.slug
                  ? "border-[#1A533E] bg-[#1A533E] text-white"
                  : "border-gray-200 text-[#0F2131] hover:border-[#1A533E] hover:text-[#1A533E]"
              }`}
            >
              {r.label} <span className={`font-normal ${view.range === r.slug ? "text-white/80" : "text-gray-500"}`}>({r.count})</span>
            </button>
          ))}
        </div>
      )}
      {clubs && clubs.length > 1 && (
        <div className="max-sm:hidden">
          <ClubPicker clubs={clubs} label="Shop by club" selected={view.club} onSelect={(club) => update({ club })} />
        </div>
      )}
      {showFilters && (
        <div role="group" aria-label="Filter and sort" className="grid grid-flow-col auto-cols-fr gap-2 sm:flex sm:flex-wrap">
          {clubs && clubs.length > 1 && (
            <FilterSelect
              className="sm:hidden"
              label="Club"
              anyLabel="All clubs"
              value={view.club}
              options={clubs.map((c) => ({ value: c.slug, label: c.name, count: c.count }))}
              onChange={(club) => update({ club })}
            />
          )}
          {size.length > 1 && (
            <FilterSelect
              label={onlyKids ? "Age" : "Size"}
              anyLabel={onlyKids ? "All ages" : "All sizes"}
              value={view.size}
              options={size}
              onChange={(v) => update({ size: v })}
            />
          )}
          {decade.length > 1 && (
            <FilterSelect label="Decade" shortLabel="Year" anyLabel="All decades" value={view.decade} options={decade} onChange={(v) => update({ decade: v })} />
          )}
          {print.length > 1 && (
            <FilterSelect label="Print" anyLabel="Plain and printed" value={view.print} options={print} onChange={(v) => update({ print: v })} />
          )}
          <FilterSelect
            className="sm:ml-auto"
            label="Sort"
            anyLabel={keepOrder ? "By decade" : "Featured"}
            value={view.sort}
            options={SORTS}
            onChange={(v) => update({ sort: v as SortKey })}
          />
        </div>
      )}

      <div className="my-3 flex min-h-6 items-center gap-4 text-sm text-gray-600">
        <p aria-live="polite">
          {list.length} {list.length === 1 ? noun : `${noun}s`}
        </p>
        {picked && list.length > 0 && (
          <button type="button" onClick={() => update({ ...NO_CHOICES, sort: view.sort })} className="py-1 text-[#1C7C83] underline underline-offset-4">
            Clear filters
          </button>
        )}
      </div>

      {list.length === 0 && products.length > 0 && (
        <div className="border border-dashed border-gray-300 p-8 text-center text-gray-600">
          <p>Nothing matches all of those filters.</p>
          {more("Clear filters", () => update({ ...NO_CHOICES, sort: view.sort }))}
        </div>
      )}

      {groups ? (
        <>
          {groups.length > 1 && (
            <nav aria-label="Sections" className="flex gap-2 mb-5 md:mb-8 -mx-4 px-4 overflow-x-auto sm:mx-0 sm:px-0 sm:flex-wrap">
              {groups.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="shrink-0 whitespace-nowrap px-4 py-2.5 text-sm font-semibold border border-gray-200 text-[#0F2131] hover:border-[#1A533E] hover:text-[#1A533E] transition-colors"
                >
                  {s.label} <span className="text-gray-500 font-normal">({s.items.length})</span>
                </a>
              ))}
            </nav>
          )}
          {groups.map((s, i) => {
            const all = !sectionLimit || view.open.includes(s.id) || s.items.length <= sectionLimit;
            return (
              <section key={s.id} id={s.id} aria-label={s.heading ?? s.label} className="mb-12 last:mb-0 scroll-mt-28">
                {(groups.length > 1 || s.heading) && s.label && (
                  <h2 className="text-xl md:text-3xl font-bold uppercase tracking-tight text-[#0F2131] mb-4 md:mb-6">{s.heading ?? s.label}</h2>
                )}
                {grid(all ? s.items : s.items.slice(0, sectionLimit), i === 0)}
                {!all && more(`Show all ${s.items.length}`, () => update({ open: [...view.open, s.id] }), `Showing ${sectionLimit} of ${s.items.length} ${s.label}`)}
              </section>
            );
          })}
        </>
      ) : (
        <>
          {grid(keepOrder ? list : list.slice(0, view.show), true)}
          {!keepOrder && list.length > view.show &&
            more("Show more", () => update({ show: view.show + PAGE }), `Showing ${view.show} of ${list.length}`)}
        </>
      )}
    </>
  );
}
