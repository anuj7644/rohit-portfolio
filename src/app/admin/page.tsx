import type { Metadata } from 'next'
import Script from 'next/script'

export const metadata: Metadata = {
  title: 'Blog Admin',
  robots: { index: false, follow: false },
}

export default function AdminPage() {
  return <Script src="https://unpkg.com/@sveltia/cms/dist/sveltia-cms.js" strategy="afterInteractive" />
}
