import type { LucideIcon } from "lucide-react"
import { Bot, Globe, LifeBuoy, Megaphone, Palette, Workflow } from "lucide-react"

export const siteConfig = {
  name: "Downtown Digital Den",
  tagline: "Run your business. We'll handle the rest.",
  description:
    "One digital operations partner for small businesses — websites, marketing, AI, automation, IT, branding, CRM, and business systems under one roof.",
  url: "https://downtowndigitalden.com",
  email: "downtowndigitalden@gmail.com",
  address: {
    street: "12 S Main St",
    city: "Minot",
    state: "ND",
    zip: "58701",
  },
}

export type Service = {
  slug: string
  title: string
  icon: LucideIcon
  tagline: string
  outcome: string
}

export const services: Service[] = [
  {
    slug: "websites",
    title: "Websites & Web Apps",
    icon: Globe,
    tagline: "A site that sells while you sleep.",
    outcome: "Fast, modern sites and web apps built to convert visitors into customers.",
  },
  {
    slug: "marketing",
    title: "Marketing & SEO",
    icon: Megaphone,
    tagline: "Get found. Get booked.",
    outcome: "SEO, content, and campaigns that bring qualified leads to your door.",
  },
  {
    slug: "ai-automation",
    title: "AI & Automation",
    icon: Bot,
    tagline: "Your 24/7 team that never sleeps.",
    outcome: "AI receptionists and n8n automations that answer, qualify, and book leads for you.",
  },
  {
    slug: "it-support",
    title: "IT & Support",
    icon: LifeBuoy,
    tagline: "Tech that just works.",
    outcome: "Setup, security, and ongoing support so your systems never slow you down.",
  },
  {
    slug: "branding",
    title: "Branding & Design",
    icon: Palette,
    tagline: "Look as good as you are.",
    outcome: "Logos, brand systems, and design that make you the obvious choice.",
  },
  {
    slug: "crm-systems",
    title: "CRM & Business Systems",
    icon: Workflow,
    tagline: "One source of truth.",
    outcome: "CRM, pipelines, and integrations that keep your whole operation in sync.",
  },
]

export const mainNav = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
]

export const footerNav = {
  Services: services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
  Company: [
    { label: "About", href: "/about" },
    { label: "Our Work", href: "/work" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact", href: "/contact" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Client Login", href: "/login" },
  ],
}
