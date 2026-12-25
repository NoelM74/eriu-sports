"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useCart } from "@/lib/cart-context";
import CurrencySelector from "./CurrencySelector";

const OFFER = "/offers/2-for-50";

interface MenuItem {
  label: string;
  href: string;
  /** Hidden on small laptops, where the bar is tight. It's still in the drop-downs and the phone menu. */
  wideOnly?: boolean;
  children?: { label: string; href: string }[];
}

const MENU: MenuItem[] = [
  { label: "Shop All", href: "/catalog", wideOnly: true },
  {
    label: "Football Shirts",
    href: "/catalog?category=football",
    children: [
      { label: "Retro Ireland Jerseys", href: "/collections/ireland-classics" },
      { label: "Premier League Classics", href: "/collections/premier-league-classics" },
      { label: "European & World Classics", href: "/collections/european-world-classics" },
      { label: "Retro International Shirts", href: "/collections/retro-international-shirts" },
      { label: "Shop by Club", href: "/clubs" },
      { label: "All Football Shirts", href: "/catalog?category=football" },
    ],
  },
  { label: "Kids Kits", href: "/collections/kids-football-kits" },
  {
    label: "GAA",
    href: "/catalog?category=gaa",
    children: [
      { label: "GAA County Jerseys", href: "/collections/gaa-jerseys" },
      { label: "GAA Training Vests", href: "/collections/gaa-training-vests" },
      { label: "Shop by County", href: "/clubs#gaa" },
      { label: "All GAA", href: "/catalog?category=gaa" },
    ],
  },
  { label: "AFL", href: "/collections/afl-jerseys" },
  {
    label: "Players",
    href: "/players",
    children: [
      { label: "Paul McGrath", href: "/players/paul-mcgrath" },
      { label: "Roy Keane", href: "/players/roy-keane" },
      { label: "Ronaldo (R9)", href: "/players/ronaldo-nazario" },
      { label: "Ronaldinho", href: "/players/ronaldinho" },
      { label: "Thierry Henry", href: "/players/thierry-henry" },
      { label: "Roberto Baggio", href: "/players/roberto-baggio" },
      { label: "Dennis Bergkamp", href: "/players/dennis-bergkamp" },
      { label: "All Players", href: "/players" },
    ],
  },
  { label: "2 for €50", href: OFFER },
  { label: "Stories", href: "/blog" },
];

/** Underline for the part of the shop you're in. */
const HERE = "underline underline-offset-8 decoration-2 decoration-[#1A533E]";

/** Header icons: a 44px tap area. */
const ICON = "w-10 h-11 sm:w-11 flex items-center justify-center text-[#0F2131]";

const Chevron = ({ className }: { className: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
  </svg>
);

export default function Navbar() {
  const { cartCount } = useCart();
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  /** Which group is open in the phone menu. */
  const [group, setGroup] = useState("Football Shirts");
  const searchInput = useRef<HTMLInputElement>(null);
  const close = () => {
    setMenuOpen(false);
    setSearchOpen(false);
  };

  function toggleSearch() {
    // Show the box straight away, so phones open the keyboard on the same tap.
    flushSync(() => {
      setMenuOpen(false);
      setSearchOpen(!searchOpen);
    });
    if (!searchOpen) searchInput.current?.focus();
  }

  function search(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = searchInput.current?.value.trim();
    if (!q) return;
    searchInput.current?.blur();
    close();
    router.push(`/catalog?q=${encodeURIComponent(q)}`);
  }

  // Links with a query (e.g. ?category=) are left out: the pathname alone can't tell them apart.
  const isHere = (href: string) => href === pathname;
  const isInside = (item: MenuItem) => isHere(item.href) || Boolean(item.children?.some((c) => isHere(c.href)));

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#0F2131]/10 shadow-sm">
      <div className="bg-[#0F2131] text-white text-center text-[11px] py-2 px-2 tracking-[0.12em] sm:tracking-[0.18em] uppercase font-bold">
        <Link href={OFFER} onClick={close} className="whitespace-nowrap underline underline-offset-2 decoration-white/40 hover:decoration-white">Mix &amp; match 2 for €50</Link>{" "}
        <span className="text-white/50 px-1">·</span> <span className="whitespace-nowrap">Free delivery over €49</span>
        <span className="hidden sm:inline"><span className="text-white/50 px-1">·</span> 10–16 days to Ireland &amp; UK</span>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-2 h-16 md:h-20" aria-label="Main">
        <Link href="/" className="flex items-center gap-1 shrink-0" aria-label="Ériu Sports home" onClick={close}>
          {/* eslint-disable-next-line @next/next/no-img-element -- a 5 KB SVG needs no image optimiser */}
          <img src="/logo.svg" alt="Ériu Sports" width={669} height={98} className="h-[18px] min-[360px]:h-[22px] sm:h-6 md:h-[29px] w-auto" />
        </Link>

        <ul className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] xl:text-sm font-medium text-[#0F2131] uppercase tracking-wide">
          {MENU.map((item) =>
            item.children ? (
              <li key={item.label} className="relative group py-6">
                <Link href={item.href} className={`hover:text-[#1C7C83] transition-colors flex items-center gap-1 whitespace-nowrap ${isInside(item) ? HERE : ""}`}>
                  {item.label}
                  <Chevron className="w-3 h-3 text-[#0F2131]/50 group-hover:text-[#1C7C83]" />
                </Link>
                <ul className="absolute top-full left-0 w-64 bg-white border border-[#0F2131]/10 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 z-50 normal-case tracking-normal">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link href={child.href} aria-current={isHere(child.href) ? "page" : undefined} className="block aria-[current]:font-bold px-5 py-3.5 border-b border-gray-50 last:border-b-0 hover:bg-[#F8F9FA] hover:text-[#1C7C83] transition-colors">
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={item.label} className={item.wideOnly ? "hidden xl:block" : undefined}>
                <Link
                  href={item.href}
                  aria-current={isHere(item.href) ? "page" : undefined}
                  className={`hover:text-[#1C7C83] transition-colors whitespace-nowrap ${item.href === OFFER ? "text-[#0A7A44] font-bold" : ""} ${isHere(item.href) ? HERE : ""}`}
                >
                  {item.label}
                </Link>
              </li>
            )
          )}
        </ul>

        <div className="flex items-center md:gap-1 shrink-0 -mr-2.5">
          <CurrencySelector />
          <button type="button" onClick={toggleSearch} className={`${ICON} hover:text-[#1C7C83] transition-colors`} aria-label="Search" aria-expanded={searchOpen} aria-controls="header-search">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
          </button>
          <Link href="/cart" onClick={close} className={`${ICON} relative hover:text-[#1C7C83] transition-colors`} aria-label={`Bag, ${cartCount} items`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute top-1 right-0.5 bg-[#1A533E] text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
          <button
            type="button"
            className={`${ICON} lg:hidden`}
            onClick={() => {
              setSearchOpen(false);
              setMenuOpen(!menuOpen);
            }}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
            )}
          </button>
        </div>
      </nav>

      <form
        id="header-search"
        role="search"
        action="/catalog"
        onSubmit={search}
        onKeyDown={(e) => e.key === "Escape" && setSearchOpen(false)}
        className={`${searchOpen ? "block" : "hidden"} border-t border-gray-100 bg-white`}
      >
        <div className="max-w-3xl mx-auto px-4 py-3 flex">
          <label htmlFor="header-search-input" className="sr-only">Search the shop</label>
          <input
            ref={searchInput}
            id="header-search-input"
            name="q"
            type="search"
            enterKeyHint="search"
            autoComplete="off"
            placeholder="Club, county, player or year"
            className="min-w-0 flex-1 h-12 px-4 border border-gray-300 text-base text-[#0F2131] focus:outline-none focus:border-[#1A533E] focus:ring-1 focus:ring-[#1A533E]"
          />
          <button type="submit" className="px-5 bg-[#1A533E] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#133d2d]">
            Search
          </button>
        </div>
      </form>

      {menuOpen && (
        <nav aria-label="Menu" className="lg:hidden bg-white border-t border-gray-100 px-4 pb-4 text-[#0F2131] max-h-[calc(100dvh-6rem)] overflow-y-auto">
          <ul>
            {MENU.map((item) => {
              const open = group === item.label;
              const id = `menu-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
              return (
                <li key={item.label} className="border-b border-gray-100">
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={id}
                        onClick={() => setGroup(open ? "" : item.label)}
                        className="w-full min-h-12 flex items-center justify-between text-sm uppercase tracking-wide font-semibold"
                      >
                        {item.label}
                        <Chevron className={`w-4 h-4 text-[#0F2131]/60 transition-transform ${open ? "rotate-180" : ""}`} />
                      </button>
                      <ul id={id} hidden={!open} className="pb-2 pl-3 border-l-2 border-gray-100 mb-2">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={close}
                              aria-current={isHere(child.href) ? "page" : undefined}
                              className="min-h-11 flex items-center text-[15px] text-[#1C7C83] aria-[current]:font-bold"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={isHere(item.href) ? "page" : undefined}
                      className={`min-h-12 flex items-center text-sm uppercase tracking-wide font-semibold aria-[current]:underline underline-offset-4 ${item.href === OFFER ? "text-[#0A7A44]" : ""}`}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
