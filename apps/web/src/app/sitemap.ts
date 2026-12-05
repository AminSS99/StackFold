import type { MetadataRoute } from 'next';
import { STACKFOLD_PUBLIC_URLS } from '@/config/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: STACKFOLD_PUBLIC_URLS.home },
    { url: STACKFOLD_PUBLIC_URLS.download },
  ];
}
