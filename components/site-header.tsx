"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu } from "lucide-react"
import { cn } from "@/lib/utils"
import { mainNav, services } from "@/lib/site"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"

function Logo() {
  return (
    <Link href="/" className="font-display text-lg font-bold tracking-tight">
      Downtown <span className="text-primary">Digital Den</span>
    </Link>
  )
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "border-b border-border bg-background/80 backdrop-blur-md" : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop nav */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-transparent">Services</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[560px] grid-cols-2 gap-2 p-4">
                  {services.map((service) => (
                    <NavigationMenuLink key={service.slug} asChild>
                      <Link
                        href={`/services/${service.slug}`}
                        className="flex gap-3 rounded-lg p-3 transition-colors hover:bg-muted"
                      >
                        <service.icon className="mt-0.5 size-5 shrink-0 text-primary" />
                        <div>
                          <div className="text-sm font-semibold">{service.title}</div>
                          <p className="text-xs text-muted-foreground">{service.tagline}</p>
                        </div>
                      </Link>
                    </NavigationMenuLink>
                  ))}
                  <NavigationMenuLink asChild>
                    <Link
                      href="/services"
                      className="col-span-2 rounded-lg bg-muted/50 p-3 text-center text-sm font-medium text-primary transition-colors hover:bg-muted"
                    >
                      View all services →
                    </Link>
                  </NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {mainNav
              .filter((item) => item.label !== "Services")
              .map((item) => (
                <NavigationMenuItem key={item.href}>
                  <NavigationMenuLink asChild className={navigationMenuTriggerStyle() + " bg-transparent"}>
                    <Link href={item.href}>{item.label}</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Right actions */}
        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Button asChild variant="ghost" size="sm">
            <Link href="/login">Client Login</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/contact">Book a Call</Link>
          </Button>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="mt-8 flex flex-col gap-1">
                <Link
                  href="/services"
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2 font-medium hover:bg-muted"
                >
                  Services
                </Link>
                <div className="mb-2 ml-3 flex flex-col border-l border-border pl-3">
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      onClick={() => setOpen(false)}
                      className="rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground"
                    >
                      {s.title}
                    </Link>
                  ))}
                </div>
                {mainNav
                  .filter((item) => item.label !== "Services")
                  .map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="rounded-md px-3 py-2 font-medium hover:bg-muted"
                    >
                      {item.label}
                    </Link>
                  ))}
                <div className="mt-4 flex flex-col gap-2">
                  <Button asChild variant="outline">
                    <Link href="/login" onClick={() => setOpen(false)}>
                      Client Login
                    </Link>
                  </Button>
                  <Button asChild>
                    <Link href="/contact" onClick={() => setOpen(false)}>
                      Book a Call
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
