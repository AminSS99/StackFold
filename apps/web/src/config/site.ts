// Stable public web origin, independent of preview, GitHub Pages, and desktop builds.
export const STACKFOLD_SITE_URL = 'https://stack-fold-web.vercel.app';

export const STACKFOLD_PUBLIC_URLS = {
  home: `${STACKFOLD_SITE_URL}/`,
  download: `${STACKFOLD_SITE_URL}/download`,
  sitemap: `${STACKFOLD_SITE_URL}/sitemap.xml`,
} as const;
