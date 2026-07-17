import { LogOut, Search } from "lucide-react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { ThemeToggle } from "@/components/theme-toggle"
import { Input } from "@/components/ui/input"
import { signOut } from "@/app/app/actions"

export function AppTopbar({ email }: { email?: string | null }) {
  const initial = (email ?? "?").charAt(0).toUpperCase()
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur">
      <SidebarTrigger />
      <div className="hidden items-center gap-2 text-sm font-medium text-muted-foreground sm:flex">
        <span className="text-foreground">Headquarters</span>
        <span className="rounded-full bg-muted px-2 py-0.5 text-xs">Minot, ND</span>
      </div>

      <div className="relative ml-auto hidden max-w-xs flex-1 items-center md:flex">
        <Search className="absolute left-3 size-4 text-muted-foreground" />
        <Input placeholder="Search contacts, deals..." className="h-9 pl-9" />
      </div>

      <div className="ml-auto flex items-center gap-2 md:ml-0">
        <ThemeToggle />
        <div className="flex size-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
          {initial}
        </div>
        <form action={signOut}>
          <button
            type="submit"
            aria-label="Sign out"
            className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <LogOut size={18} />
          </button>
        </form>
      </div>
    </header>
  )
}
