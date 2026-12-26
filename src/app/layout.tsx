import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import '../styles.css'

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL
const canonicalUrl =
  configuredSiteUrl?.replace(/\/+$/, '') ||
  'https://www.anujdhungel.com.np'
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
  ...(canonicalUrl ? { metadataBase: new URL(canonicalUrl) } : {}),
  title: 'Rohit Dhungel | Developer Portfolio in Nepal',
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
  description:
    'Rohit Dhungel is an IT student in Nepal building frontend and backend projects, Python automation, AI applications, and Linux-powered software.',
  applicationName: 'ROHIT.DEV',
  authors: [{ name: 'Rohit Dhungel' }],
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
  alternates: { canonical: canonicalUrl },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: canonicalUrl,
    siteName: 'ROHIT.DEV',
    title: 'Rohit Dhungel | Developer Portfolio in Nepal',
    description:
      "Explore Rohit Dhungel's web development, backend, Python, AI, automation, and Linux projects.",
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
    title: 'Rohit Dhungel | Developer Portfolio in Nepal',
    description:
      "Explore Rohit Dhungel's web development, backend, Python, AI, automation, and Linux projects.",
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
    {
      '@type': 'Person',
      '@id': `${canonicalUrl}#person`,
      name: 'Rohit Dhungel',
      url: canonicalUrl,
      image: `${canonicalUrl}/images/profile.webp`,
      email: 'mailto:rohitdhungel9741@gmail.com',
      jobTitle: 'IT Student and Software Developer',
      description:
        'IT student in Nepal interested in web development, backend development, Python, JavaScript, AI, automation, and Linux.',
      knowsAbout: [
        'Web Development',
        'Frontend Development',
        'Backend Development',
        'JavaScript',
        'Python',
        'Artificial Intelligence',
        'Automation',
        'Linux',
        'Ubuntu',
        'Database Management',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${canonicalUrl}#website`,
      url: canonicalUrl,
      name: 'ROHIT.DEV',
      description: 'Personal developer portfolio of Rohit Dhungel.',
      inLanguage: 'en',
      publisher: { '@id': `${canonicalUrl}#person` },
    },
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: 'Rohit Dhungel | Developer Portfolio in Nepal',
      description:
        "Personal portfolio showcasing Rohit Dhungel's development skills and technology projects.",
      isPartOf: { '@id': `${canonicalUrl}#website` },
      about: { '@id': `${canonicalUrl}#person` },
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
