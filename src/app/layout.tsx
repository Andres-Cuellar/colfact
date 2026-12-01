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

export const metadata: Metadata = {
  title: {
    template: `%s | ${DEFAULT_PAGE_TITLE}`,
    default: DEFAULT_PAGE_TITLE,
  },
  icons: { icon: favicon.src },
  description: 'API REST y webhooks de facturación electrónica para agencias y desarrolladores. Emite facturas DIAN desde tu CRM o automatización en minutos, no en meses.',
  keywords: ['API facturación electrónica', 'facturación electrónica DIAN', 'API facturas Colombia', 'webhooks facturación', 'integrar facturación CRM', 'n8n facturación', 'Make facturación', 'GoHighLevel facturación', 'sandbox facturación', 'Conexus-IT'],
  authors: [{ name: 'Conexus-IT' }],
  robots: 'index, follow',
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
