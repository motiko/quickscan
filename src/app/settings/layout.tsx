import type { Metadata } from 'next';

// App screen showing the visitor's own local data: keep it out of search results.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function NoIndexLayout({ children }: { children: React.ReactNode }) {
  return children;
}
