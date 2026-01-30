import { NextRequest, NextResponse } from 'next/server'
import { apiSecurityKeyValidator, verifyAuthentication, verifyPasswordResetToken } from 'utils'

const PUBLIC_PREFIXES = new Set<string>([
  '/login',
  '/_next',
  '/favicon.ico',
  '/os/request',
  '/social-organization-inscription-request',
  '/api/auth/verify-session-cookie',
  '/api/donaciones',
])

const EXTERNAL_API_PREFIXES = new Set<string>(['/api/external', '/api/oferentes'])

function startsWithAny(pathname: string, prefixes: Set<string>) {
  for (const p of prefixes) if (pathname.startsWith(p)) return true

  return false
}

function withSecurityHeaders(res: NextResponse) {
  // These are safe defaults and help harden the app a bit.
  res.headers.set('X-Content-Type-Options', 'nosniff')
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.headers.set('X-Frame-Options', 'SAMEORIGIN')

  // Only set HSTS when you are sure HTTPS is enforced in all environments.
  // res.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload')
  return res
}

export async function middleware(request: NextRequest) {
  const { pathname, searchParams, origin } = request.nextUrl

  // 1) Special-case: reset-password needs token validation but is otherwise public.
  if (pathname.startsWith('/reset-password')) {
    const token = searchParams.get('token')
    const isValidToken = await verifyPasswordResetToken(token)

    return withSecurityHeaders(
      isValidToken ? NextResponse.next() : NextResponse.redirect(new URL('/login', origin)),
    )
  }

  // 2) Purely public content (no auth work).
  if (startsWithAny(pathname, PUBLIC_PREFIXES) || pathname.startsWith('/api/cron')) {
    return withSecurityHeaders(NextResponse.next())
  }

  // 3) API routes — split external (API key) vs internal (auth cookie).
  if (pathname.startsWith('/api')) {
    const isExternalApi = startsWithAny(pathname, EXTERNAL_API_PREFIXES)

    if (isExternalApi) {
      const isValidApiKey = apiSecurityKeyValidator(request)

      return isValidApiKey
        ? withSecurityHeaders(NextResponse.next())
        : new NextResponse(null, { status: 401 })
    }

    // Internal API — requires auth.
    const isAuthenticated = await verifyAuthentication(request)

    return isAuthenticated
      ? withSecurityHeaders(NextResponse.next())
      : new NextResponse(null, { status: 401 })
  }

  // 4) App pages — require auth.
  const isAuthenticated = await verifyAuthentication(request)

  return isAuthenticated
    ? withSecurityHeaders(NextResponse.next())
    : withSecurityHeaders(NextResponse.redirect(new URL('/login', origin)))
}

export const config = {
  // Exclude static assets from middleware for perf.
  matcher: ['/((?!_next/static|_next/image|assets|favicon.ico).*)'],
}
