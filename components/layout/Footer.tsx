import Link from "next/link";
import CookieSettingsLink from "./CookieSettingsLink";

export default function Footer() {
  return (
    <footer className="bg-[#0F2131] text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="col-span-1 sm:col-span-2 lg:col-span-1">
          <Link href="/" className="inline-block mb-4" aria-label="Ériu Sports home">
            {/* eslint-disable-next-line @next/next/no-img-element -- a 5 KB SVG needs no image optimiser */}
            <img src="/logo-white.svg" alt="Ériu Sports" width={669} height={98} className="h-6 w-auto" />
          </Link>
          <p className="text-white/60 text-sm leading-relaxed max-w-xs">
            Retro football shirts, GAA county jerseys, training vests and AFL jerseys.
            Irish-run. Worldwide delivery, free over €49.
          </p>
          <div className="flex gap-4 mt-6">
            {/* Instagram */}
            <a href="https://www.instagram.com/eriusports/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="p-2 -m-2 text-[#757575] hover:text-[#5CC4CB] transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            {/* Facebook */}
            <a href="https://www.facebook.com/EriuSports" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="p-2 -m-2 text-[#757575] hover:text-[#5CC4CB] transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Shop */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#5CC4CB] mb-4">Shop</h3>
          <ul className="space-y-3 text-sm text-white/60">
            <li><Link href="/collections/ireland-classics" className="hover:text-white transition-colors">Retro Ireland Jerseys</Link></li>
            <li><Link href="/collections/premier-league-classics" className="hover:text-white transition-colors">Premier League Classics</Link></li>
            <li><Link href="/collections/european-world-classics" className="hover:text-white transition-colors">European &amp; World Classics</Link></li>
            <li><Link href="/collections/retro-international-shirts" className="hover:text-white transition-colors">Retro International Shirts</Link></li>
            <li><Link href="/collections/kids-football-kits" className="hover:text-white transition-colors">Kids Football Kits</Link></li>
            <li><Link href="/collections/gaa-jerseys" className="hover:text-white transition-colors">GAA County Jerseys</Link></li>
            <li><Link href="/collections/gaa-training-vests" className="hover:text-white transition-colors">GAA Training Vests</Link></li>
            <li><Link href="/collections/afl-jerseys" className="hover:text-white transition-colors">AFL Jerseys</Link></li>
            <li><Link href="/offers/2-for-50" className="hover:text-white transition-colors">2 for €50</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#5CC4CB] mb-4">Support</h3>
          <ul className="space-y-3 text-sm text-white/60">
            <li><Link href="/shipping-returns" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
            <li><Link href="/size-guide" className="hover:text-white transition-colors">Size Guide</Link></li>
            <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#5CC4CB] mb-4">Company</h3>
          <ul className="space-y-3 text-sm text-white/60">
            <li><Link href="/why-choose-us" className="hover:text-white transition-colors">Why Choose Us</Link></li>
            <li><Link href="/blog" className="hover:text-white transition-colors">Shirt Stories</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><CookieSettingsLink className="hover:text-white transition-colors text-left" /></li>
            <li><Link href="/terms-of-service" className="hover:text-white transition-colors">Terms &amp; Conditions</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#1a3347]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50">
          <span>© {new Date().getFullYear()} Ériu Sports. All rights reserved.</span>
          <span className="uppercase tracking-widest font-medium text-[#5CC4CB]">
            Worldwide delivery · 10–16 days to Ireland &amp; the UK
          </span>
        </div>
      </div>
    </footer>
  );
}
