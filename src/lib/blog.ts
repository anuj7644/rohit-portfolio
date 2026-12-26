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
  dateModified: string
  excerpt: string
  seoTitle: string
  seoDescription: string
  category: string
  image: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  headings: BlogHeading[]
  bodyHtml: string
}

export type BlogHeading = {
  id: string
  text: string
  level: 2 | 3
}

export type BlogSummary = Pick<
  BlogPost,
  'slug' | 'title' | 'date' | 'excerpt' | 'category' | 'image' | 'imageAlt' | 'imageWidth' | 'imageHeight'
>

function toIsoDate(value: unknown): string {
  if (value instanceof Date) return value.toISOString()
  return String(value ?? '')
}

function renderMarkdown(content: string): { bodyHtml: string; headings: BlogHeading[] } {
  const tokens = markdown.parse(content, {})
  const headings: BlogHeading[] = []
  const slugCounts = new Map<string, number>()

  for (let index = 0; index < tokens.length - 1; index += 1) {
    const token = tokens[index]
    const inline = tokens[index + 1]
    if (token.type !== 'heading_open' || !/^h[23]$/.test(token.tag) || inline.type !== 'inline') continue

    const text = inline.content.trim()
    const baseId = text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-') || 'section'
    const duplicateCount = slugCounts.get(baseId) ?? 0
    slugCounts.set(baseId, duplicateCount + 1)
    const id = duplicateCount ? `${baseId}-${duplicateCount + 1}` : baseId

    token.attrSet('id', id)
    headings.push({ id, text, level: token.tag === 'h2' ? 2 : 3 })
  }

  return {
    bodyHtml: markdown.renderer.render(tokens, markdown.options, {}),
    headings,
  }
}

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
  const date = toIsoDate(data.date)
  const dateModified = toIsoDate(data.date_modified) || date
  const parsedImageWidth = Number(data.image_width)
  const parsedImageHeight = Number(data.image_height)
  const imageWidth = Number.isInteger(parsedImageWidth) && parsedImageWidth > 0 ? parsedImageWidth : 1200
  const imageHeight = Number.isInteger(parsedImageHeight) && parsedImageHeight > 0 ? parsedImageHeight : 630

  if (
    !title ||
    !excerpt ||
    !date ||
    Number.isNaN(Date.parse(date)) ||
    Number.isNaN(Date.parse(dateModified))
  ) return null

  const { bodyHtml, headings } = renderMarkdown(file.content)

  return {
    slug: fileName.slice(0, -3),
    title,
    date,
    dateModified,
    excerpt,
    seoTitle: typeof data.seo_title === 'string' ? data.seo_title.trim() : '',
    seoDescription: typeof data.seo_description === 'string' ? data.seo_description.trim() : '',
    category: typeof data.category === 'string' ? data.category.trim() : '',
    image: typeof data.image === 'string' ? data.image : '',
    imageAlt: typeof data.image_alt === 'string' ? data.image_alt : '',
    imageWidth,
    imageHeight,
    headings,
    bodyHtml,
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
    dateModified: _dateModified,
    headings: _headings,
    seoTitle: _seoTitle,
    seoDescription: _seoDescription,
    ...summary
  }) => summary)
}

export async function getPublishedPost(slug: string): Promise<BlogPost | undefined> {
  return (await getPublishedPosts()).find((post) => post.slug === slug)
}
