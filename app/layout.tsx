
import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { baseSEO } from '@/lib/seo'
import AnalyticsAndCaptcha from '@/app/components/AnalyticsAndCaptcha'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = baseSEO({
  title: 'TASI Soluciones | Consultoría y Tecnología en Capital Humano',
  description: 'Reclutamiento, Nómina, Evaluaciones, Staffing IT y más. Cobertura nacional y consultoría especializada.',
  url: 'https://tasisoluciones.com/',
  locale: 'es_MX',
  alternates: { es: 'https://tasisoluciones.com/', en: 'https://tasisoluciones.com/en' },
  images: ['/og-tasi.jpg']
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={inter.className}>
        {children}
        <AnalyticsAndCaptcha />
      </body>
      <script type="application/ld+json" suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "TASI Soluciones",
          "url": "https://tasisoluciones.com/",
          "logo": "https://tasisoluciones.com/logo-tasi.jpg",
          "sameAs": [
            "https://www.linkedin.com/company/tasi-soluciones-sc/",
            "https://www.facebook.com/tasisoluciones/"
          ],
          "contactPoint": [{ "@type":"ContactPoint","telephone":"+52-55-4336-0577","contactType":"customer service","email":"informes@tasisoluciones.com","areaServed":"MX","availableLanguage":["es","en"] }]
        })}} />
    </html>
  )
}
