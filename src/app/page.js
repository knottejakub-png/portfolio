import { HomeClient } from './home-client';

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
    url: 'https://buildary.cz/',
    locale: 'cs_CZ',
  },
};

export default function Page() {
  return <HomeClient lang="cs" />;
}
