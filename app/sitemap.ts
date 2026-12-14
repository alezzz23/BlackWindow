import type { MetadataRoute } from "next"

import { getSiteUrl } from "@/lib/site-url"

export const dynamic = "force-dynamic"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = await getSiteUrl()
  const lastModified = new Date()

  return [
    { url, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${url}/que-ofrece`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${url}/como-pagas`, lastModified, changeFrequency: "monthly", priority: 0.6 },
  ]
}
