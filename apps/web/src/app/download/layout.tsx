import React from 'react';
import type { Metadata } from 'next';
import { STACKFOLD_PUBLIC_URLS } from '@/config/site';

const title = 'Download Stackfold for macOS | JavaScript and TypeScript Code Maps';
const description = 'Download the Stackfold Apple Silicon alpha or try the browser demo. Map JavaScript and TypeScript dependencies and review the impact of code changes.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: STACKFOLD_PUBLIC_URLS.download },
  openGraph: {
    title,
    description,
    url: STACKFOLD_PUBLIC_URLS.download,
    images: ['/logo.png'],
  },
};

export default function DownloadLayout({ children }: { children: React.ReactNode }) {
  return children;
}
