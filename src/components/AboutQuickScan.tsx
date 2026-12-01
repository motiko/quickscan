import Link from 'next/link';

/*
 * What QuickScan is, below the gallery on the web home page. A server component: the gallery
 * itself renders on the client, so this is the text search engines see. Describe only what the
 * web app really does, and keep it in step with the privacy policy (src/app/privacy/page.tsx).
 */

export const FEATURES: { title: string; text: string }[] = [
  {
    title: 'Scan with your camera',
    text: 'Point your phone camera at a page. QuickScan finds its edges, and you can adjust the corners before saving.',
  },
  {
    title: 'Clean up pages',
    text: 'Straighten, rotate and switch between original, grayscale and black & white to make text easy to read.',
  },
  {
    title: 'Searchable PDF export',
    text: 'Combine pages into one document and download or share it as a PDF with a text layer you can search and copy.',
  },
  {
    title: 'Text recognition (OCR) on your device',
    text: 'Recognize text in nearly 100 languages without uploading your pages, then copy it or search your documents by it.',
  },
  {
    title: 'Import photos',
    text: 'Upload, drag and drop or paste images you already have, on your phone or computer.',
  },
  {
    title: 'Annotate and sign',
    text: 'Draw, highlight, add boxes, arrows and text, and place a saved signature on any page.',
  },
  {
    title: 'Folders and tags',
    text: 'Sort documents into folders, tag them, and filter your library to find them again.',
  },
];

const FAQ: { question: string; answer: string }[] = [
  {
    question: 'Is QuickScan free?',
    answer: 'Yes. QuickScan is free to use, with no watermark and no signup.',
  },
  {
    question: 'Where are my scans stored?',
    answer:
      'In your browser’s storage on your own device. Pages are not uploaded for scanning or text recognition. Clearing the site’s data in your browser deletes them.',
  },
  {
    question: 'Do I need to install an app?',
    answer:
      'No. QuickScan runs in the browser on phones and computers. On a phone you can add it to your home screen to open it like an app.',
  },
  {
    question: 'Can I scan without a camera?',
    answer: 'Yes. Upload photos or screenshots of documents, and QuickScan turns them into a PDF.',
  },
];

export function AboutQuickScan() {
  return (
    <section
      aria-labelledby="about-quickscan"
      className="border-t border-gray-200 bg-white px-4 pt-10 pb-28 text-gray-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-gray-300"
    >
      <div className="mx-auto max-w-3xl space-y-10">
        <div className="space-y-3">
          <h2 id="about-quickscan" className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Free document scanner in your browser
          </h2>
          <p>
            QuickScan turns your phone camera into a document scanner. Capture receipts, letters, forms and notes,
            crop and enhance them, and save them as searchable PDFs. It runs entirely in your browser: no signup, and
            your documents stay on your device.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Features</h2>
          <dl className="grid gap-4 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <div key={f.title}>
                <dt className="font-semibold text-gray-900 dark:text-gray-100">{f.title}</dt>
                <dd className="text-sm">{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Questions</h2>
          <dl className="space-y-4">
            {FAQ.map((item) => (
              <div key={item.question}>
                <dt className="font-semibold text-gray-900 dark:text-gray-100">{item.question}</dt>
                <dd className="text-sm">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="text-sm">
          <Link href="/privacy" className="font-semibold text-blue-600 hover:underline dark:text-blue-400">
            Privacy policy
          </Link>
          {' · '}
          <a
            href="https://github.com/motiko/quickscan"
            className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            Source code on GitHub
          </a>
        </p>
      </div>
    </section>
  );
}
