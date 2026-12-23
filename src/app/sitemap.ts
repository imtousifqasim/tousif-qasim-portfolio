import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'
import { servicePages } from '@/lib/services'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    ...servicePages.map(({ slug }) => ({ url: `${SITE_URL}/services/${slug}`, priority: 0.8 })),
  ]
}
