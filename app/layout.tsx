import type { Metadata, Viewport } from 'next'
import { Lato, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'

const lato = Lato({ subsets: ['latin'], variable: '--font-lato', weight: ['400','700','900'] })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', weight: ['400','500','600','700'] })

export const metadata: Metadata = {
  title: 'NyDweb | Diseño y Desarrollo Web en Madrid',
  description:
    'Diseño web, desarrollo de aplicaciones, tiendas online y soluciones digitales a medida. Creamos experiencias rápidas, profesionales y pensadas para convertir visitas en clientes.',
  keywords: [
    'diseño web Madrid',
    'desarrollo web Madrid',
    'páginas web para empresas',
    'desarrollo de aplicaciones web',
    'tiendas online',
    'SEO Madrid',
    'NyDweb',
  ],
  metadataBase: new URL('https://nydweb.vercel.app'),
  alternates: { canonical: '/' },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'NyDweb | Diseño y Desarrollo Web en Madrid',
    description:
      'Diseño y desarrollo web con criterio: experiencias digitales modernas, rápidas y adaptadas a cada negocio.',
    type: 'website',
    url: 'https://nydweb.vercel.app',
    siteName: 'NyDweb',
    locale: 'es_ES',
    images: [{ url: '/icon.svg', width: 180, height: 180, alt: 'NyDweb' }],
  },
  twitter: {
    card: 'summary',
    title: 'NyDweb | Diseño y Desarrollo Web en Madrid',
    description: 'Webs modernas, rápidas y adaptadas a cada negocio desde Madrid.',
    images: ['/icon.svg'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0e1b2a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${lato.variable} ${playfair.variable}`}>
      <body className="antialiased">
        {children}
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              name: 'NyDweb',
              url: 'https://nydweb.vercel.app',
              email: 'hola@nydweb.es',
              telephone: '+34684788718',
              address: { '@type': 'PostalAddress', addressLocality: 'Madrid', addressCountry: 'ES' },
              areaServed: { '@type': 'Country', name: 'Spain' },
              description: 'Diseño web, desarrollo web, tiendas online, mantenimiento y soluciones digitales.',
              serviceType: ['Diseño web','Desarrollo web','Tiendas online','Mantenimiento web','Marketing digital'],
              sameAs: [],
            }),
          }}
        />
      </body>
    </html>
  )
}
