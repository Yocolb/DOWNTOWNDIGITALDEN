import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://downtowndigitalden.com"),
  title: {
    default: "Downtown Digital Den — Run your business. We'll handle the rest.",
    template: "%s | Downtown Digital Den",
  },
  description:
    "One digital operations partner for small businesses — websites, marketing, AI, automation, IT, branding, CRM, and business systems under one roof.",
  openGraph: {
    title: "Downtown Digital Den — Run your business. We'll handle the rest.",
    description:
      "One partner for websites, marketing, AI, automation, IT, branding, CRM, and business systems.",
    url: "https://downtowndigitalden.com",
    siteName: "Downtown Digital Den",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} scroll-smooth`} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
