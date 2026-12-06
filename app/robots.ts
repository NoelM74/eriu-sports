import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/checkout', '/cart', '/orders/'],
    },
    sitemap: 'https://eriusports.com/sitemap.xml',
  };
}
