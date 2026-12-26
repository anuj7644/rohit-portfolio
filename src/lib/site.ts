const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL

export const siteUrl = configuredSiteUrl?.replace(/\/+$/, '') || 'https://www.anujdhungel.com.np'
export const personId = `${siteUrl}#person`
export const websiteId = `${siteUrl}#website`

export function absoluteUrl(path: string): string {
  return new URL(path, `${siteUrl}/`).toString()
}
