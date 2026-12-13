import type { MetadataRoute } from "next"

import { SITE } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return [
    { url: SITE.url, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE.url}/que-ofrece`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE.url}/como-pagas`, lastModified, changeFrequency: "monthly", priority: 0.6 },
  ]
}
