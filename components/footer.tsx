import Link from "next/link"
import { Github, Twitter, Instagram, Linkedin, Mail } from "lucide-react"

const socials = [
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Github, label: "GitHub", href: "#" },
]

const quickLinks = [
  { name: "Home", href: "/#home" },
  { name: "Work", href: "/#portfolio" },
  { name: "Services", href: "/#services" },
  { name: "Membership", href: "/#pricing" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
]

const serviceLinks = ["Web Design", "Automation (n8n)", "AI Agent Development", "Branding & SEO"]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-black py-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <Link href="/#home" className="mb-4 block text-xl font-bold text-white">
              <span className="text-primary glow-text">Downtown</span> Digital Den
            </Link>
            <p className="mb-6 max-w-md text-gray-400">
              We build websites, automations, and AI agents that help businesses grow through digital firepower — one
              build at a time.
            </p>
            <div className="flex space-x-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="rounded-full bg-white/5 p-2.5 text-gray-300 transition-colors hover:bg-primary/20 hover:text-primary"
                  aria-label={label}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-bold">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-400 transition-colors hover:text-primary">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-bold">Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map((name) => (
                <li key={name}>
                  <Link href="/#services" className="text-gray-400 transition-colors hover:text-primary">
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Downtown Digital Den. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="mailto:downtowndigitalden@gmail.com"
              className="inline-flex items-center gap-1.5 text-sm text-gray-500 transition-colors hover:text-primary"
            >
              <Mail size={14} />
              downtowndigitalden@gmail.com
            </a>
            <Link href="/privacy-policy" className="text-sm text-gray-500 transition-colors hover:text-primary">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
