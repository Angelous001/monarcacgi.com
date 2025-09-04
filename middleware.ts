import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Solo interceptar rutas específicas si es necesario
  // Por ejemplo, redireccionar rutas viejas
  if (pathname === '/home' || pathname === '/inicio') {
    return NextResponse.redirect(new URL('/', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next|api|favicon.ico|images).*)',
  ],
}