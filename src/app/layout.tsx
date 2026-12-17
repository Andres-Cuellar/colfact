import '@/assets/css/style.css'
import favicon from '@/assets/images/favicon-conexusit.png'
import AppProvidersWrapper from '@/components/wrappers/AppProvidersWrapper'
import { DEFAULT_PAGE_TITLE } from '@/config/constants'
import type { Metadata } from 'next'
import { Google_Sans_Flex, Stack_Sans_Headline } from 'next/font/google'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/navigation'

const googleSansFlex = Google_Sans_Flex({
  variable: '--font-body',
  subsets: ['latin'],
  display: 'swap',
})

const stackSansHeadline = Stack_Sans_Headline({
  variable: '--font-heading',
  subsets: ['latin'],
  display: 'swap',
})

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.conexusit.com'
const SITE_DESCRIPTION = 'Web Service de facturación electrónica de Colfact (Conexus IT): emite factura electrónica, notas crédito y débito, nómina, documento soporte y equivalentes POS ante la DIAN desde tu ERP, POS o backend.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: `%s | ${DEFAULT_PAGE_TITLE}`,
    default: `${DEFAULT_PAGE_TITLE} — Facturación electrónica DIAN`,
  },
  icons: { icon: favicon.src },
  description: SITE_DESCRIPTION,
  keywords: ['facturación electrónica DIAN', 'Web Service facturación electrónica', 'Colfact API', 'SetDocument', 'Conexus IT', 'nota crédito electrónica', 'nómina electrónica', 'documento soporte electrónico', 'documentos equivalentes POS', 'RADIAN', 'ambiente Demo facturación electrónica', 'facturación electrónica n8n', 'facturación electrónica Make', 'facturación electrónica Zapier', 'facturación electrónica Claude', 'facturación electrónica Codex', 'integrar facturación electrónica con IA'],
  authors: [{ name: 'Conexus-IT' }],
  creator: 'Conexus-IT',
  publisher: 'Conexus-IT',
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    siteName: 'Conexus-IT',
    title: `${DEFAULT_PAGE_TITLE} — Facturación electrónica DIAN`,
    description: SITE_DESCRIPTION,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Colfact API — Facturación electrónica DIAN' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${DEFAULT_PAGE_TITLE} — Facturación electrónica DIAN`,
    description: SITE_DESCRIPTION,
    images: ['/og-image.png'],
  },
}

type RootLayoutProps = {
  children: React.ReactNode
}

const RootLayout = ({ children }: RootLayoutProps) => {
  return (
    <html lang="es">
      <body className={`bg-body-bg ${googleSansFlex.variable} ${stackSansHeadline.variable}`} suppressHydrationWarning>
        <AppProvidersWrapper>{children}</AppProvidersWrapper>
      </body>
    </html>
  )
}

export default RootLayout
