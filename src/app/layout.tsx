import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { personSchema } from '../lib/person'
import { absoluteUrl, personId, siteUrl, websiteId } from '../lib/site'
import '../styles.css'

const canonicalUrl = siteUrl
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION
const configuredTagManagerId = process.env.NEXT_PUBLIC_GTM_ID
const googleTagManagerId =
  configuredTagManagerId && /^GTM-[A-Z0-9]+$/i.test(configuredTagManagerId)
    ? configuredTagManagerId
    : undefined
const configuredGa4Id = process.env.NEXT_PUBLIC_GA4_ID
const ga4MeasurementId =
  configuredGa4Id && /^G-[A-Z0-9]+$/i.test(configuredGa4Id)
    ? configuredGa4Id
    : 'G-FJTPJZC274'

export const metadata: Metadata = {
  metadataBase: new URL(canonicalUrl),
  title: 'Rohit Dhungel | Software Developer & IT Student in Nepal',
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
  description:
    'Rohit Dhungel is a software developer and IT student at Medhavi College in Nepal, exploring web development, Python, AI, automation, and Linux.',
  applicationName: 'ROHIT.DEV',
  authors: [{ name: 'Rohit Dhungel', url: absoluteUrl('/about-rohit-dhungel/') }],
  creator: 'Rohit Dhungel',
  publisher: 'Rohit Dhungel',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: { canonical: absoluteUrl('/') },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: absoluteUrl('/'),
    siteName: 'ROHIT.DEV',
    title: 'Rohit Dhungel | Software Developer & IT Student in Nepal',
    description:
      "Explore Rohit Dhungel's software development, education, Python, AI, automation, Linux, and portfolio projects.",
    images: [
      {
        url: '/images/profile.webp',
        width: 768,
        height: 1024,
        alt: 'Portrait of Rohit Dhungel',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rohit Dhungel | Software Developer & IT Student in Nepal',
    description:
      "Explore Rohit Dhungel's software development, education, Python, AI, automation, Linux, and portfolio projects.",
    images: ['/images/profile.webp'],
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/images/profile.webp',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#080b12',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    personSchema,
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: absoluteUrl('/'),
      name: 'ROHIT.DEV',
      description: 'Personal developer portfolio of Rohit Dhungel.',
      inLanguage: 'en',
      publisher: { '@id': personId },
    },
    {
      '@type': 'WebPage',
      '@id': `${absoluteUrl('/')}#webpage`,
      url: absoluteUrl('/'),
      name: 'Rohit Dhungel | Software Developer & IT Student in Nepal',
      description:
        "Personal portfolio of Rohit Dhungel, a software developer and IT student in Nepal.",
      isPartOf: { '@id': websiteId },
      about: { '@id': personId },
      inLanguage: 'en',
    },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {googleVerification && (
          <meta name="google-site-verification" content={googleVerification} />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {googleTagManagerId && (
          <Script id="google-tag-manager" strategy="beforeInteractive">
            {`
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?('&l='+l):'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${googleTagManagerId}');
            `}
          </Script>
        )}
      </head>
      <body>
        {googleTagManagerId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${googleTagManagerId}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
              title="Google Tag Manager"
            />
          </noscript>
        )}
        {children}
        {!googleTagManagerId && ga4MeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${ga4MeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${ga4MeasurementId}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
