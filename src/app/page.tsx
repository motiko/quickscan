import type { Metadata } from 'next';
import { Library } from '@/components/documents/Library';
import { AboutQuickScan, FEATURES } from '@/components/AboutQuickScan';
import { SITE_DESCRIPTION, SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: `${SITE_URL}/` },
};

// The gallery renders on the client (documents live in IndexedDB), so on the server it is only
// "Loading...". The about section and JSON-LD give search engines server-rendered text.
// The native app (static export) shows just the gallery.
const isNativeBuild = process.env.NEXT_PUBLIC_BUILD_TARGET === 'export';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'QuickScan',
  url: `${SITE_URL}/`,
  description: SITE_DESCRIPTION,
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Any',
  browserRequirements: 'Requires a modern web browser. Camera scanning needs camera access.',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  featureList: FEATURES.map((f) => f.title),
};

export default function HomePage() {
  return (
    <>
      <Library />
      {!isNativeBuild && (
        <>
          <script
            type="application/ld+json"
            // `<` escaped so the JSON can't close the script element
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
          />
          <AboutQuickScan />
        </>
      )}
    </>
  );
}
