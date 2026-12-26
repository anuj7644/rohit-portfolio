import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getPublishedPosts } from '../../lib/blog'

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.anujdhungel.com.np').replace(/\/+$/, '')

export const metadata: Metadata = {
  title: 'Developer Blog | ROHIT.DEV',
  description: 'Practical beginner-friendly guides by Rohit Dhungel on Ubuntu, Linux commands, artificial intelligence, and cybersecurity.',
  alternates: { canonical: `${siteUrl}/blog/` },
  openGraph: {
    type: 'website',
    url: `${siteUrl}/blog/`,
    siteName: 'ROHIT.DEV',
    title: 'Developer Blog | ROHIT.DEV',
    description: 'Practical beginner-friendly guides on Ubuntu, Linux commands, artificial intelligence, and cybersecurity.',
  },
  twitter: {
    card: 'summary',
    title: 'Developer Blog | ROHIT.DEV',
    description: 'Practical beginner-friendly guides on Ubuntu, Linux commands, artificial intelligence, and cybersecurity.',
  },
}

export const dynamic = 'force-dynamic'

function formatDate(date: string) {
  return new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date))
}

export default async function BlogIndexPage() {
  const posts = await getPublishedPosts()

  return (
    <main className="blog-page section section-blog">
      <div className="container">
        <header className="blog-page-header">
          <Link className="brand" href="/">
            <span className="brand-mark">R<span>.</span></span>
            <span className="brand-name">Rohit Dhungel</span>
          </Link>
          <nav aria-label="Blog navigation">
            <Link href="/#home">Home</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
        </header>
        <p className="section-kicker">ROHIT.DEV / WRITING</p>
        <h1 className="section-title">Developer blog.</h1>
        <p className="blog-intro">Notes and articles on software development, AI, Python, automation, and Linux.</p>
        {posts.length > 0 ? (
          <div className="blog-articles">
            {posts.map((post) => (
              <article className="blog-card" key={post.slug}>
                <time className="blog-article-number" dateTime={post.date}>{formatDate(post.date)}</time>
                {post.image && (
                  <Link className="blog-card-image-link" href={`/blog/${post.slug}/`} aria-label={post.title}>
                    <Image
                      className="blog-card-image"
                      src={post.image}
                      alt={post.imageAlt || post.title}
                      fill
                      sizes="(max-width: 600px) 104px, 150px"
                    />
                  </Link>
                )}
                <div>
                  <h2><Link href={`/blog/${post.slug}/`}>{post.title}</Link></h2>
                  <p>{post.excerpt}</p>
                  {post.category && <span className="blog-category">{post.category}</span>}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="blog-empty">No published articles yet. Check back soon.</p>
        )}
      </div>
    </main>
  )
}
