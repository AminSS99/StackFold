import type { MetadataRoute } from 'next';
import { STACKFOLD_PUBLIC_URLS } from '@/config/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: STACKFOLD_PUBLIC_URLS.sitemap,
  };
}
