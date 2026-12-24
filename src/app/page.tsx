import App from './portfolio'
import { getBlogSummaries } from '../lib/blog'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  return <App blogArticles={await getBlogSummaries()} />
}
