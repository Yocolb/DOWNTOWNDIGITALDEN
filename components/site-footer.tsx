import Link from "next/link"
import { Mail, MapPin } from "lucide-react"
import { footerNav, siteConfig } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <Link href="/" className="font-display text-lg font-bold tracking-tight">
              Downtown <span className="text-primary">Digital Den</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">{siteConfig.tagline}</p>
            <div className="mt-6 space-y-2 text-sm text-muted-foreground">
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 hover:text-primary">
                <Mail size={14} /> {siteConfig.email}
              </a>
              <p className="flex items-center gap-2">
                <MapPin size={14} /> {siteConfig.address.street}, {siteConfig.address.city},{" "}
                {siteConfig.address.state} {siteConfig.address.zip}
              </p>
            </div>
          </div>

          {Object.entries(footerNav).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="mb-4 text-sm font-semibold">{heading}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>Run your business. We&apos;ll handle the rest.</p>
        </div>
      </div>
    </footer>
  )
}
