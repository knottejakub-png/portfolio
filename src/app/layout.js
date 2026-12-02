import { Outfit } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { baseOpenGraph, ogImage, siteUrl } from './seo'

const outfit = Outfit({ subsets: ['latin'], variable: '--font-sans' })

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Vývoj aplikací a webů na míru | Buildary',
    template: '%s · Buildary',
  },
  description:
    'Weby, rezervační systémy a interní aplikace pro malé firmy. Navrhneme, postavíme a nasadíme — dodání v termínu, nezávazná konzultace zdarma.',
  authors: [{ name: 'Jakub Knotte' }],
  creator: 'Jakub Knotte',
  openGraph: {
    ...baseOpenGraph,
    url: siteUrl,
    locale: 'cs_CZ',
    title: 'Vývoj aplikací a webů na míru | Buildary',
    description:
      'Weby, rezervační systémy a interní aplikace pro malé firmy. Od nápadu po spuštění — dodání v termínu, nezávazná konzultace zdarma.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vývoj aplikací a webů na míru | Buildary',
    description:
      'Weby, rezervační systémy a interní aplikace pro malé firmy. Dodání v termínu, nezávazná konzultace zdarma.',
    images: [ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Buildary',
  url: siteUrl,
  image: `${siteUrl}${ogImage.url}`,
  logo: `${siteUrl}/icon.png`,
  email: 'buildarycz@gmail.com',
  founder: { '@type': 'Person', name: 'Jakub Knotte' },
  areaServed: { '@type': 'Country', name: 'Česká republika' },
  address: { '@type': 'PostalAddress', addressCountry: 'CZ' },
  description:
    'Softwarové studio z České republiky. Navrhujeme a stavíme weby, webové a mobilní aplikace, rezervační systémy a interní nástroje pro malé a střední firmy.',
  knowsAbout: [
    'Vývoj webových aplikací na míru',
    'Rezervační systémy',
    'Interní firemní nástroje',
    'E-shopy',
    'Next.js',
    'React',
  ],
  inLanguage: ['cs', 'en'],
}

export default function RootLayout({ children }) {
  return (
    <html lang="cs" className={outfit.variable}>
      <body className="bg-[#0a0a0a] text-cream">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
