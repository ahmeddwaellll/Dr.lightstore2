import { NextRequest, NextResponse } from 'next/server'

export const config = { matcher: '/admin/:path*' }

export function middleware(request: NextRequest) {
  const password = process.env.ADMIN_PASSWORD
  const [scheme, encoded] = request.headers.get('authorization')?.split(' ') ?? []

  if (password && scheme === 'Basic' && encoded) {
    try {
      const decoded = atob(encoded)
      if (decoded.slice(decoded.indexOf(':') + 1) === password) return NextResponse.next()
    } catch {}
  }

  return new NextResponse('Password required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Admin"' },
  })
}
