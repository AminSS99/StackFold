import React from 'react';
import type { Metadata } from 'next';
import { STACKFOLD_PUBLIC_URLS } from '@/config/site';
import StackfoldStudio from './StudioClient';

export const metadata: Metadata = {
  alternates: { canonical: STACKFOLD_PUBLIC_URLS.home },
  openGraph: {
    title: 'Stackfold — Map your codebase and understand change impact',
    description: 'Map your JavaScript and TypeScript codebase, trace dependencies, and see what a code change could affect.',
    url: STACKFOLD_PUBLIC_URLS.home,
    images: ['/logo.png'],
  },
};

export default function Page() {
  return <StackfoldStudio />;
}
