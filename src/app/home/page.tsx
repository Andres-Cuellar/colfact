import { Metadata } from 'next'
import About from './components/About'
import Download from './components/Download'
import Faq from './components/Faq'
import Features from './components/Features'
import Hero from './components/Hero'
import SmartAssist from './components/SmartAssist'
import Stats from './components/Stats'
import Users from './components/Users'
import Work from './components/Work'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.conexusit.com'
const PAGE_DESCRIPTION = 'Web Service de facturación electrónica para ERP, POS y software a medida. Reporta documentos con SetDocument y consulta su estado ante la DIAN con las consultas de trazabilidad. Ambiente Demo y Swagger.'

export const metadata: Metadata = {
  title: 'Facturación electrónica DIAN para ERP, POS y software a medida',
  description: PAGE_DESCRIPTION,
  alternates: { canonical: '/home' },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    siteName: 'Conexus-IT',
    url: '/home',
    title: 'Colfact API — Facturación electrónica DIAN',
    description: PAGE_DESCRIPTION,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Colfact API — Facturación electrónica DIAN' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Colfact API — Facturación electrónica DIAN',
    description: PAGE_DESCRIPTION,
    images: ['/og-image.png'],
  },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Conexus-IT',
      url: 'https://www.conexusit.com/',
      logo: `${SITE_URL}/logo.png`,
      sameAs: [
        'https://www.instagram.com/conexusit.co/',
        'https://www.linkedin.com/company/conexusit/',
        'https://www.facebook.com/conexusitcolombia',
        'https://www.youtube.com/@conexusit1845',
      ],
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Colfact API',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description: PAGE_DESCRIPTION,
      url: `${SITE_URL}/home`,
      provider: { '@id': `${SITE_URL}/#organization` },
      offers: {
        '@type': 'Offer',
        description: 'Ambiente Demo sin validez fiscal para pruebas de integración.',
      },
    },
  ],
}

const Page = () => {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Hero />
      <About />
      <Features />
      <Work />
      <Users />
      <Stats />
      <SmartAssist />
      <Faq />
      <Download />
    </>
  )
}

export default Page
