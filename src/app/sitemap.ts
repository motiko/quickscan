import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// Static content; also required by the static export (scripts/build-export.mjs).
export const dynamic = 'force-static';

// Only the public pages. /scan, /settings and /doc show the visitor's own local documents
// and are noindex (their layout.tsx).
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}/` }, { url: `${SITE_URL}/privacy` }];
}
