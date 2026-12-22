import { NextResponse } from 'next/server'
import { isProductionEnv } from '@/lib/env'

export function proxy() {
  const response = NextResponse.next()

  // Accept: text/markdown fix
  // Without it, CDNs can serve the cached HTML variant to an agent asking for markdown
  response.headers.set('Vary', 'Accept, Accept-Encoding')

  if (!isProductionEnv()) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  }

  return response
}

export const config = {
  matcher: '/((?!api|_next/static|_next/image|favicon.ico).*)',
}
