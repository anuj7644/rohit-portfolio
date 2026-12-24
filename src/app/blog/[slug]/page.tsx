import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPublishedPost } from '../../../lib/blog'

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.anujdhungel.com.np').replace(/\/+$/, '')

export const dynamic = 'force-dynamic'

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params
  const post = await getPublishedPost(slug)
  if (!post) return {}

  const canonical = `${siteUrl}/blog/${post.slug}/`
  const title = post.seoTitle || post.title
  const description = post.seoDescription || post.excerpt
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: 'article',
      url: canonical,
      title,
      description,
      publishedTime: post.date,
      ...(post.image ? { images: [{ url: post.image, alt: post.imageAlt || post.title }] } : {}),
    },
    twitter: {
      card: post.image ? 'summary_large_image' : 'summary',
      title,
      description,
      ...(post.image ? { images: [post.image] } : {}),
    },
  }
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date))
}

export default async function BlogPostPage(
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params
  const post = await getPublishedPost(slug)
  if (!post) notFound()

  const canonical = `${siteUrl}/blog/${post.slug}/`
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    datePublished: post.date,
    author: { '@type': 'Person', name: 'Rohit Dhungel', url: siteUrl },
    mainEntityOfPage: canonical,
    ...(post.image ? { image: `${siteUrl}${post.image}` } : {}),
  }

  return (
    <main className="blog-page section section-blog">
      <article className="container blog-post">
        <header className="blog-page-header">
          <Link className="brand" href="/">
            <span className="brand-mark">R<span>.</span></span>
            <span className="brand-name">Rohit Dhungel</span>
          </Link>
          <nav aria-label="Blog navigation">
            <Link href="/blog/">All articles</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
        </header>
        <Link className="blog-back-link" href="/blog/">← All articles</Link>
        <p className="section-kicker">{post.category || 'ARTICLE'}</p>
        <h1>{post.title}</h1>
        <p className="blog-post-excerpt">{post.excerpt}</p>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        {post.image && (
          <img
            className="blog-post-image"
            src={post.image}
            alt={post.imageAlt || post.title}
            width={1672}
            height={941}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        )}
        <div className="blog-post-content" dangerouslySetInnerHTML={{ __html: post.bodyHtml }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
        />
      </article>
    </main>
  )
}
