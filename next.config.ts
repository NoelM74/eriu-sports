import type { NextConfig } from "next";

// Safe, site-wide security headers. The CSP covers framing, plugins, <base> and form
// targets only; a full script-src policy would need nonces to keep PayPal, Stripe and
// Google Analytics working.
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  images: {
    // No image server on Cloudflare: lib/image-loader.ts picks the 640px copy or the full photo.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },
  async redirects() {
    return [
      // Renamed collection: keep any existing search ranking and links working.
      { source: "/collections/gaa-gear", destination: "/collections/gaa-jerseys", permanent: true },
      // Renamed 21 December 2026 (season corrected to 1986-88).
      { source: "/products/manchester-united-1986-away-shirt", destination: "/products/manchester-united-1986-88-away-shirt", permanent: true },
      // Post-2010 shirts no longer stocked: send visitors to the club page.
      { source: "/products/manchester-united-2012-13-away-jersey", destination: "/clubs/manchester-united", permanent: true },
      { source: "/products/arsenal-2014-15-home-shirt", destination: "/clubs/arsenal", permanent: true },
      { source: "/products/liverpool-2010-12-home-shirt-gerrard-8", destination: "/clubs/liverpool", permanent: true },
      { source: "/products/liverpool-2010-12-home-shirt-suarez-7", destination: "/clubs/liverpool", permanent: true },
      { source: "/products/liverpool-2013-14-home-shirt-suarez-7", destination: "/clubs/liverpool", permanent: true },
      { source: "/products/liverpool-2010-12-home-shirt", destination: "/clubs/liverpool", permanent: true },
      { source: "/products/liverpool-2013-14-home-shirt", destination: "/clubs/liverpool", permanent: true },
      // Real Madrid centenary kits were listed as 2002-03; they are the 2001-02 kits.
      { source: "/products/real-madrid-2002-03-centenary-:rest", destination: "/products/real-madrid-2001-02-centenary-:rest", permanent: true },
      // Roberto Carlos kids kit was listed as 2002-03, then 2003-04; it is the 2004-05 kit (user, 14 December 2026, going by the gold-edged print).
      { source: "/products/real-madrid-2002-03-home-kids-kit-roberto-carlos-3", destination: "/products/real-madrid-2004-05-home-kids-kit-roberto-carlos-3", permanent: true },
      { source: "/products/real-madrid-2003-04-home-kids-kit-roberto-carlos-3", destination: "/products/real-madrid-2004-05-home-kids-kit-roberto-carlos-3", permanent: true },
      // Zidane 5 home shirt was listed as 2003-04; the polo collar is the 2002-03 shirt (user, 24 December 2026).
      { source: "/products/real-madrid-2003-04-home-shirt-zidane-5", destination: "/products/real-madrid-2002-03-home-shirt-zidane-5", permanent: true },
      // Liverpool home shirt was listed as 2006-07; it was worn 2006-08 (user, 8 December 2026).
      { source: "/products/liverpool-2006-07-home-shirt", destination: "/products/liverpool-2006-08-home-shirt", permanent: true },
      // The Milan "1992-93" home listing showed the 1993-94 shirt.
      { source: "/products/ac-milan-1992-93-home-shirt", destination: "/products/ac-milan-1993-94-home-shirt", permanent: true },
      // AFL jerseys withdrawn (availability, user 27 November 2026): send visitors to the club page.
      { source: "/products/essendon-bombers-dreamtime-indigenous-afl-jersey", destination: "/clubs/essendon-bombers", permanent: true },
      { source: "/products/hawthorn-hawks-indigenous-afl-jersey", destination: "/clubs/hawthorn-hawks", permanent: true },
      // Richmond has nothing left in stock, so its club page is gone: use the AFL collection.
      { source: "/products/richmond-tigers-dreamtime-indigenous-afl-jersey", destination: "/collections/afl-jerseys", permanent: true },
      { source: "/products/richmond-tigers-black-tiger-afl-jersey", destination: "/collections/afl-jerseys", permanent: true },
      { source: "/clubs/richmond-tigers", destination: "/collections/afl-jerseys", permanent: true },
      { source: "/products/fremantle-dockers-afl-away-jersey", destination: "/clubs/fremantle-dockers", permanent: true },
      { source: "/products/gold-coast-suns-sunburst-indigenous-afl-jersey", destination: "/clubs/gold-coast-suns", permanent: true },
      // Language paths from an earlier version of the site (Search Console 404s, October 2026).
      { source: "/:locale(en-US|en-IE|en-GB|en-us|en-ie|en-gb)", destination: "/", permanent: true },
      { source: "/:locale(en-US|en-IE|en-GB|en-us|en-ie|en-gb)/:path+", destination: "/:path+", permanent: true },
    ];
  },
};

export default nextConfig;
