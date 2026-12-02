import { HomeClient } from './home-client';
import { baseOpenGraph, siteUrl } from './seo';

export const metadata = {
  alternates: {
    canonical: '/',
    languages: {
      'cs-CZ': '/',
      en: '/en',
      'x-default': '/',
    },
  },
  openGraph: {
    ...baseOpenGraph,
    title: 'Vývoj aplikací a webů na míru | Buildary',
    description:
      'Weby, rezervační systémy a interní aplikace pro malé firmy. Od nápadu po spuštění — dodání v termínu, nezávazná konzultace zdarma.',
    url: `${siteUrl}/`,
    locale: 'cs_CZ',
  },
};

export default function Page() {
  return <HomeClient lang="cs" />;
}
