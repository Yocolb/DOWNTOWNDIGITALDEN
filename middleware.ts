import { type NextRequest } from "next/server"
import { updateSession } from "@/lib/supabase/middleware"

export async function middleware(request: NextRequest) {
  return await updateSession(request)
}

export const config = {
  /*
   * Only run auth middleware on routes that actually need it. The public
   * marketing pages (/, /privacy-policy, assets) skip it entirely, so they
   * never make a Supabase call — much faster, and no session refresh on
   * every image/page request.
   */
  matcher: ["/app/:path*", "/dashboard/:path*", "/admin/:path*", "/login", "/signup"],
}
