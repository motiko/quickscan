import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// Static content; also required by the static export (scripts/build-export.mjs).
export const dynamic = 'force-static';

// The app pages (/scan, /settings, /doc) stay crawlable so search engines can see their noindex.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
