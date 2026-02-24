import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'

import FloatingCTA from "@/components/floating-cta"

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Couvreur Rambouillet (78) | Entreprise SOLA | Toiture & Nettoyage',
  description: 'Besoin d\'un couvreur à Rambouillet ? Entreprise SOLA spécialiste : Rénovation de toiture, Nettoyage, Démoussage, Façade et Zinguerie. Devis gratuit sous 24h. Travail soigné et garantie décennale.',
  keywords: ['couvreur Rambouillet', 'toiture Rambouillet', 'nettoyage toiture 78', 'rénovation toiture Yvelines', 'entreprise couverture Rambouillet', 'démoussage de toit Rambouillet', 'réparation fuite toiture'],
  authors: [{ name: 'Entreprise SOLA' }],
  openGraph: {
    title: 'Couvreur à Rambouillet | Entreprise SOLA | Devis Gratuit',
    description: 'Expert en toiture et ravalement à Rambouillet. Qualité artisanale garantie.',
    url: 'https://www.entreprisesolacouverture.fr',
    siteName: 'Entreprise SOLA',
    locale: 'fr_FR',
    type: 'website',
  },
  icons: {
    icon: '/logoG-removebg-preview.png',
  },
  alternates: {
    canonical: 'https://www.entreprisesolacouverture.fr',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {

  return (
    <html lang="fr" className="scroll-smooth">
      <body className="font-sans antialiased">
        {/* Schema LocalBusiness pour Google */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RoofingContractor",
              "name": "Entreprise SOLA",
              "image": "https://www.entreprisesolacouverture.fr/logoG-removebg-preview.png",
              "@id": "https://www.entreprisesolacouverture.fr",
              "url": "https://www.entreprisesolacouverture.fr",
              "telephone": "07 67 19 02 80",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "RUE DE RAMBOUILLET",
                "addressLocality": "Rambouillet",
                "postalCode": "78120",
                "addressRegion": "Yvelines",
                "addressCountry": "FR"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 48.6473,
                "longitude": 1.8329
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday"
                ],
                "opens": "08:00",
                "closes": "18:00"
              },
              "areaServed": {
                "@type": "GeoCircle",
                "geoMidpoint": {
                  "@type": "GeoCoordinates",
                  "latitude": 48.6473,
                  "longitude": 1.8329
                },
                "geoRadius": "30000"
              }
            })
          }}
        />
        {children}
        <FloatingCTA />
      </body>
    </html>
  )
}
