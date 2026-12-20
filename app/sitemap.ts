import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// One entry: the sections are anchors on a single page, and search engines ignore #anchors.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
