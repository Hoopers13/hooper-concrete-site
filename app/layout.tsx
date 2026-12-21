import type React from "react"
import type { Metadata } from "next"
import Script from "next/script"
import "@fontsource/dm-sans/400.css"
import "@fontsource/dm-sans/500.css"
import "@fontsource/dm-sans/600.css"
import "@fontsource/dm-sans/700.css"
import "./globals.css"
import { CookieConsent } from "@/components/cookie-consent"
import { AnalyticsEvents } from "@/components/analytics-events"
import { asset } from "@/lib/media"

export const metadata: Metadata = {
  title: {
    default: "Hooper & Sons | Florida Concrete Contractor",
    template: "%s | Hooper & Sons Concrete",
  },
  description:
    "Florida concrete contractor: commercial tilt-up, foundations, driveways, sidewalks. Licensed & insured, 20+ years experience.",
  applicationName: "Hooper & Sons",
  referrer: "origin-when-cross-origin",
  keywords: [
    "concrete construction Florida",
    "tilt-up construction",
    "commercial concrete",
    "residential concrete",
    "concrete foundations",
    "concrete driveways",
    "concrete contractors Florida",
    "industrial concrete",
    "concrete sidewalks",
    "concrete patios",
  ],
  authors: [{ name: "Hooper & Sons" }],
  creator: "Hooper & Sons",
  publisher: "Hooper & Sons",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  // Canonical base URL should match the www domain used in redirects
  metadataBase: new URL("https://www.hooperandsonsconcrete.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.hooperandsonsconcrete.com",
    siteName: "Hooper & Sons",
    title: "Hooper & Sons | Florida Concrete Contractor",
    description:
      "Florida concrete contractor: commercial & residential. Licensed & insured, 20+ years experience.",
    images: [
      {
        url: asset("/retail-construction.png"),
        width: 1200,
        height: 630,
        alt: "Retail Construction by Hooper & Sons",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hooper & Sons | Florida Concrete Contractor",
    description:
      "Florida concrete contractor: commercial & residential. Licensed & insured.",
    images: [asset("/retail-construction.png")],
    creator: "@hooperandsons",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "vYJiRhkqHQ_t-7mMppl5IFY5-mftPSGmWcQ--TFWHuI",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="antialiased">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-N76P0CGS81"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-N76P0CGS81');`}
        </Script>
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-N9K46DQZ');`}
        </Script>
      </head>
      <body className="font-sans">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-N9K46DQZ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "Hooper & Sons",
          "alternateName": "Hooper and Sons Concrete Construction",
          "url": "https://www.hooperandsonsconcrete.com"
        }) }} />
        {children}
        <AnalyticsEvents />
        <CookieConsent />
      </body>
    </html>
  )
}
