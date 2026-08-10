import type { Metadata, Viewport } from 'next'
import { Inter, Sora } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'

const _inter = Inter({ subsets: ['latin'] })
const _sora = Sora({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'NyDweb | Diseño & Desarrollo Web — Madrid',
  description:
    'Creamos páginas web modernas, rápidas y adaptadas a cada negocio. Diseño web, desarrollo web, aplicaciones a medida y soluciones digitales desde Madrid, España.',
  keywords: [
    'diseño web Madrid',
    'desarrollo web Madrid',
    'aplicaciones web',
    'soluciones digitales',
    'NyDweb',
  ],
  metadataBase: new URL('https://nydweb.es'),
  alternates: { canonical: '/' },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-dark-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'NyDweb | Diseño & Desarrollo Web — Madrid',
    description:
      'Webs que convierten visitantes en clientes. Diseño moderno, desarrollo profesional, resultados reales. Madrid, España.',
    type: 'website',
    url: 'https://nydweb.es',
    siteName: 'NyDweb',
    locale: 'es_ES',
    images: [{ url: '/icon.svg', width: 180, height: 180, alt: 'NyDweb' }],
  },
  twitter: {
    card: 'summary',
    title: 'NyDweb | Diseño & Desarrollo Web — Madrid',
    description: 'Webs modernas, rápidas y adaptadas a cada negocio desde Madrid.',
    images: ['/icon.svg'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0e0e18' },
    { media: '(prefers-color-scheme: light)', color: '#f8f8fc' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="bg-background">
      <body className="antialiased font-sans">
        {children}
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              name: 'NyDweb',
              url: 'https://nydweb.es',
              email: 'hola@nydweb.es',
              telephone: '+34684788718',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Madrid',
                addressCountry: 'ES',
              },
              areaServed: 'ES',
              description: 'Diseño web, desarrollo web, tiendas online, mantenimiento y soluciones digitales.',
              serviceType: ['Diseño web', 'Desarrollo web', 'Tiendas online', 'Mantenimiento web', 'Marketing digital'],
            }),
          }}
        />
      </body>
    </html>
  )
}
