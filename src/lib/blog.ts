import matter from 'gray-matter'
import MarkdownIt from 'markdown-it'

const repository = 'anuj7644/rohit-portfolio'
const branch = 'main'
const postsDirectory = 'content/blog'
const cacheDurationSeconds = 60
const markdown = new MarkdownIt({ html: false, linkify: true, typographer: true })

type GitHubContentEntry = {
  name: string
  type: string
}

export type BlogPost = {
  slug: string
  title: string
  date: string
  excerpt: string
  seoTitle: string
  seoDescription: string
  category: string
  image: string
  imageAlt: string
  bodyHtml: string
}

export type BlogSummary = Pick<BlogPost, 'slug' | 'title' | 'date' | 'excerpt' | 'category'>

async function getMarkdownFiles(): Promise<string[]> {
  const response = await fetch(
    `https://api.github.com/repos/${repository}/contents/${postsDirectory}?ref=${branch}`,
    {
      headers: {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
      next: { revalidate: cacheDurationSeconds },
    },
  )

  if (!response.ok) {
    throw new Error(`Unable to load blog posts from GitHub (${response.status} ${response.statusText})`)
  }

  const entries = await response.json() as GitHubContentEntry[]
  return entries
    .filter((entry) => entry.type === 'file' && /^[a-z0-9]+(?:-[a-z0-9]+)*\.md$/i.test(entry.name))
    .map((entry) => entry.name)
}

async function parsePost(fileName: string): Promise<BlogPost | null> {
  const response = await fetch(
    `https://raw.githubusercontent.com/${repository}/${branch}/${postsDirectory}/${encodeURIComponent(fileName)}`,
    { next: { revalidate: cacheDurationSeconds } },
  )

  if (!response.ok) {
    throw new Error(`Unable to load blog post "${fileName}" from GitHub (${response.status} ${response.statusText})`)
  }

  const file = matter(await response.text())
  const data = file.data as Record<string, unknown>

  if (data.published !== true) return null

  const title = typeof data.title === 'string' ? data.title.trim() : ''
  const excerpt = typeof data.excerpt === 'string' ? data.excerpt.trim() : ''
  const date = data.date instanceof Date ? data.date.toISOString() : String(data.date ?? '')

  if (!title || !excerpt || !date || Number.isNaN(Date.parse(date))) return null

  return {
    slug: fileName.slice(0, -3),
    title,
    date,
    excerpt,
    seoTitle: typeof data.seo_title === 'string' ? data.seo_title.trim() : '',
    seoDescription: typeof data.seo_description === 'string' ? data.seo_description.trim() : '',
    category: typeof data.category === 'string' ? data.category.trim() : '',
    image: typeof data.image === 'string' ? data.image : '',
    imageAlt: typeof data.image_alt === 'string' ? data.image_alt : '',
    bodyHtml: markdown.render(file.content),
  }
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const fileNames = await getMarkdownFiles()
  const posts = await Promise.all(fileNames.map(parsePost))
  return posts
    .filter((post): post is BlogPost => post !== null)
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
}

export async function getBlogSummaries(): Promise<BlogSummary[]> {
  const posts = await getPublishedPosts()
  return posts.map(({
    bodyHtml: _bodyHtml,
    image: _image,
    imageAlt: _imageAlt,
    seoTitle: _seoTitle,
    seoDescription: _seoDescription,
    ...summary
  }) => summary)
}

export async function getPublishedPost(slug: string): Promise<BlogPost | undefined> {
  return (await getPublishedPosts()).find((post) => post.slug === slug)
}
