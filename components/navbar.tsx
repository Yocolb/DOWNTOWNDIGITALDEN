"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

const navLinks = [
  { name: "Home", href: "#home", id: "home" },
  { name: "Work", href: "#portfolio", id: "portfolio" },
  { name: "Services", href: "#services", id: "services" },
  { name: "Membership", href: "#pricing", id: "pricing" },
  { name: "About", href: "#about", id: "about" },
  { name: "Contact", href: "#contact", id: "contact" },
]

export default function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState("home")

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      // Highlight the section currently in view.
      const offset = window.scrollY + 120
      let current = "home"
      for (const link of navLinks) {
        const el = document.getElementById(link.id)
        if (el && el.offsetTop <= offset) current = link.id
      }
      setActive(current)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Hide the marketing navbar on auth / member / admin routes.
  const hiddenPrefixes = ["/login", "/signup", "/admin", "/dashboard"]
  if (hiddenPrefixes.some((p) => pathname?.startsWith(p))) {
    return null
  }

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-white/10 bg-black/70 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="#home" className="flex-shrink-0 text-xl font-bold text-white">
            <span className="text-primary glow-text">Downtown</span> Digital Den
          </Link>

          <nav className="hidden md:block">
            <div className="ml-10 flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative rounded-md px-3 py-2 text-sm transition-colors duration-300 ${
                    active === link.id ? "text-primary" : "text-gray-300 hover:text-white"
                  }`}
                >
                  {link.name}
                  {active === link.id && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-primary" />
                  )}
                </Link>
              ))}
              <Link
                href="/login"
                className="ml-2 rounded-md px-3 py-2 text-sm text-gray-300 transition-colors hover:text-white"
              >
                Sign In
              </Link>
              <Button
                asChild
                className="bg-primary text-primary-foreground hover:bg-primary/80"
              >
                <Link href="/signup">Join Free</Link>
              </Button>
            </div>
          </nav>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-primary"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="border-b border-white/10 bg-black/95 backdrop-blur-md md:hidden">
          <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`block rounded-md px-3 py-2 transition-colors duration-300 ${
                  active === link.id ? "text-primary" : "text-gray-300 hover:text-white"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="space-y-2 px-3 py-2">
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="block rounded-md py-2 text-center text-gray-300 hover:text-white"
              >
                Sign In
              </Link>
              <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/80">
                <Link href="/signup" onClick={() => setIsOpen(false)}>
                  Join Free
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
