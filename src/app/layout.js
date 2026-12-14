import { Outfit, Figtree } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const outfit = Outfit({ subsets: ['latin', 'latin-ext'], variable: '--font-display', display: 'swap' })
const figtree = Figtree({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

const siteUrl = 'https://buildary.cz'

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
    type: 'website',
    url: siteUrl,
    siteName: 'Buildary',
    locale: 'cs_CZ',
    title: 'Vývoj aplikací a webů na míru | Buildary',
    description:
      'Weby, rezervační systémy a interní aplikace pro malé firmy. Od nápadu po spuštění — dodání v termínu, nezávazná konzultace zdarma.',
    images: [
      {
        url: '/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Buildary — Stavíme aplikace a weby, které fungují.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vývoj aplikací a webů na míru | Buildary',
    description:
      'Weby, rezervační systémy a interní aplikace pro malé firmy. Dodání v termínu, nezávazná konzultace zdarma.',
    images: ['/og.jpg'],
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
  image: `${siteUrl}/og.jpg`,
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
    <html lang="cs" className={`${outfit.variable} ${figtree.variable}`}>
      <body className="bg-[#070d18] text-cream">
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
