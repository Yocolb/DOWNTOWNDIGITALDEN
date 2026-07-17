"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Calendar, LayoutDashboard, MessageSquare, Star, Target, Users } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const nav = [
  { title: "Dashboard", href: "/app", icon: LayoutDashboard },
  { title: "Conversations", href: "/app/conversations", icon: MessageSquare },
  { title: "Calendars", href: "/app/calendars", icon: Calendar },
  { title: "Contacts", href: "/app/contacts", icon: Users },
  { title: "Opportunities", href: "/app/opportunities", icon: Target },
  { title: "Reputation", href: "/app/reputation", icon: Star },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border">
        <Link href="/app" className="flex items-center gap-2 px-2 py-2 font-display text-sm font-bold">
          <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
            D
          </span>
          <span>
            Downtown <span className="text-primary">Digital Den</span>
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {nav.map((item) => {
                const active = item.href === "/app" ? pathname === "/app" : pathname.startsWith(item.href)
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton asChild isActive={active} tooltip={item.title}>
                      <Link href={item.href}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
