
import type { MetadataRoute } from 'next'
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://tasisoluciones.com/', lastModified: new Date() },
    { url: 'https://tasisoluciones.com/en', lastModified: new Date() },
  ]
}
