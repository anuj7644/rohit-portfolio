import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPublishedPosts } from '../../../lib/blog'

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.anujdhungel.com.np').replace(/\/+$/, '')

export const dynamic = 'force-dynamic'

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params
  const post = (await getPublishedPosts()).find((publishedPost) => publishedPost.slug === slug)
  if (!post) return {}

  const canonical = `${siteUrl}/blog/${post.slug}/`
  const title = post.seoTitle || post.title
  const description = post.seoDescription || post.excerpt
  const image = post.image ? new URL(post.image, `${siteUrl}/`).toString() : undefined
  return {
    title,
    description,
    alternates: { canonical },
    authors: [{ name: 'Rohit Dhungel', url: siteUrl }],
    openGraph: {
      type: 'article',
      url: canonical,
      siteName: 'ROHIT.DEV',
      title,
      description,
      publishedTime: post.date,
      modifiedTime: post.dateModified,
      ...(post.category ? { tags: [post.category] } : {}),
      ...(image ? {
        images: [{
          url: image,
          width: post.imageWidth,
          height: post.imageHeight,
          alt: post.imageAlt || post.title,
        }],
      } : {}),
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title,
      description,
      ...(image ? { images: [image] } : {}),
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
  const posts = await getPublishedPosts()
  const post = posts.find((publishedPost) => publishedPost.slug === slug)
  if (!post) notFound()

  const canonical = `${siteUrl}/blog/${post.slug}/`
  const image = post.image ? new URL(post.image, `${siteUrl}/`).toString() : undefined
  const relatedSlugs: Record<string, string[]> = {
    'how-to-install-ubuntu-on-your-pc': [
      '15-essential-linux-commands-every-beginner-should-know',
      'introduction-to-cybersecurity-protecting-your-digital-world',
    ],
    '15-essential-linux-commands-every-beginner-should-know': [
      'how-to-install-ubuntu-on-your-pc',
      'introduction-to-cybersecurity-protecting-your-digital-world',
    ],
    'artificial-intelligence-impact-modern-technology': [
      'introduction-to-cybersecurity-protecting-your-digital-world',
      '15-essential-linux-commands-every-beginner-should-know',
    ],
    'introduction-to-cybersecurity-protecting-your-digital-world': [
      'artificial-intelligence-impact-modern-technology',
      '15-essential-linux-commands-every-beginner-should-know',
    ],
  }
  const relatedPosts = (relatedSlugs[post.slug] ?? posts
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => candidate.slug))
    .map((relatedSlug) => posts.find((candidate) => candidate.slug === relatedSlug))
    .filter((candidate) => candidate !== undefined)
    .slice(0, 3)
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${canonical}#article`,
        headline: post.title,
        description: post.seoDescription || post.excerpt,
        datePublished: post.date,
        dateModified: post.dateModified,
        author: { '@id': `${siteUrl}#person` },
        publisher: { '@id': `${siteUrl}#person` },
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
        isPartOf: { '@id': `${siteUrl}#website` },
        articleSection: post.category,
        inLanguage: 'en',
        ...(image ? { image: [image] } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog/` },
          { '@type': 'ListItem', position: 3, name: post.title, item: canonical },
        ],
      },
    ],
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
        <nav className="blog-breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/blog/">Blog</Link></li>
            <li aria-current="page">{post.title}</li>
          </ol>
        </nav>
        <p className="section-kicker">{post.category || 'ARTICLE'}</p>
        <h1>{post.title}</h1>
        <p className="blog-post-excerpt">{post.excerpt}</p>
        <p className="blog-post-byline">
          By <Link href="/#about">Rohit Dhungel</Link>
          <span>Published <time dateTime={post.date}>{formatDate(post.date)}</time></span>
          <span>Updated <time dateTime={post.dateModified}>{formatDate(post.dateModified)}</time></span>
        </p>
        {image && (
          <Image
            className="blog-post-image"
            src={post.image}
            alt={post.imageAlt || post.title}
            width={post.imageWidth}
            height={post.imageHeight}
            sizes="(max-width: 860px) 100vw, 820px"
            priority
          />
        )}
        {post.headings.length > 4 && (
          <nav className="blog-toc" aria-label="Table of contents">
            <h2>In this article</h2>
            <ol>
              {post.headings.map((heading) => (
                <li className={`blog-toc-level-${heading.level}`} key={heading.id}>
                  <a href={`#${heading.id}`}>{heading.text}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="blog-post-content" dangerouslySetInnerHTML={{ __html: post.bodyHtml }} />
        {relatedPosts.length > 0 && (
          <aside className="blog-related" aria-labelledby="related-articles-heading">
            <h2 id="related-articles-heading">Related articles</h2>
            <ul>
              {relatedPosts.map((relatedPost) => (
                <li key={relatedPost.slug}>
                  <Link href={`/blog/${relatedPost.slug}/`}>{relatedPost.title}</Link>
                  <p>{relatedPost.excerpt}</p>
                </li>
              ))}
            </ul>
          </aside>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
        />
      </article>
    </main>
  )
}
