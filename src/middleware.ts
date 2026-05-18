import { type NextRequest, NextResponse } from "next/server"

const PUBLIC_ROUTES = ["/login"]

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Rutas públicas — pasar sin verificar
  if (PUBLIC_ROUTES.some((route) => pathname.startsWith(route))) {
    return NextResponse.next()
  }

  // TODO (Fase 0): Reemplazar con verificación real de sesión Supabase
  // Por ahora redirige al login si no hay cookie de sesión
  const sessionCookie =
    request.cookies.get("sb-access-token") ||
    request.cookies.get("sb-auth-token")

  if (!sessionCookie) {
    const loginUrl = new URL("/login", request.url)
    loginUrl.searchParams.set("redirectTo", pathname)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
