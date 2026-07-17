import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"
import { SUPABASE_ANON_KEY, SUPABASE_URL, isSupabaseConfigured } from "./config"

/**
 * Refreshes the Supabase auth session on every request and guards the /admin area.
 * Unauthenticated users hitting /admin are redirected to /login.
 */
export async function updateSession(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Supabase not configured yet: keep the public site working, but don't
  // let the (non-functional) authenticated areas render — send them to /login.
  if (!isSupabaseConfigured) {
    if (pathname.startsWith("/admin") || pathname.startsWith("/dashboard") || pathname.startsWith("/app")) {
      const url = request.nextUrl.clone()
      url.pathname = "/login"
      return NextResponse.redirect(url)
    }
    return NextResponse.next({ request })
  }

  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    SUPABASE_URL!,
    SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          )
        },
      },
    },
  )

  // IMPORTANT: getUser() revalidates the token; do not run code between
  // createServerClient and getUser or you risk hard-to-debug logout bugs.
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const redirectTo = (path: string) => {
    const url = request.nextUrl.clone()
    url.pathname = path
    return NextResponse.redirect(url)
  }

  // Any authenticated area requires a signed-in user.
  if (
    !user &&
    (pathname.startsWith("/admin") || pathname.startsWith("/dashboard") || pathname.startsWith("/app"))
  ) {
    return redirectTo("/login")
  }

  // The /admin area is owner-only, gated by an email allowlist.
  if (user && pathname.startsWith("/admin")) {
    const allow = (process.env.ADMIN_EMAILS ?? "")
      .split(",")
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean)
    const isAdmin = user.email ? allow.includes(user.email.toLowerCase()) : false
    if (!isAdmin) {
      return redirectTo("/dashboard")
    }
  }

  // Signed-in users shouldn't sit on the auth pages.
  if (user && (pathname === "/login" || pathname === "/signup")) {
    return redirectTo("/app")
  }

  return supabaseResponse
}
