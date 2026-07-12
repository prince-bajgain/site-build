import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Hosts allowed to access the protected paths
const ALLOWED_HOSTS = ['app.sajilows.com',"sajilows-app.hamroyouthit.com", 'localhost:3000']

// Paths that should only be reachable from ALLOWED_HOSTS
const PROTECTED_PATHS = [
  '/dashboard',
  '/reservations',
  '/website-builder',
  '/bookings',
  '/rooms',
  '/restaurant-menu',
  '/hotel-staff',
  '/contact-messages',
  '/analytics',
  '/plans',
  '/seo',
  '/domain',
  '/configure-theme',
  '/settings',
  '/login'
]

export function proxy(request: NextRequest) {
  const host = request.headers.get('host') || ''
  const { pathname } = request.nextUrl

  const isProtectedPath = PROTECTED_PATHS.some(
    (path) => pathname === path || pathname.startsWith(path + '/')
  )

  if (isProtectedPath && !ALLOWED_HOSTS.includes(host)) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  return NextResponse.next()
}

// Matcher must list every protected path, or proxy won't run for it
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/reservations/:path*',
    '/website-builder/:path*',
    '/bookings/:path*',
    '/rooms/:path*',
    '/restaurant-menu/:path*',
    '/hotel-staff/:path*',
    '/contact-messages/:path*',
    '/analytics/:path*',
    '/plans/:path*',
    '/seo/:path*',
    '/domain/:path*',
    '/configure-theme/:path*',
    '/settings/:path*',
    '/login/:path*',
    '/forgot-password/:path*'
  ],
}