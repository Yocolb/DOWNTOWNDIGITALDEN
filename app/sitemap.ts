import type { MetadataRoute } from "next"
import { services } from "@/lib/site"

const BASE_URL = "https://downtowndigitalden.com"

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/services", "/pricing", "/about", "/work", "/contact", "/privacy-policy"]
  const serviceRoutes = services.map((s) => `/services/${s.slug}`)

  return [...staticRoutes, ...serviceRoutes].map((path) => ({
    url: `${BASE_URL}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/services") ? 0.8 : 0.5,
  }))
}
