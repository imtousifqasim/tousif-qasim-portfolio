import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

// Bots that fetch pages for search results and answers in ChatGPT, Claude and Perplexity.
const answerBots = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: answerBots, allow: '/' },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
