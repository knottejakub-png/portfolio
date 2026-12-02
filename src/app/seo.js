// Canonical origin. Vercel serves the site on www and 308-redirects the apex
// domain there, so canonical/og:url must point at www to avoid a redirect hop.
export const siteUrl = 'https://www.buildary.cz';

export const ogImage = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: 'Buildary — Aplikace a weby na míru pro firmy a podnikatele',
};

// Next.js replaces (does not merge) a parent's `openGraph` object when a page
// defines its own, so every page that sets openGraph must spread this in —
// otherwise og:image, og:type and og:site_name silently disappear.
export const baseOpenGraph = {
  type: 'website',
  siteName: 'Buildary',
  images: [ogImage],
};
