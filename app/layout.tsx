import type { Metadata } from 'next'
import { Poppins, Open_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins'
});

const openSans = Open_Sans({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-open-sans'
});

export const metadata: Metadata = {
  title: 'ReBoosty | Agence de Marketing Digital',
  description: 'ReBoosty est une agence de marketing digital spécialisée en SEO, publicité en ligne, branding et stratégie digitale. Boostez votre présence en ligne avec nos experts.',
  keywords: ['marketing digital', 'SEO', 'publicité en ligne', 'branding', 'agence marketing', 'stratégie digitale'],
  authors: [{ name: 'ReBoosty' }],
  openGraph: {
    title: 'ReBoosty | Agence de Marketing Digital',
    description: 'Boostez votre présence en ligne avec ReBoosty, votre partenaire en marketing digital.',
    type: 'website',
    locale: 'fr_FR',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${poppins.variable} ${openSans.variable}`}>
      <body className="font-sans antialiased bg-background">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
