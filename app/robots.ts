import type { MetadataRoute } from "next"

const BASE_URL = "https://downtowndigitalden.com"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Keep bots out of authenticated / private areas.
      disallow: ["/dashboard", "/admin", "/login", "/signup", "/api/"],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  }
}
