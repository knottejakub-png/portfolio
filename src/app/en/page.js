import { HomeClient } from '../home-client';
import { baseOpenGraph, siteUrl } from '../seo';

export const metadata = {
  title: { absolute: 'Custom web & app development | Buildary' },
  description:
    'Websites, booking systems and internal apps for small businesses. We design, build and deploy — delivered on time, with a free no-commitment consultation.',
  alternates: {
    canonical: '/en',
    languages: {
      'cs-CZ': '/',
      en: '/en',
      'x-default': '/',
    },
  },
  openGraph: {
    ...baseOpenGraph,
    title: 'Custom web & app development | Buildary',
    description:
      'Websites, booking systems and internal apps for small businesses. We design, build and deploy — delivered on time, with a free no-commitment consultation.',
    url: `${siteUrl}/en`,
    locale: 'en_US',
  },
};

export default function Page() {
  return <HomeClient lang="en" />;
}
